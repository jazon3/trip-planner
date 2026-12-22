import type { ReactNode } from 'react'
import type { Prize, Purse } from './store'

/* Points: 10 for each person who keeps within their day budget, in one shared pot. A turn of the prize machine costs 20. */
export const DAY_POINTS = 10, TURN_COST = 20
export const balance = (p: Purse) => Math.max(0, Object.values(p.got).reduce((n, x) => n + x, 0) - p.prizes.reduce((n, x) => n + x.cost, 0))

/* Things a buddy can wear, drawn over the head on the buddy's 60 x 66 stage. rare: 1 common, 2 rare, 3 super rare. */
type Wear = { name: string; rare: 1 | 2 | 3; on: 'top' | 'eyes' | 'side'; art: ReactNode }
const Y = '#f4c767', O = '#e79a4f', R = '#d9776a', P = '#f0a3b5', U = '#5b8fc4', V = '#a38fd2', K = '#343a56', W = '#fff8ec'
export const WEARS: Record<string, Wear> = {
  party: { name: 'Party hat', rare: 1, on: 'top', art: <><path d="M20 11L30-11 40 11q-10 4-20 0z" fill={V} /><path d="M23.5 4l12-1M21.5 8.500l17-1" stroke={Y} strokeWidth="2" /><circle cx="30" cy="-11" r="3.5" fill={Y} /></> },
  beanie: { name: 'Beanie', rare: 1, on: 'top', art: <><path d="M15 13Q15-4 30-4t15 17z" fill={R} /><rect x="13" y="8" width="34" height="7" rx="3.5" fill={W} /><circle cx="30" cy="-6" r="4.5" fill={W} /></> },
  beret: { name: 'Beret', rare: 1, on: 'top', art: <g transform="rotate(-9 30 6)"><ellipse cx="29" cy="5" rx="18" ry="7.5" fill={K} /><path d="M29-2l1.5-4" stroke={K} strokeWidth="2.5" strokeLinecap="round" /></g> },
  tophat: { name: 'Top hat', rare: 1, on: 'top', art: <><rect x="20" y="-12" width="20" height="21" rx="2" fill={K} /><rect x="20" y="2" width="20" height="4" fill={R} /><rect x="13" y="7" width="34" height="4.5" rx="2.2" fill={K} /></> },
  flower: { name: 'Flower', rare: 1, on: 'side', art: <g transform="translate(43 10)">{[0, 72, 144, 216, 288].map(a => <circle key={a} r="4" cx={4.6 * Math.cos(a * Math.PI / 180)} cy={4.6 * Math.sin(a * Math.PI / 180)} fill={P} />)}<circle r="3" fill={Y} /></g> },
  bow: { name: 'Bow', rare: 1, on: 'side', art: <g transform="translate(42 9) rotate(18)" fill={R}><path d="M0 0L-9-6q-2 6 0 12zM0 0L9-6q2 6 0 12z" /><circle r="3" fill="#b85a4e" /></g> },
  specs: { name: 'Round glasses', rare: 1, on: 'eyes', art: <g fill="#ffffff" fillOpacity=".25" stroke={K} strokeWidth="1.8"><circle cx="-8" cy="0" r="6.5" /><circle cx="8" cy="0" r="6.5" /><path d="M-1.5 0h3" fill="none" /></g> },
  shades: { name: 'Sunglasses', rare: 2, on: 'eyes', art: <><path d="M-16-4.500h32v3q0 8-7.5 8T1.5-1h-3q0 7.5-7 7.500T-16-1.500z" fill={K} /><path d="M-12-2l4 5M5-2l4 5" stroke="#8b93b5" strokeWidth="1.6" strokeLinecap="round" /></> },
  phones: { name: 'Headphones', rare: 2, on: 'side', art: <><path d="M9.5 24Q8 2 30 2t20.5 22" fill="none" stroke={K} strokeWidth="3.5" /><rect x="5" y="18" width="8" height="14" rx="4" fill={U} /><rect x="47" y="18" width="8" height="14" rx="4" fill={U} /></> },
  grad: { name: 'Graduation cap', rare: 2, on: 'top', art: <><path d="M19 4v7q11 6 22 0V4z" fill="#262c46" /><path d="M9 3L30-6 51 3 30 11z" fill={K} /><path d="M30 2.500l16 3v8" fill="none" stroke={Y} strokeWidth="1.8" /><circle cx="46" cy="15" r="2.4" fill={Y} /></> },
  chef: { name: 'Chef hat', rare: 2, on: 'top', art: <g fill={W} stroke="#cdbfa6" strokeWidth="1"><path d="M20 4q-9-3-6-10 3-6 9-3 7-7 14 0 6-3 9 3 3 7-6 10z" /><rect x="19" y="2" width="22" height="9" rx="2" /></g> },
  halo: { name: 'Halo', rare: 3, on: 'side', art: <><ellipse cx="30" cy="-7" rx="14" ry="4.5" fill="none" stroke="#fff3c4" strokeWidth="6" opacity=".6" /><ellipse cx="30" cy="-7" rx="14" ry="4.5" fill="none" stroke={Y} strokeWidth="2.8" /></> },
  crown: { name: 'Golden crown', rare: 3, on: 'top', art: <><path d="M16 11V-5l7 6.500L30-9l7 10.500L44-5v16q-14 4.5-28 0z" fill={Y} stroke={O} strokeWidth="1.4" strokeLinejoin="round" /><circle cx="30" cy="5.5" r="2.6" fill={R} /><circle cx="21.5" cy="6" r="1.9" fill={U} /><circle cx="38.5" cy="6" r="1.9" fill={U} /></> },
}
export const RARE = ['', 'Common', 'Rare', 'Super rare']
/* Placed on a head: glasses go where that animal's eyes are. */
export const WearG = ({ k, ex, ey }: { k: string; ex: number; ey: number }) => { const w = WEARS[k]; return !w ? null : w.on === 'eyes' ? <g transform={`translate(30 ${ey}) scale(${ex / 8} 1)`}>{w.art}</g> : <g>{w.art}</g> }
export const WearArt = ({ k, size = 60 }: { k: string; size?: number }) => { const w = WEARS[k]; return <svg viewBox={w.on === 'eyes' ? '-24 -24 48 48' : k === 'phones' ? '0 -8 60 48' : k === 'flower' || k === 'bow' ? '29 -4 28 28' : '4 -18 52 40'} width={size} height={size} aria-hidden="true">{w.art}</svg> }

export const COUPONS = ['Pick where we eat next', 'Bubble tea, the other one pays', 'Ten-minute shoulder rub', 'Sleep in, breakfast gets brought', 'Choose the music all day', 'The other one carries the bags', 'Dessert tonight, no arguing', 'Pick the next movie', 'One “you were right”', 'Skip one chore']
/* What comes out: about 6 in 10 are coupons. Outfits don't repeat, and after four coupons in a row the next is always an outfit. */
export function drawPrize(p: Purse, rnd: () => number = Math.random): { kind: Prize['kind']; what: string } | null {
  const owned = new Set(p.prizes.filter(x => x.kind === 'wear').map(x => x.what)), left = Object.keys(WEARS).filter(k => !owned.has(k)), last = p.prizes.slice(-4), dry = last.length === 4 && last.every(x => x.kind === 'coupon')
  if (left.length && (dry || !p.coupons.length || rnd() < .4)) { const weight = (k: string) => [0, 6, 3, 1][WEARS[k].rare]; let n = rnd() * left.reduce((a, k) => a + weight(k), 0); return { kind: 'wear', what: left.find(k => (n -= weight(k)) < 0) || left[left.length - 1] } }
  if (!p.coupons.length) return null
  const prev = [...p.prizes].reverse().find(x => x.kind === 'coupon')?.what, pool = p.coupons.length > 1 ? p.coupons.filter(x => x !== prev) : p.coupons
  return { kind: 'coupon', what: pool[Math.floor(rnd() * pool.length)] }
}
export const Coin = ({ size = 22 }: { size?: number }) => <svg className="coin" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#d99a2b" /><circle cx="12" cy="11.3" r="10" fill={Y} /><path d="M12 5.500l1.9 3.8 4.2.6-3 3 .7 4.2-3.8-2-3.8 2 .7-4.2-3-3 4.2-.6z" fill="#fff3c4" stroke="#d99a2b" strokeWidth=".9" strokeLinejoin="round" /></svg>

/* Prizes read back from storage or a backup. */
export function cleanPurse(o: any, today: string, ok: (v: unknown) => boolean): Purse {
  const day = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v), p: Purse = { since: day(o?.since) ? o.since : today, got: {}, prizes: [], coupons: Array.isArray(o?.coupons) ? o.coupons.filter((x: any) => typeof x === 'string' && x.trim()).map((x: string) => x.slice(0, 80)).slice(0, 60) : [...COUPONS], wear: { a: '', b: '' } }
  for (const [k, v] of Object.entries(o?.got || {})) if (day(k) && typeof v === 'number' && v >= 0 && v <= 2 * DAY_POINTS) p.got[k] = v
  for (const x of Array.isArray(o?.prizes) ? o.prizes : []) if (x && ok(x.id) && typeof x.what === 'string' && (x.kind === 'coupon' || (x.kind === 'wear' && WEARS[x.what])) && day(x.date)) p.prizes.push({ id: x.id, kind: x.kind, what: x.what.slice(0, 80), who: x.who === 'b' ? 'b' : 'a', date: x.date, cost: typeof x.cost === 'number' && x.cost >= 0 && x.cost <= 1000 ? x.cost : TURN_COST, ...(day(x.used) ? { used: x.used } : {}) })
  for (const w of ['a', 'b'] as const) if (p.prizes.some(x => x.kind === 'wear' && x.what === o?.wear?.[w])) p.wear[w] = o.wear[w]
  return p
}
