import { E, Heart, Parts, Star, type Part } from './draw'
export { Scene, Nook } from './postcards'
export type Sky = 'dawn' | 'day' | 'dusk' | 'night'
export const skyAt = (hour: number): Sky => hour < 5 ? 'night' : hour < 10 ? 'dawn' : hour < 17 ? 'day' : hour < 20 ? 'dusk' : 'night'

export type Kind = 'hk' | 'gz' | 'sz' | 'mo' | 'travel' | 'school' | 'hills'
export function sceneFor(name: string): Kind {
  const n = name.toLowerCase()
  return /hong ?kong/.test(n) ? 'hk' : /guangzhou|canton/.test(n) ? 'gz' : /shenzhen/.test(n) ? 'sz' : /maca[uo]/.test(n) ? 'mo'
    : /travel|train|flight|fly|airport/.test(n) ? 'travel' : /school|class|uni|college|exam|study|campus/.test(n) ? 'school' : 'hills'
}

/* A round postmark for a finished day: the place around the top, the date in the middle, wavy cancel lines beside it. */
export function Postmark({ place, date, waves, id }: { place: string; date: [string, string, string]; waves?: boolean; id: string }) {
  const name = place.toUpperCase().slice(0, 18)
  return (
    <svg className="postmark" viewBox={waves ? '0 0 150 90' : '0 0 90 90'} aria-hidden="true">
      <defs><path id={'pm' + id} d="M13.5 45a31.5 31.5 0 0 1 63 0" /></defs>
      {waves && <path d="M86 26q8-7 16 0t16 0 16 0 14 0M88 38q8-7 16 0t16 0 16 0 12 0M88 50q8-7 16 0t16 0 16 0 12 0M86 62q8-7 16 0t16 0 16 0 14 0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />}
      <circle className="pm-back" cx="45" cy="45" r="42" fill="none" stroke="currentColor" strokeWidth="2.6" /><circle cx="45" cy="45" r="38.6" fill="none" stroke="currentColor" strokeWidth=".9" /><circle cx="45" cy="45" r="25.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <g fill="currentColor" fontFamily="'Barlow Condensed', Barlow, sans-serif" fontWeight="700" textAnchor="middle">
        <text fontSize={name.length > 12 ? 9 : 11} letterSpacing={name.length > 12 ? .6 : 1.4}><textPath href={'#pm' + id} startOffset="50%">{name}</textPath></text>
        <text x="45" y="37" fontSize="9">{date[1]}</text><text x="45" y="54" fontSize="19">{date[0]}</text><text x="45" y="64" fontSize="8.5">{date[2]}</text>
        <path d={Heart(45, 77, 4.2)} /><circle cx="33" cy="75" r="1.3" /><circle cx="57" cy="75" r="1.3" />
      </g>
    </svg>
  )
}

/* Little drawings beside Morning, Afternoon and Evening */
const SLOT_ART: Record<string, Part[]> = {
  am: [['l', 'M16 3.5V7M5.5 8L8 10.5M26.5 8L24 10.5', '#f0a03c', 2.6], ['b', 'M7 22.5A9 9 0 0 1 25 22.5Z', '#ffcf57'], ['h', 'M11 18.5Q12.3 16.5 14.5 15.9', 1.8], ['o', 'M4 23.5H28', '#f5a08c', 1.3], ['l', 'M9 28.5H23', '#f0a03c', 2.2]],
  pm: [['l', 'M12.5 2V4M2.5 12.5H4.5M5.5 5.5L7 7M19.5 5.5L18 7', '#f0a03c', 2.4], ['b', E(12.5, 13, 6.3), '#ffcf57'], ['b', 'M12 28H24.5Q29.5 28 29.5 23.5T25 18.8Q24 13 18.7 13T12.3 18.5Q7.5 18.5 7.5 23.3T12 28Z', '#fffaf0'], ['l', 'M15.5 19Q16.3 16.5 18.5 16.3', '#cfe3f2', 1.9]],
  eve: [['b', 'M22.5 21.5A11.5 11.5 0 1 1 13 4.5A9.5 9.5 0 0 0 22.5 21.5Z', '#ffe08a'], ['h', 'M6 17Q5.3 13.5 7 10.5', 1.9], ['f', Star(24, 8.5, 4.5, .42), '#ffc64a'], ['f', Star(27.5, 17, 2.8, .42), '#ffc64a']],
}
export const SlotArt = ({ k }: { k: string }) => <svg className="slot-art" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><Parts p={SLOT_ART[k] || SLOT_ART.eve} edge={1.7} /></svg>

export const KindArt = ({ kind }: { kind: string }) => (
  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {kind === 'Train' ? <path d="M6 4.5h12a1.5 1.5 0 0 1 1.5 1.5v9a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3V6A1.5 1.5 0 0 1 6 4.5zM4.5 11h15M12 4.5V11M8 14.5h.1M16 14.5h.1M8.5 18L6 21M15.5 18l2.5 3" />
      : kind === 'Flight' ? <path d="M3 13.5l3 .6 4.5-3L4.8 5.5l2-.8 8 4.2 3.7-1.7c1.5-.7 2.8-.3 3 .3s-.6 1.7-2 2.4L8 16.5H4.5zM4 20h16" />
        : kind === 'Hotel' ? <path d="M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-8v6M6.5 13.2a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4z" />
          : <path d="M4 7h16v3.5a1.7 1.7 0 0 0 0 3.3V17H4v-3.2a1.7 1.7 0 0 0 0-3.3zM14 7v10" strokeDasharray="0" />}
  </svg>
)
