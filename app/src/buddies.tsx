import type { ReactNode } from 'react'
import { WearG, wearOf } from './prizes'

/* Travel buddies: two little animals who live in the drawings and react to the day. Drawn on a 60 x 66 stage, feet at the bottom. */
export type BuddyKind = 'cat' | 'shiba' | 'bunny' | 'bear' | 'panda' | 'penguin' | 'frog' | 'capy'
export type Mood = 'idle' | 'sleep' | 'dance' | 'worried'
type Look = { name: string; c: string; l: string; d: string; ears?: ReactNode; marks?: ReactNode; over?: ReactNode; eye?: string; ex?: number; ey?: number; mouth?: ReactNode; lift?: number }
const INK = '#2f3550'
const nose = <><path d="M28 28.500h4l-2 2.200z" fill={INK} /><path d="M30 30.500q-1.5 2.5-3.8 1.600M30 30.500q1.5 2.5 3.8 1.6" stroke={INK} strokeWidth="1.3" fill="none" strokeLinecap="round" /></>
export const BUDDIES: Record<BuddyKind, Look> = {
  cat: { name: 'Cat', c: '#93a7c4', l: '#eef2f8', d: '#6d82a3', ears: <><path d="M12.5 20L13 4.5 26 11z" /><path d="M47.5 20L47 4.5 34 11z" /></>, marks: <><path d="M15.5 13V8.500L20 11zM44.5 13V8.500L40 11z" fill="#efb6c0" stroke="none" /><path d="M30 9.500v5M25.5 10l.8 4M34.5 10l-.8 4" stroke="#6d82a3" strokeWidth="2" strokeLinecap="round" /><ellipse cx="30" cy="31" rx="8" ry="5" fill="#eef2f8" stroke="none" /></>, over: <path d="M17 29l-7-1.500M17 32l-7 1M43 29l7-1.500M43 32l7 1" stroke="#6d82a3" strokeWidth="1.1" strokeLinecap="round" /> },
  shiba: { name: 'Shiba', c: '#dd9a5b', l: '#fff3e2', d: '#b87439', ears: <><path d="M12 19L14.5 4 26 11z" /><path d="M48 19L45.5 4 34 11z" /></>, marks: <><path d="M16 13l1-5.5 4.5 3zM44 13l-1-5.5-4.5 3z" fill="#fff3e2" stroke="none" /><path d="M11.5 28q6-3 10 0 4-4 8.5-4t8.5 4q4-3 10 0-3 13-18.5 13T11.5 28z" fill="#fff3e2" stroke="none" /><ellipse cx="22.5" cy="18.5" rx="2.2" ry="1.4" fill="#fff3e2" stroke="none" /><ellipse cx="37.5" cy="18.5" rx="2.2" ry="1.4" fill="#fff3e2" stroke="none" /></> },
  bunny: { name: 'Bunny', c: '#f7efe8', l: '#ffffff', d: '#cdb9b4', ears: <><path d="M19 15Q12-6 20-5t6 17z" /><path d="M41 15Q48-6 40-5t-6 17z" /></>, marks: <path d="M20.5 9q-2.5-9 0-10t2.7 10zM39.5 9q2.5-9 0-10t-2.7 10z" fill="#efb6c0" stroke="none" /> },
  bear: { name: 'Bear', c: '#b5835f', l: '#ecd2b4', d: '#8c5f40', ears: <><circle cx="15.5" cy="12" r="6" /><circle cx="44.5" cy="12" r="6" /></>, marks: <><circle cx="15.5" cy="12" r="3" fill="#ecd2b4" stroke="none" /><circle cx="44.5" cy="12" r="3" fill="#ecd2b4" stroke="none" /><ellipse cx="30" cy="31" rx="8.5" ry="6" fill="#ecd2b4" stroke="none" /></> },
  panda: { name: 'Panda', c: '#fbfaf6', l: '#ffffff', d: '#454b66', ears: <g fill="#454b66"><circle cx="15" cy="12" r="6" /><circle cx="45" cy="12" r="6" /></g>, marks: <><ellipse cx="22" cy="25.5" rx="5" ry="6" transform="rotate(24 22 25.5)" fill="#454b66" stroke="none" /><ellipse cx="38" cy="25.5" rx="5" ry="6" transform="rotate(-24 38 25.5)" fill="#454b66" stroke="none" /></>, eye: '#ffffff' },
  penguin: { name: 'Penguin', c: '#4d6791', l: '#ffffff', d: '#364c70', marks: <path d="M30 20q-4-6-10-4-6 3-5 11 2 12 15 12t15-12q1-8-5-11-6-2-10 4z" fill="#fff" stroke="none" />, mouth: <path d="M25.5 28.500q4.5-3 9 0-4.5 5-9 0z" fill="#f0a04b" /> },
  frog: { name: 'Frog', c: '#8dbd7c', l: '#e8f3cf', d: '#5f9250', ears: <><circle cx="19" cy="12" r="7.5" /><circle cx="41" cy="12" r="7.5" /></>, marks: <><circle cx="19" cy="12.5" r="4.6" fill="#fff" stroke="none" /><circle cx="41" cy="12.5" r="4.6" fill="#fff" stroke="none" /></>, ex: 11, ey: 12.5, lift: 8, mouth: <path d="M20 28q10 7 20 0" stroke={INK} strokeWidth="1.5" fill="none" strokeLinecap="round" /> },
  capy: { name: 'Capybara', c: '#b98f68', l: '#d9b78f', d: '#8d6544', ears: <><circle cx="15" cy="12.5" r="3.8" /><circle cx="45" cy="12.5" r="3.8" /></>, marks: <rect x="19" y="24" width="22" height="14" rx="7" fill="#d0a67c" stroke="none" />, over: <><circle cx="30" cy="4.5" r="5.2" fill="#f2a541" /><path d="M30-.5q3-3.5 6-1.5-2 3-6 1.500z" fill="#6fa35f" /></>, mouth: <><ellipse cx="30" cy="27.5" rx="3.6" ry="2" fill={INK} /><path d="M30 29.500v2.500q-2 1.8-4 .8M30 32q2 1.8 4 .8" stroke={INK} strokeWidth="1.3" fill="none" strokeLinecap="round" /></> },
}
const Eye = ({ x, y, mood, c }: { x: number; y: number; mood: Mood; c: string }) => mood === 'dance' ? <path d={`M${x - 3} ${y + 1.2}q3-4.5 6 0`} stroke={c} strokeWidth="1.8" fill="none" strokeLinecap="round" />
  : mood === 'sleep' ? <path d={`M${x - 3} ${y}q3 3 6 0`} stroke={c} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    : mood === 'worried' ? <><circle cx={x} cy={y} r="4.2" fill="#fff" stroke={INK} strokeWidth="1.1" /><circle cx={x} cy={y} r="1.5" fill={INK} /></>
      : <ellipse className="blink" cx={x} cy={y} rx="2" ry="2.4" fill={c} />

/* One buddy as a <g>, so it can sit inside a scene. `scarf` tells the two of you apart when you pick the same animal. */
export function BuddyG({ kind, mood = 'idle', scarf, headOnly, wear }: { kind: BuddyKind; mood?: Mood; scarf: string; headOnly?: boolean; wear?: string[] }) {
  const b = BUDDIES[kind], ex = b.ex ?? 7.5, ey = b.ey ?? 24.5, on = (s: string) => wear?.find(k => wearOf(k)?.slot === s), top = on('top'), face = on('face'), neck = on('neck'), hand = on('hand'), at = { ex, ey }
  return (
    <g className={'bud ' + mood + (hand && !headOnly ? ' holding' : '')}>
      {!headOnly && neck && <WearG k={neck} {...at} back />}
      {!headOnly && <g stroke={b.d} strokeWidth="1.3">
        <ellipse cx="22.5" cy="63" rx="5" ry="3" fill={kind === 'penguin' ? '#f0a04b' : b.c} /><ellipse cx="37.5" cy="63" rx="5" ry="3" fill={kind === 'penguin' ? '#f0a04b' : b.c} />
        <path d="M16 63Q12 38 30 38t14 25z" fill={kind === 'panda' ? '#454b66' : b.c} /><ellipse cx="30" cy="54" rx="8.5" ry="8.5" fill={b.l} stroke="none" />
        <g className="arm l"><ellipse cx="14.5" cy="51" rx="3.6" ry="7" fill={kind === 'panda' ? '#454b66' : b.c} /></g><g className="arm r"><ellipse cx="45.5" cy="51" rx="3.6" ry="7" fill={kind === 'panda' ? '#454b66' : b.c} /></g>
      </g>}
      <g className="bud-head">
        <g fill={b.c} stroke={b.d} strokeWidth="1.3" strokeLinejoin="round">{b.ears}<path d="M30 8.500q20.5 0 20.5 17.500T30 41.5 9.5 26 30 8.500z" />{b.marks}</g>
        <ellipse cx="17" cy="31.5" rx="3" ry="1.9" fill="#ee8f97" opacity=".6" /><ellipse cx="43" cy="31.5" rx="3" ry="1.9" fill="#ee8f97" opacity=".6" />
        {[30 - ex, 30 + ex].map(x => <Eye key={x} x={x} y={ey} mood={mood} c={b.eye || INK} />)}
        {mood === 'worried' ? <><ellipse cx="30" cy="33.5" rx="2.8" ry="3.4" fill={INK} /><path className="sweat" d="M52 9q4 5.5 0 7.500t-3-3q.5-2.5 3-4.500z" fill="#8cc4ee" stroke="#4f8fc0" strokeWidth=".8" /></> : b.mouth || nose}
        {!(kind === 'capy' && top) && b.over}
        {face && <WearG k={face} {...at} />}{top && <g transform={b.lift ? `translate(0 ${-b.lift})` : undefined}><WearG k={top} {...at} /></g>}
      </g>
      {!headOnly && neck && <WearG k={neck} {...at} />}{!headOnly && hand && <WearG k={hand} {...at} />}
      {!headOnly && !neck && <path d="M17 41q13 6.5 26 0l.8 4q-13.8 6.5-27.6 0zM36 45.500l5.5-1 1.5 10-5.5 1z" fill={scarf} />}
      {mood === 'sleep' && <g className="zzz" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M49 6h5l-5 6h5" /><path d="M56-4h4l-4 5h4" /></g>}
    </g>
  )
}
/* A scarf colour goes with the person, so it's the same on both phones: a copy written from the other side has them the other way round. */
export const scarves = { swap: false }
export const scarfOf = (w: 'a' | 'b') => (w === 'a') !== scarves.swap ? '#4a86c5' : '#c9709a'
export const Buddy = ({ kind, mood, who, size = 64, head, wear }: { kind: BuddyKind; mood?: Mood; who: 'a' | 'b'; size?: number; head?: boolean; wear?: string[] }) =>
  <svg className="buddy" viewBox={head ? '4 -8 52 52' : '0 -10 64 77'} width={size} height={head ? size : size * 77 / 64} aria-hidden="true"><BuddyG kind={kind} mood={mood} scarf={scarfOf(who)} headOnly={head} wear={wear} /></svg>

/* Where the pair sit in each scene (see art.tsx for the 400 x 130 stage). */
export type Pair = { a: BuddyKind; b: BuddyKind; ma: Mood; mb: Mood; wa?: string[]; wb?: string[]; only?: 'a' | 'b' }  // only: the other one isn't here today
const Two = ({ p, x, y, s = .62, gap = 36, head }: { p: Pair; x: number; y: number; s?: number; gap?: number; head?: boolean }) => <>{(p.only ? [p.only] : ['a', 'b'] as const).map((w, i) => <g key={w} transform={`translate(${x + (p.only ? 0 : i ? gap / 2 : -gap / 2) - 30 * s} ${y - (head ? 42 : 66) * s}) scale(${s})`}><BuddyG kind={p[w]} mood={w === 'a' ? p.ma : p.mb} scarf={scarfOf(w)} headOnly={head} wear={w === 'a' ? p.wa : p.wb} /></g>)}</>
const Afloat = ({ x, children }: { x: number; children: ReactNode }) => <g className="drift"><g className="bob"><g transform={`translate(${x} -31) scale(1.25)`}>{children}</g></g></g>
const H = 'var(--boat)', C = 'var(--sail)'
export function Ride({ kind, p }: { kind: string; p: Pair }) {
  if (kind === 'hk') return <Afloat x={314}><rect x="38" y="78" width="10" height="24" rx="2" fill={H} /><rect x="38" y="84" width="10" height="5" fill={C} /><Two p={p} x={-6} y={110} /><path d="M-54 99H56v9H-54z" fill={C} /><path d="M-48 103.500H50" stroke={H} strokeWidth="4" strokeDasharray="5 4" /><path d="M-62 107H64l-12 16h-40-50z" fill={H} /><path d="M-57 112H59" stroke={C} strokeWidth="1.5" /></Afloat>
  if (kind === 'gz') return <Afloat x={333}><path d="M-38 106V62M38 106V62" stroke={H} strokeWidth="2.4" /><Two p={p} x={0} y={110} s={.58} gap={33} /><path d="M-48 64q48-16 96 0l-4 5h-88z" fill={H} /><g fill={C} stroke={H} strokeWidth="1"><ellipse cx="-43" cy="76" rx="4.5" ry="5.5" /><ellipse cx="43" cy="76" rx="4.5" ry="5.5" /></g><path d="M-52 105H52q-3 17-14 17h-76q-11 0-14-17z" fill={H} /><path d="M-46 111H46" stroke={C} strokeWidth="2.6" strokeDasharray="7 4" /></Afloat>
  if (kind === 'sz') return <Afloat x={338}><path d="M0 104V44" stroke={H} strokeWidth="2.4" /><path d="M3 46q40 20 38 50H3zM-3 52q-30 18-32 44h32z" fill={C} stroke={H} strokeWidth="1" /><Two p={p} x={0} y={111} /><path d="M-46 106H48l-12 17h-70z" fill={H} /><path d="M-41 111H44" stroke={C} strokeWidth="1.5" /></Afloat>
  if (kind === 'mo') return <Afloat x={338}><path d="M-8 104Q-34 74-14 46 14 70 6 104zM16 104q-10-30 10-50 22 22 12 50z" fill={C} stroke={H} strokeWidth="1" /><path d="M-21 66q12-3 24 2M-22 82q14-3 28 1M17 74q11-3 22 1M16 88q11-2 23 1" stroke={H} strokeWidth="1" fill="none" /><Two p={p} x={0} y={111} s={.58} gap={33} /><path d="M-50 102q50 8 96-4l-12 25h-68z" fill={H} /><circle cx="-34" cy="112" r="3" fill={C} /></Afloat>
  if (kind === 'travel') return <g className="drift far"><g transform="translate(-35 -25) scale(1.25)"><path d="M-1400 100V58H288q46 2 72 42z" fill={C} /><path d="M-1400 92H353l6 8H-1400z" fill={H} /><path d="M300 66q22 4 36 20h-36z" fill={H} /><g fill="var(--near)">{[...Array(8)].map((_, i) => <rect key={i} x={150 - i * 46} y="66" width="34" height="20" rx="5" />)}</g><rect x="196" y="62" width="94" height="28" rx="8" fill="var(--glint)" /><clipPath id="win"><rect x="196" y="40" width="94" height="50" rx="8" /></clipPath><g clipPath="url(#win)"><Two p={p} x={243} y={98} s={.7} gap={44} /></g><rect x="196" y="62" width="94" height="28" rx="8" fill="none" stroke={H} strokeWidth="2.4" /></g></g>
  if (kind === 'school') return <Two p={p} x={330} y={127} s={.84} gap={52} />
  return <><path d="M262 116l98-3 16 13H248z" fill={C} /><path d="M286 115l-6 11M312 114.500l-1 11.500M338 114l6 12M256 121l116-2" stroke={H} strokeWidth="1.2" opacity=".55" /><Two p={p} x={308} y={124} s={.8} gap={50} /><g transform="translate(364 106)"><path d="M-11 0h22l-3 15H-8z" fill={H} /><path d="M-8 0q8-14 16 0" stroke={H} strokeWidth="2" fill="none" /></g></>
}
