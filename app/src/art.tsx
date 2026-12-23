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
      <circle className="pm-back" cx="45" cy="45" r="42" fill="none" stroke="currentColor" strokeWidth="2.6" /><circle cx="45" cy="45" r="25.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <g fill="currentColor" fontFamily="'Barlow Condensed', Barlow, sans-serif" fontWeight="700" textAnchor="middle">
        <text fontSize={name.length > 12 ? 9 : 11} letterSpacing={name.length > 12 ? .6 : 1.4}><textPath href={'#pm' + id} startOffset="50%">{name}</textPath></text>
        <text x="45" y="37" fontSize="9">{date[1]}</text><text x="45" y="54" fontSize="19">{date[0]}</text><text x="45" y="64" fontSize="8.5">{date[2]}</text>
        <path d="M45 74.500l1.8 3.6 4 .5-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.5z" />
      </g>
    </svg>
  )
}

/* Little drawings beside Morning, Afternoon and Evening */
export const SlotArt = ({ k }: { k: string }) => (
  <svg className="slot-art" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    {k === 'am' ? <><path d="M9 21a7 7 0 0 1 14 0z" fill="currentColor" fillOpacity=".25" /><path d="M4 21h24M8 26h16M16 6v4M6.5 11l2.6 2.600M25.5 11l-2.6 2.6" /></>
      : k === 'pm' ? <><circle cx="12.5" cy="12.5" r="5" fill="currentColor" fillOpacity=".25" /><path d="M12.5 3v1.500M3 12.500h1.500M5.8 5.800l1 1M19.2 5.800l-1 1" /><path d="M12 26h12a4.5 4.5 0 0 0 .4-9 6.5 6.5 0 0 0-12.3 1.700A3.7 3.7 0 0 0 12 26z" fill="var(--sky)" /></>
        : <><path d="M22 20.500A9.5 9.5 0 1 1 13.5 6a7.8 7.8 0 0 0 8.5 14.500z" fill="currentColor" fillOpacity=".25" /><path d="M24 6v4M22 8h4M27 14.500v2M26 15.500h2" /></>}
  </svg>
)

export const KindArt = ({ kind }: { kind: string }) => (
  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {kind === 'Train' ? <path d="M6 4.500h12a1.5 1.5 0 0 1 1.5 1.500v9a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3V6A1.5 1.5 0 0 1 6 4.500zM4.5 11h15M12 4.500V11M8 14.500h.1M16 14.500h.1M8.5 18L6 21M15.5 18l2.5 3" />
      : kind === 'Flight' ? <path d="M3 13.500l3 .6 4.5-3L4.8 5.500l2-.8 8 4.2 3.7-1.700c1.5-.7 2.8-.3 3 .3s-.6 1.7-2 2.400L8 16.500H4.500zM4 20h16" />
        : kind === 'Hotel' ? <path d="M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-8v6M6.5 13.200a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.400z" />
          : <path d="M4 7h16v3.500a1.7 1.7 0 0 0 0 3.300V17H4v-3.200a1.7 1.7 0 0 0 0-3.300zM14 7v10" strokeDasharray="0" />}
  </svg>
)
