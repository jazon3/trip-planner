import type { ReactNode } from 'react'

/* Paper-cut scenes for the top of a day. Each is drawn on a 400 x 130 stage pinned to the right, with ground and water
   running on to the left, so it fits any width. Colours come from the .sky-* classes in index.css. */
export type Sky = 'dawn' | 'day' | 'dusk' | 'night'
export const skyAt = (hour: number): Sky => hour < 5 ? 'night' : hour < 10 ? 'dawn' : hour < 17 ? 'day' : hour < 20 ? 'dusk' : 'night'

type Kind = 'hk' | 'gz' | 'sz' | 'mo' | 'travel' | 'school' | 'hills'
export function sceneFor(name: string): Kind {
  const n = name.toLowerCase()
  return /hong ?kong/.test(n) ? 'hk' : /guangzhou|canton/.test(n) ? 'gz' : /shenzhen/.test(n) ? 'sz' : /maca[uo]/.test(n) ? 'mo'
    : /travel|train|flight|fly|airport/.test(n) ? 'travel' : /school|class|uni|college|exam|study|campus/.test(n) ? 'school' : 'hills'
}

const F = 'var(--far)', M = 'var(--mid)', N = 'var(--near)', W = 'var(--water)'
const Rects = ({ r, fill }: { r: [number, number, number, number][]; fill: string }) => <>{r.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill={fill} />)}</>
/* Windows, only lit at night */
const Lit = ({ at }: { at: [number, number][] }) => <g className="lit">{at.map(([x, y], i) => <rect key={i} x={x} y={y} width="2.4" height="3.2" rx=".5" />)}</g>
const grid = (x: number, y: number, cols: number, rows: number, dx = 5, dy = 7): [number, number][] => Array.from({ length: cols * rows }, (_, i) => [x + (i % cols) * dx, y + Math.floor(i / cols) * dy] as [number, number]).filter((_, i) => (i * 7 + cols) % 3 !== 0)
const Water = () => <><rect x="-1400" y="106" width="1810" height="30" fill={W} /><path d="M-60 116h34M20 122h46M120 114h28M196 121h52M300 115h36M352 123h30M-240 119h50M-400 114h40M-560 121h44" stroke="var(--glint)" strokeWidth="1.6" strokeLinecap="round" /></>
const Ridge = ({ d, fill }: { d: string; fill: string }) => <path d={d} fill={fill} />
const FAR = 'M-1400 106V84Q-1200 60-1000 84T-600 82T-260 78Q-140 58-20 80Q60 52 140 74Q220 44 300 70Q350 56 410 66V106Z'
const Boat = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => <g className="drift"><g transform={`translate(${x} ${y})`}>{children}</g></g>
const Tree = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-1.2" y="-8" width="2.4" height="9" fill={N} /><ellipse cx="0" cy="-15" rx="7" ry="9" fill={N} /></g>

const SCENES: Record<Kind, ReactNode> = {
  hk: <>
    <Ridge d={FAR} fill={F} />
    <Rects fill={M} r={[[96, 66, 16, 40], [116, 54, 13, 52], [133, 72, 18, 34], [172, 62, 15, 44], [300, 58, 16, 48], [320, 70, 20, 36], [344, 50, 13, 56], [361, 64, 18, 42], [383, 56, 20, 50]]} />
    <path d="M60 106V34l4-6h13l4 6v72z" fill={M} />
    <path d="M198 106V30q2-8 5-12 2 5 4 0 2 5 4 0 2 5 4 0 3 4 5 12v76z" fill={N} />
    <path d="M246 106V44l13-14 13 14v62z" fill={N} /><path d="M255 34V16M263 34V16" stroke={N} strokeWidth="1.6" /><path d="M246 44l26 26M272 44l-26 26M246 70l26 26M272 70l-26 26" stroke="var(--glint)" strokeWidth="1.1" fill="none" />
    <Rects fill={N} r={[[226, 74, 16, 32], [278, 80, 18, 26], [150, 84, 18, 22]]} />
    <Lit at={[...grid(64, 40, 3, 8), ...grid(202, 36, 4, 9), ...grid(119, 60, 2, 6), ...grid(347, 56, 2, 6), ...grid(304, 64, 2, 5), ...grid(229, 79, 3, 3)]} />
    <Water />
    <Boat x={300} y={110}><path d="M-26 0h52l-6 10h-40z" fill="var(--boat)" /><path d="M-20-7h40v7h-40zM-14-13h28v6h-28z" fill="var(--sail)" /><path d="M-15-3.5h30M-9-10h18" stroke="var(--boat)" strokeWidth="2.4" strokeDasharray="3 2.4" /><rect x="-2.5" y="-20" width="5" height="7" fill="var(--boat)" /></Boat>
  </>,
  gz: <>
    <Ridge d={FAR} fill={F} />
    <Rects fill={M} r={[[92, 70, 18, 36], [114, 60, 14, 46], [216, 76, 22, 30], [330, 66, 16, 40], [350, 54, 14, 52], [368, 72, 22, 34]]} />
    <path d="M146 106V36q9-10 18 0v70zM176 106V28h16l4 6v72z" fill={M} />
    <path d="M266 106C278 78 279 62 271 32L293 28C287 60 288 78 300 106Z" fill={N} /><path d="M282 30V4" stroke={N} strokeWidth="2.4" strokeLinecap="round" /><path d="M271 40l19 10M273 52l15 9M276 64l11 7M275 76l15 7M271 90l24 7M291 40l-17 12M289 53l-13 10M287 66l-11 8M290 80l-16 9M296 93l-22 8" stroke="var(--glint)" strokeWidth="1.1" />
    <Rects fill={N} r={[[240, 88, 24, 18], [304, 84, 20, 22], [196, 90, 18, 16]]} />
    <Lit at={[...grid(149, 42, 3, 8), ...grid(180, 34, 3, 9), ...grid(352, 60, 2, 6), ...grid(117, 66, 2, 5)]} />
    <Water />
    <Boat x={196} y={111}><path d="M-34 0h66q-3 9-10 9h-46q-8 0-10-9z" fill="var(--boat)" /><path d="M-26-7h46l6 7h-54z" fill="var(--sail)" /><path d="M-20-3.4h38" stroke="var(--boat)" strokeWidth="2.6" strokeDasharray="4 2.6" /></Boat>
  </>,
  sz: <>
    <Ridge d={FAR} fill={F} />
    <Rects fill={M} r={[[112, 68, 16, 38], [132, 56, 14, 50], [300, 60, 18, 46], [322, 74, 20, 32], [346, 52, 15, 54], [366, 66, 24, 40]]} />
    <path d="M186 106V52q9-26 20 0v54z" fill={M} /><path d="M236 106l4-74 9-24 9 24 4 74z" fill={N} /><path d="M249 10v96M243 34l-2 72M255 34l2 72" stroke="var(--glint)" strokeWidth="1" />
    <Rects fill={N} r={[[214, 78, 18, 28], [268, 70, 16, 36], [288, 86, 18, 20], [152, 82, 20, 24]]} />
    <Lit at={[...grid(190, 54, 3, 7), ...grid(135, 62, 2, 6), ...grid(304, 66, 2, 5), ...grid(271, 75, 2, 4), ...grid(349, 58, 2, 6)]} />
    <Water />
    <path d="M-60 104H110M20 106V62M-46 104L20 66l66 38M-20 104l40-32 40 32M4 104l16-22 16 22" stroke={N} strokeWidth="1.8" fill="none" />
    <Boat x={330} y={112}><path d="M-12 0h24l-4 6h-16z" fill="var(--boat)" /><path d="M0-22v20M1-21q13 8 12 18H1zM-1-17q-9 6-9 14h9z" fill="var(--sail)" stroke="var(--boat)" strokeWidth=".8" /></Boat>
  </>,
  mo: <>
    <Ridge d={FAR} fill={F} />
    <path d="M144 106l3-66h6l3 66z" fill={M} /><path d="M138 40h24l-5 8h-14zM150 40V12" fill={M} stroke={M} strokeWidth="2" />
    <Rects fill={M} r={[[96, 78, 20, 28], [170, 72, 18, 34], [330, 70, 20, 36], [354, 60, 16, 46], [374, 76, 22, 30]]} />
    <path d="M226 98V60h8V46h10V34h10l10-14 10 14h10v12h10v14h8v38z" fill={N} /><path d="M264 20v-9M259.5 14.5h9" stroke={N} strokeWidth="2" /><g fill="var(--hole)"><path d="M237 98V84q5-8 10 0v14zM258 98V80q6-9 12 0v18zM281 98V84q5-8 10 0v14zM246 72v-8q4-6 8 0v8zM260 72v-9q4-6 8 0v9zM274 72v-8q4-6 8 0v8zM260 50v-6q4-5 8 0v6z" /></g><path d="M216 98h96v3h-96zM210 101h108v5H210z" fill={N} />
    <Lit at={[...grid(174, 78, 2, 3), ...grid(357, 66, 2, 5), ...grid(334, 76, 3, 3)]} />
    <Water /><path d="M-200 106q50-30 100 0t100 0 90 0" stroke={N} strokeWidth="2.4" fill="none" />
    <Boat x={340} y={112}><path d="M-15 0h32l-6 7h-20z" fill="var(--boat)" /><path d="M-9-2q-4-14 2-22 6 8 3 22zM2-2q-3-18 5-28 9 12 5 28z" fill="var(--sail)" /></Boat>
  </>,
  travel: <>
    <Ridge d={FAR} fill={F} /><Ridge d="M-1400 112V92Q-900 70-500 94T0 88Q120 66 230 90T410 78V112Z" fill={M} />
    <path d="M292 30l22-7q5-1 5 1.500t-4 3.500l-9 3 -5 12h-4l1-10-8 2.5-3 4h-3l1-6z" fill={N} /><path d="M286 34Q220 46 150 40" stroke="var(--glint)" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" fill="none" />
    <path d="M-1400 100H410v5H-1400z" fill={N} /><path d={Array.from({ length: 26 }, (_, i) => `M${370 - i * 70} 104v30`).join('')} stroke={N} strokeWidth="7" />
    <g className="drift far"><path d="M70 98V86q0-3 4-3h186q26 0 40 15z" fill="var(--sail)" /><path d="M70 94h222" stroke="var(--boat)" strokeWidth="2.6" /><path d="M80 88.500h166" stroke={N} strokeWidth="4" strokeDasharray="9 4" /><path d="M256 86q14 0 23 6h-23z" fill={N} /></g>
  </>,
  school: <>
    <Ridge d={FAR} fill={F} /><Ridge d="M-1400 130V98Q-700 86-200 98T410 96V130Z" fill={M} />
    <path d="M206 104V74h122v30zM200 74l67-22 67 22z" fill={N} /><path d="M254 62V26h26v36zM250 26l17-14 17 14z" fill={N} /><circle cx="267" cy="37" r="7" fill="var(--hole)" /><path d="M267 33v4.500h3.5" stroke={N} strokeWidth="1.5" fill="none" />
    <g fill="var(--hole)">{[214, 230, 246, 280, 296, 312].map(x => <rect key={x} x={x} y="80" width="8" height="11" rx="1" />)}<path d="M261 104V92q6-7 12 0v12z" /></g><path d="M300 63V44l12 4-12 4" fill="var(--boat)" stroke={N} strokeWidth="1.3" />
    <Lit at={[[216, 83], [232, 83], [298, 83], [314, 83]]} /><Tree x={186} y={106} s={1.3} /><Tree x={348} y={106} s={1.5} /><Tree x={368} y={108} /><Tree x={164} y={108} s={.9} />
    <path d="M-1400 130v-24H410v24z" fill={W} />
  </>,
  hills: <>
    <Ridge d={FAR} fill={F} /><Ridge d="M-1400 130V94Q-1000 66-640 94T-120 92Q40 62 190 90T410 74V130Z" fill={M} />
    <Tree x={318} y={90} s={1.1} /><Tree x={336} y={86} s={1.5} /><Tree x={216} y={96} />
    <path d="M-1400 130v-16Q-600 96-100 114T200 108T410 98v32z" fill={N} opacity=".75" /><path d="M250 130q8-14 34-18t34-12" stroke="var(--glint)" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M128 40q5-6 9 0 4-6 9 0M156 52q4-5 7 0 3-5 7 0" stroke={N} strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </>,
}

export function Scene({ kind, sky }: { kind: Kind; sky: Sky }) {
  const sun = sky === 'dawn' ? [150, 74, 15] : sky === 'day' ? [350, 30, 12] : sky === 'dusk' ? [150, 80, 17] : [350, 28, 11]
  return (
    <svg className="scene" viewBox="0 0 400 130" width="400" height="130" aria-hidden="true">
      {sky === 'night' && <g fill="var(--glint)">{[[30, 22], [58, 44], [88, 16], [170, 14], [200, 30], [330, 20], [372, 34], [-30, 34], [-80, 18], [-150, 40], [-230, 22], [-320, 36]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 1.1 : 1.7} />)}</g>}
      <circle cx={sun[0]} cy={sun[1]} r={sun[2] + 7} fill="var(--sun)" opacity=".28" /><circle cx={sun[0]} cy={sun[1]} r={sun[2]} fill="var(--sun)" />
      {sky === 'night' && <circle cx={sun[0] + 5} cy={sun[1] - 3} r={sun[2] - 1} fill="var(--sk1)" />}
      {sky === 'day' && <path d="M26 34q3-9 12-7 5-9 14-3 9-1 9 7 5 1 4 5H22q-3-2 4-2zM336 26q3-7 10-5 4-7 11-2 8-1 8 6h-30z" fill="var(--glint)" />}
      {SCENES[kind]}
    </svg>
  )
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
