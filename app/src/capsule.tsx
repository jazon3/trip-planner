import { BuddyG, scarfOf, type Pair } from './buddies'

/* The capsule machine: one capsule for each idea without a day. Drawn on a 320 x 322 stage. */
const SPOTS = [[100, 159], [130, 160], [160, 159], [190, 160], [220, 159], [115, 133], [145, 134], [175, 133], [205, 134], [100, 107], [130, 108], [160, 107], [190, 108], [220, 107], [145, 82], [175, 82]]
const Capsule = ({ x, y, r = 15.5, c, turn = 0 }: { x: number; y: number; r?: number; c: string; turn?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <circle r={r} fill="#fffaf0" /><path d={`M${-r} 0a${r} ${r} 0 0 1 ${2 * r} 0z`} fill={c} /><path d={`M${-r} 0h${2 * r}`} stroke="rgba(40, 50, 80, .35)" strokeWidth="1.6" /><circle r={r} fill="none" stroke="rgba(40, 50, 80, .35)" strokeWidth="1.2" />
    <path d={`M${-r * .55} ${-r * .45}q${r * .25} ${-r * .3} ${r * .6} ${-r * .28}`} stroke="#fff" strokeOpacity=".8" strokeWidth="2" strokeLinecap="round" fill="none" />
  </g>)

export function Machine({ colors, out, pair, prizes }: { colors: string[]; out: string | null; pair: Pair; prizes?: boolean }) {
  const [body, dark, deep] = prizes ? ['#a38fd2', '#7a66ad', '#58478a'] : ['#5b8fc4', '#3f6f9f', '#2f5681']
  return (
    <svg className={'machine' + (out ? ' turning' : '')} viewBox="0 0 320 322" aria-hidden="true">
      <ellipse cx="160" cy="312" rx="150" ry="8" fill="rgba(20, 40, 70, .14)" />
      <rect x="88" y="298" width="144" height="16" rx="5" fill={deep} />
      <circle cx="160" cy="11" r="8" fill="#f4c767" /><path d="M96 38q4-22 64-22t64 22z" fill={dark} />
      <rect x="78" y="34" width="164" height="150" rx="30" fill="#e4f0fa" />
      <g>{SPOTS.slice(0, Math.min(colors.length, SPOTS.length)).map(([x, y], i) => <g key={i} className="cap" style={{ animationDelay: `${(i * 53) % 160}ms` }}><Capsule x={x} y={y} c={colors[i]} turn={(i * 67) % 150 - 75} /></g>)}</g>
      <path d="M92 150V66q0-18 16-20" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" opacity=".75" /><rect x="78" y="34" width="164" height="150" rx="30" fill="none" stroke={dark} strokeWidth="4" />
      <rect x="74" y="180" width="172" height="124" rx="16" fill={body} /><rect x="68" y="172" width="184" height="16" rx="8" fill={dark} />
      <path d="M101 202l4 8.2 9 1.3-6.5 6.3 1.5 9-8-4.2-8 4.2 1.5-9-6.5-6.3 9-1.300z" fill="#f4c767" /><path d="M219 226q-13-8-12-16 2-7 8-5 3 1 4 4 1-3 4-4 6-2 8 5 1 8-12 16z" fill="#f0a3b5" />
      <circle cx="160" cy="216" r="27" fill={dark} /><g className="knob"><circle cx="160" cy="216" r="22" fill="#fff8ec" /><rect x="142" y="209" width="36" height="14" rx="7" fill="#e79a4f" /><circle cx="148" cy="216" r="2.5" fill="#fff8ec" /></g>
      <rect x="126" y="252" width="68" height="46" rx="12" fill="#26415f" /><g className="drop">{out && <Capsule x={160} y={279} r={17} c={out} turn={-18} />}</g><path d="M122 298h76" stroke={deep} strokeWidth="6" strokeLinecap="round" />
      {pair.only !== 'b' && <g transform="translate(4 246)"><BuddyG kind={pair.a} mood={pair.ma} scarf={scarfOf('a')} wear={pair.wa} /></g>}{pair.only !== 'a' && <g transform="translate(256 246)"><BuddyG kind={pair.b} mood={pair.mb} scarf={scarfOf('b')} wear={pair.wb} /></g>}
    </svg>
  )
}
