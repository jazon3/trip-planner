import type { Purse } from './store'

/* Points: 10 for a day the two of you, together, keep within your day budgets, and 1 more for every 10% you're under, up to 10.
   A spin of the prize machine costs 10 and always gives an outfit you don't have. */
export const SPIN = 10
export const dayPoints = (spent: number, budget: number) => spent > budget + .005 ? 0 : 10 + Math.min(10, Math.max(0, Math.floor((1 - spent / budget) * 10 + 1e-6)))
export const pointsIn = (p: Purse) => Math.max(0, Object.values(p.got).reduce((n, x) => n + x, 0) - p.prizes.reduce((n, x) => n + x.cost, 0))

/* ---------- drawing helpers ---------- */
type Mark = [string, string, number?] // [path, fill], or [path, stroke, width]. The colour 'c' is the outfit's own.
const E = (x: number, y: number, a: number, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0z`
const B = (x: number, y: number, w: number, h: number, q = 1) => `M${x + q} ${y}h${w - 2 * q}q${q} 0 ${q} ${q}v${h - 2 * q}q0 ${q} ${-q} ${q}h${-(w - 2 * q)}q${-q} 0 ${-q} ${-q}v${-(h - 2 * q)}q0 ${-q} ${q} ${-q}z`
const f1 = (n: number) => Math.round(n * 10) / 10
const Star = (x: number, y: number, r: number) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; return `${f1(x + q * Math.cos(a))} ${f1(y + q * Math.sin(a))}` }).join('L') + 'z'
const Heart = (x: number, y: number, s: number) => `M${x} ${y + s}C${f1(x - 1.7 * s)} ${y} ${x - s} ${f1(y - 1.2 * s)} ${x} ${f1(y - .35 * s)}C${x + s} ${f1(y - 1.2 * s)} ${f1(x + 1.7 * s)} ${y} ${x} ${y + s}z`
const Y = '#f4c767', O = '#e79a4f', R = '#d9776a', P = '#f0a3b5', U = '#5b8fc4', V = '#a38fd2', K = '#343a56', W = '#fff8ec', G = '#86b58f', D = '#4f8064', T = '#d9a469', N = '#42618c', S = '#9aa6bd', C = 'c', H = 'rgba(255,255,255,.6)', X = '#8a90a8', F = '#8dbd7c', M = '#a8714a'

/* Drawn on the buddy's 60 x 66 stage, except faces, which are centred on the eyes ('eyes') or the nose ('nose').
   rare: 1 common, 2 rare, 3 super rare. Each colour is its own prize, saved as "<key>-<colour number>". */
export type Slot = 'top' | 'face' | 'neck' | 'hand'
type Wear = { name: string; slot: Slot; rare: 1 | 2 | 3; cols: string[]; art: Mark[]; back?: Mark[]; at?: 'eyes' | 'nose'; box?: string }
const w = (slot: Slot, rare: 1 | 2 | 3, name: string, cols: string[], art: Mark[], more: Partial<Wear> = {}): Wear => ({ name, slot, rare, cols, art, ...more })
const one = [Y], side = { box: '29 -4 28 28' }, tall = { box: '20 -18 56 84' }, eyes = { at: 'eyes' as const }
export const WEARS: Record<string, Wear> = {
  party: w('top', 1, 'Party hat', [V, R, U], [['M20 11L30-11 40 11q-10 4-20 0z', C], ['M24 3.5l12-1M21.5 8l17-1', Y, 2], [E(30, -11, 3.5), Y]]),
  beanie: w('top', 1, 'Beanie', [R, U, G], [['M15 13Q15-4 30-4t15 17z', C], [B(13, 8, 34, 7, 3.5), W], [E(30, -6, 4.5), W]]),
  beret: w('top', 1, 'Beret', [K, R, D], [['M12 8Q12-3 29-3T47 5q1 5-17 5T12 8z', C], ['M30-3l2-4', C, 2.5]]),
  tophat: w('top', 1, 'Top hat', [K, V], [[B(20, -12, 20, 21, 2), C], [B(20, 2, 20, 4, .1), Y], [B(13, 7, 34, 4.5, 2.2), C]]),
  cap: w('top', 1, 'Cap', [U, R, G], [['M16 11Q16-3 30-3t14 14z', C], ['M42 7q12 0 15 6-10 2-18-1z', W], ['M30-2v12', H, 1.2], [E(30, -3, 1.8), W]]),
  bucket: w('top', 1, 'Bucket hat', ['#efd9ad', P, U], [['M19 8l3-13h16l3 13z', C], ['M19 6q11-4 22 0l7 8q-18-5-36 0z', C], ['M20 4q10-3 20 0', H, 2]]),
  straw: w('top', 1, 'Straw hat', [R, U], [['M20 8Q20-6 30-6t10 14z', '#e9c98a'], [E(30, 9, 21, 4), '#e9c98a'], ['M20 5q10 3 20 0', C, 3.5], ['M14 9.5q16 3 32 0', '#cda763', 1.1]]),
  flower: w('top', 1, 'Flower', [P, W, V], [[[[47.6, 10], [44.4, 14.4], [39.3, 12.7], [39.3, 7.3], [44.4, 5.6]].map(([x, y]) => E(x, y, 4)).join(''), C], [E(43, 10, 3), Y]], side),
  bow: w('top', 1, 'Bow', [R, P, U], [['M42 9L32.5 5q-1 7 2 12zM42 9l8.5-7q3 6-1 12z', C], [E(42, 9, 3), W]], side),
  frog: w('top', 2, 'Frog hat', [F], [['M14 14Q14-3 30-3t16 17z', F], [E(21, -3, 5.5) + E(39, -3, 5.5), F], [E(21, -3.5, 3.2) + E(39, -3.5, 3.2), W], [E(21, -3.5, 1.4) + E(39, -3.5, 1.4), K], ['M24 8q6 3.5 12 0', K, 1.4], [E(20, 7, 2, 1.2) + E(40, 7, 2, 1.2), P]]),
  grad: w('top', 2, 'Graduation cap', [K], [['M19 4v7q11 6 22 0V4z', '#262c46'], ['M9 3L30-6 51 3 30 11z', K], ['M30 2.5l16 3v8', Y, 1.8], [E(46, 15, 2.4), Y]]),
  chef: w('top', 2, 'Chef hat', [W], [['M20 4q-9-3-6-10 3-6 9-3 7-7 14 0 6-3 9 3 3 7-6 10z', W], [B(19, 2, 22, 9, 2), W], ['M19 4.5h22M25-1v-5M35-1v-5', '#cdbfa6', 1]]),
  phones: w('top', 2, 'Headphones', [U, P], [['M9.5 24Q8 2 30 2t20.5 22', K, 3.5], [B(5, 18, 8, 14, 4) + B(47, 18, 8, 14, 4), C]], { box: '0 -6 60 44' }),
  cowboy: w('top', 2, 'Cowboy hat', [M, P], [['M19 8q0-15 6-15 3 0 5 3 2-3 5-3 6 0 6 15z', C], ['M6 4q6 5 24 5t24-5q-2 10-24 10T6 4z', C], ['M19.5 5q10.5 3 21 0', W, 2.2]]),
  wizard: w('top', 2, 'Wizard hat', [V, N], [['M18 10L33-17q2 5 1 9l8 18z', C], [E(30, 10, 20, 4.2), C], [Star(30, 1, 4.5), Y]]),
  santa: w('top', 2, 'Santa hat', [R], [['M15 11Q17-6 33-6q12 1 15 12-7-5-11-4 4 4 6 9z', R], [B(13, 8, 34, 6.5, 3.2), W], [E(48, 7, 3.8), W]]),
  pirate: w('top', 2, 'Pirate hat', [K], [['M8 9q4-17 22-17T52 9q-22-7-44 0z', K], ['M11 8.5q19-6 38 0', Y, 1.6], ['M25 4.5l10-3M25 1.5l10 3', W, 1.5], [E(30, -2, 3.4), W], [E(28.8, -2.4, .8) + E(31.2, -2.4, .8), K]]),
  viking: w('top', 2, 'Viking helmet', [S], [['M15 6Q5 4 4-8q7 5 13 7zM45 6q10-2 11-14-7 5-13 7z', W], ['M15 12Q15-5 30-5t15 17z', S], ['M30-5v14', Y, 2.6], [B(13, 8, 34, 5, 2.5), Y]]),
  dimsum: w('top', 2, 'Dim sum hat', [T], [[E(24, -5, 5, 4.5) + E(36, -5, 5, 4.5) + E(30, -7, 5.5, 5), W], ['M30-11v4M27.5-10l1.2 3M32.5-10l-1.2 3', '#d8c9ae', 1], [B(16, -3, 28, 13, 3), T], ['M16 3.5h28', '#b97f45', 1.8]]),
  tart: w('top', 2, 'Egg tart hat', [T], [['M15 2h30l-4 9q-11 3-22 0z', T], [E(30, 2, 16, 5), '#e3b071'], [E(30, 1.3, 12.5, 3.4), Y], [E(26, 1, 2, .8) + E(34, 2, 1.5, .6), O]]),
  propeller: w('top', 2, 'Propeller cap', [R], [['M16 11Q16-3 30-3t14 14z', Y], ['M30-3q-6 5-6 14h12q0-9-6-14z', R], ['M30-3v-6', K, 2], [E(23, -9, 7, 2.2), U], [E(37, -9, 7, 2.2), G]]),
  garland: w('top', 2, 'Flower crown', [P], [['M13 10q17-8 34 0', D, 3], [E(15, 9, 3.8) + E(45, 9, 3.8), P], [E(22, 6, 3.8) + E(38, 6, 3.8), W], [E(30, 5, 4.3), V], [E(15, 9, 1.4) + E(45, 9, 1.4) + E(22, 6, 1.4) + E(38, 6, 1.4) + E(30, 5, 1.6), Y]]),
  cloud: w('top', 2, 'Rain cloud', ['#cfd8e8'], [[E(22, -8, 6) + E(31, -11, 7.5) + E(39, -8, 6) + B(17, -9, 27, 7.5, 3.7), '#cfd8e8'], ['M22 1.5l-1.5 4M30 2.5l-1.5 4M38 1.5l-1.5 4', '#6fa8dc', 2]]),
  halo: w('top', 3, 'Halo', one, [[E(30, -7, 14, 4.5), '#fff3c4', 6], [E(30, -7, 14, 4.5), Y, 2.8]]),
  crown: w('top', 3, 'Golden crown', one, [['M16 11V-5l7 6.5L30-9l7 10.5L44-5v16q-14 4.5-28 0z', Y], ['M16 8.5q14 4.5 28 0', O, 1.5], [E(30, 4, 2.4), R], [E(22, 4.5, 1.8) + E(38, 4.5, 1.8), U]]),
  tiara: w('top', 3, 'Tiara', [P, U], [['M14 11q1-10 8-8 3-7 8-12 5 5 8 12 7-2 8 8-16-7-32 0z', '#dfe6f2'], ['M30-4l3 4-3 4-3-4z', C], [E(21.5, 5.5, 1.8) + E(38.5, 5.5, 1.8), C]]),
  horn: w('top', 3, 'Unicorn horn', ['#f7d9e6'], [['M25 8L31-17l5 24z', '#f7d9e6'], ['M26.5 2l8.5-2.5M28-4.5l6-2M29.3-10.5l3-1.2', '#d99abc', 1.5], [E(24, 8, 3.2) + E(37, 8, 3.2), V], [E(30.5, 9, 3.2), P]]),
  ufo: w('top', 3, 'Little UFO', [S], [['M24-2L18 10h24L36-2z', 'rgba(255,240,180,.7)'], ['M22-7Q22-17 30-17t8 10z', '#bfe3f5'], [E(30, -6, 16, 4.6), S], [E(19, -5.5, 1.5) + E(41, -5.5, 1.5), Y], [E(30, -4, 1.5), R]]),

  specs: w('face', 1, 'Round glasses', [K, R], [[E(-8, 0, 6.5) + E(8, 0, 6.5), C, 1.8], ['M-1.5 0h3', C, 1.8]], eyes),
  monocle: w('face', 1, 'Monocle', one, [[E(8, 0, 6.8), Y, 1.8], ['M13 5q5 7 1 13', Y, 1.2]], eyes),
  tache: w('face', 1, 'Moustache', [K, M], [['M0 7.5q-3-3-7-1-4 3-8 0 2 6 8 6 5 0 7-3 2 3 7 3 6 0 8-6-4 3-8 0-4-2-7 1z', C]], { at: 'nose', box: '-20 -8 40 34' }),
  threed: w('face', 1, '3D glasses', [W], [[B(-16.5, -5.5, 33, 11, 2), W], [B(-14.5, -3.8, 12.5, 7.6, 1), R], [B(2, -3.8, 12.5, 7.6, 1), U]], eyes),
  shades: w('face', 2, 'Sunglasses', [K, P, U], [['M-16-4.5h32v3q0 8-7.5 8T1.5-1h-3q0 7.5-7 7.5T-16-1.5z', C], ['M-12-2l4 5M5-2l4 5', H, 1.6]], eyes),
  hearts: w('face', 2, 'Heart glasses', [R, P], [[Heart(-8, 0, 7) + Heart(8, 0, 7), C], ['M-2.5-1h5', C, 1.8], ['M-12-2.5l2-1.5M4-2.5l2-1.5', H, 1.6]], eyes),
  stars: w('face', 2, 'Star glasses', one, [[Star(-8, 0, 9.5) + Star(8, 0, 9.5), Y], [E(-8, 0, 3.4) + E(8, 0, 3.4), K]], eyes),
  snorkel: w('face', 2, 'Snorkel', [U, O], [[B(-16, -6.5, 32, 14, 6), 'rgba(190,230,250,.55)'], [B(-16, -6.5, 32, 14, 6), C, 3], ['M17 4q7 0 6-20', C, 3]], eyes),

  bowtie: w('neck', 1, 'Bow tie', [R, U, K], [['M30 44l-9-5q-2 5 0 10zM30 44l9-5q2 5 0 10z', C], [E(30, 44, 2.6), W]]),
  tie: w('neck', 1, 'Tie', [U, R], [['M27 41h6l-1.5 4.5 3 10.5-4.5 4.5-4.5-4.5 3-10.5z', C], ['M26.5 50l5.5 3M26.5 55l4 2', H, 1.4]]),
  stripes: w('neck', 1, 'Striped scarf', [R, D, V], [['M17 41q13 6.5 26 0l.8 5q-13.8 6.5-27.6 0zM36 45.5l5.5-1 1.7 13-5.5 1z', C], ['M22 43.6l-.6 4.5M28.5 45v4.5M35 44.6l.6 4M37.5 51l5-1M38 55l5-1', W, 1.7]]),
  bandana: w('neck', 1, 'Bandana', [R, U, G], [['M17 41q13 6 26 0l-13 14.5z', C], [E(25, 45.8, 1) + E(35, 45.8, 1) + E(30, 47, 1) + E(30, 51, 1), W]]),
  lei: w('neck', 1, 'Flower garland', [P, V], [[E(17.5, 42, 3) + E(26, 47, 3) + E(34, 47, 3) + E(42.5, 42, 3), C], [E(21.5, 45, 3) + E(38.5, 45, 3), W], [E(30, 48, 3), Y]]),
  bell: w('neck', 1, 'Bell collar', [R, U], [['M17 41q13 7 26 0', C, 3.4], [E(30, 48.5, 4), Y], ['M26.5 49h7', O, 1.3], [E(30, 51.2, 1), K]]),
  pearls: w('neck', 2, 'Pearls', ['#efe6f5'], [['M17.5 41.5q12.5 9 25 0', '#bba9cd', 5.4], [E(18.5, 42, 2) + E(22, 44.2, 2) + E(26, 45.7, 2) + E(30, 46.2, 2) + E(34, 45.7, 2) + E(38, 44.2, 2) + E(41.5, 42, 2), '#ffffff']]),
  medal: w('neck', 2, 'Medal', [U, R], [['M22 42l8 9 8-9', C, 3.4], [E(30, 53.5, 5.6), O], [E(30, 53, 5), Y], [Star(30, 53, 3.2), W]]),
  camera: w('neck', 2, 'Camera', [K], [['M18 42l6 9M42 42l-6 9', M, 1.8], [B(20, 49, 20, 12, 2.5), K], [E(30, 55, 4.2), S], [E(30, 55, 2.6), N], [B(34, 50.5, 4, 2, .6), Y]]),
  cape: w('neck', 3, 'Hero cape', [R, V], [['M17 41q13 6.5 26 0', C, 3], [E(30, 45, 3), Y]], { back: [['M18 40Q1 52 4 64q26 5 52 0 3-12-14-24z', C]], box: '2 36 56 32' }),

  balloon: w('hand', 1, 'Balloon', [R, U, Y], [['M49 56Q54 38 52 15', X, 1.2], [E(52, 3, 8.5, 10.5), C], ['M50 15.5h4l-2-3z', C], ['M47.5-1q1.5-3.5 4-4', H, 1.8]], tall),
  boba: w('hand', 1, 'Milk tea', ['#e6bf92'], [['M52 44l2-10', R, 1.8], ['M46 45h12l-1.5 14q-.2 1.5-1.7 1.5h-5.6q-1.5 0-1.7-1.5z', '#e6bf92'], [B(45, 43, 14, 3, 1), W], [E(50, 57.5, 1.2) + E(53, 58, 1.2) + E(54.8, 55.5, 1.2) + E(51, 54.5, 1.2), K]]),
  icecream: w('hand', 1, 'Ice cream', [P, '#a9d8c2'], [['M47 47l5 14 5-14z', T], [E(52, 44, 6), C], [E(52, 37, 4.8), W], [E(52, 32, 1.7), R]]),
  lantern: w('hand', 1, 'Lantern', [O], [['M46 56L54 35', M, 1.8], ['M54 35v5', M, 1.2], [E(54, 47, 6.5, 6), O], ['M54 41v12M50.5 42.5q-2 4.5 0 9M57.5 42.5q2 4.5 0 9', '#cf7f36', 1], [B(51, 39.5, 6, 2, .6) + B(51, 52.5, 6, 2, .6), M]]),
  lolly: w('hand', 1, 'Lollipop', [R, V], [['M49 59L53 42', '#d8c9ae', 1.9], [E(54, 37, 6.8), C], ['M54 37q2-2 3 0t-3 3-5-3 5-5', W, 1.5]]),
  suitcase: w('hand', 1, 'Suitcase', [M, U, P], [['M49 47v-4h7v4', K, 1.8], [B(44, 47, 17, 14, 2.5), C], ['M48.5 47v14M56.5 47v14', H, 1.7]], { box: '38 36 28 28' }),
  book: w('hand', 1, 'Book', [U, R, G], [[B(45, 45, 14, 15, 1.5), C], [B(47.5, 47.5, 9, 4, .8), W], ['M45 57h14', W, 1.5]], { box: '38 38 28 28' }),
  umbrella: w('hand', 2, 'Umbrella', [U, R, Y], [['M53 0v56q0 5-4.5 4', M, 1.9], ['M35 3Q37-15 53-15T71 3q-4.5-3-9 0-4.5-3-9 0-4.5-3-9 0-4.5-3-9 0z', C], ['M53-15v-2.5', M, 1.9]], tall),
  bouquet: w('hand', 2, 'Bouquet', [R, V], [['M52 61l-6-14h12z', '#cfe3d0'], [E(47, 43, 3.8), P], [E(52, 39, 4), C], [E(57, 43, 3.8), Y], [E(52, 45, 3.4), W]]),
  guitar: w('hand', 2, 'Little guitar', [T, R], [[E(46, 55.5, 6.5) + E(51, 48.5, 5), C], [E(47.5, 53.5, 2.2), K], ['M50 50L60 36', M, 2.6], ['M58.5 34l3.5 3', K, 2.6]]),
  kite: w('hand', 2, 'Kite', [R, U], [['M49 57Q57 40 54 19', X, 1.1], ['M54 19q4 4 0 7t1 7', C, 1.8], ['M54-13l9 13-9 18-9-18z', C], ['M54-13v31M45 0h18', W, 1.2]], tall),
  sparkler: w('hand', 3, 'Sparkler', one, [['M48 58L53 34', X, 1.7], ['M53 21v-5M53 41v3M42 30h-4M64 30h4M45 22l-3-3M61 22l3-3M45 38l-3 3M61 38l3 3', Y, 2], [Star(53, 30, 7.5), '#ffe9a8']], { box: '32 12 42 50' }),
  wand: w('hand', 3, 'Magic wand', one, [['M47 60L54 40', V, 2.4], [Star(55, 32, 9), Y], ['M43 28l-2-2M65 43l2 2M66 25l2-2', P, 1.8]], { box: '34 18 38 46' }),
  trophy: w('hand', 3, 'Trophy', one, [['M47 42h-3.5q0 6 4.5 6M59 42h3.5q0 6-4.5 6', O, 1.8], ['M46.5 40h13v6q0 7-6.5 7t-6.5-7z', Y], ['M53 53v4', O, 2.4], [B(48.5, 57, 9, 3.5, 1), M], [Star(53, 45.5, 3.2), W]], { box: '38 34 30 30' }),
}
export const SLOTS_W: [Slot, string][] = [['top', 'Hats'], ['face', 'Faces'], ['neck', 'Necks'], ['hand', 'Hands']]
export const RARE = ['', 'Common', 'Rare', 'Super rare'], RARE_COL = ['', '#6495c8', '#a38fd2', '#f4c767']
export const wearOf = (k: string) => { const [key, n] = k.split('-'), x = WEARS[key]; return x && x.cols[+n] ? x : null }
const colOf = (k: string) => { const [key, n] = k.split('-'); return WEARS[key].cols[+n] }
export const ALL = Object.entries(WEARS).flatMap(([k, x]) => x.cols.map((_, n) => `${k}-${n}`))

const Marks = ({ m, c }: { m: Mark[]; c: string }) => <>{m.map(([d, col, sw], i) => { const x = col === 'c' ? c : col; return <path key={i} d={d} fill={sw ? 'none' : x} stroke={sw ? x : 'none'} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" /> })}</>
/* What a buddy is wearing in one place. ex, ey: how far apart and how high that animal's eyes are. */
export const WearG = ({ k, ex, ey, back }: { k: string; ex: number; ey: number; back?: boolean }) => { const x = wearOf(k); if (!x || (back && !x.back)) return null
  const g = <Marks m={back ? x.back! : x.art} c={colOf(k)} />
  return x.at === 'eyes' ? <g transform={`translate(30 ${ey}) scale(${ex / 8} 1)`}>{g}</g> : x.at === 'nose' ? <g transform="translate(30 24.5)">{g}</g> : g }
export const WearArt = ({ k, size = 60 }: { k: string; size?: number }) => { const x = wearOf(k)!; return <svg viewBox={x.box || (x.slot === 'top' ? '4 -20 52 40' : x.slot === 'face' ? '-24 -20 48 40' : x.slot === 'neck' ? '12 34 36 30' : '36 26 32 38')} width={size} height={size} aria-hidden="true">{x.back && <Marks m={x.back} c={colOf(k)} />}<Marks m={x.art} c={colOf(k)} /></svg> }

/* What comes out: about 2 in 3 are common and 1 in 14 super rare, never one you have. After 7 common ones in a row the next is better. */
export function drawPrize(p: Purse, rnd: () => number = Math.random): string | null {
  const has = new Set(p.prizes.map(x => x.what)), left = ALL.filter(k => !has.has(k)); if (!left.length) return null
  const last = p.prizes.slice(-7), dry = last.length === 7 && last.every(x => wearOf(x.what)?.rare === 1), n = rnd()
  const have = [1, 2, 3].filter(r => left.some(k => wearOf(k)!.rare === r)); let want = dry ? (n < .8 ? 2 : 3) : n < .65 ? 1 : n < .93 ? 2 : 3
  if (!have.includes(want)) want = (dry && have.find(r => r > 1)) || have[0] // that kind is all found: fall back to what's left
  const kinds = [...new Set(left.filter(k => wearOf(k)!.rare === want).map(k => k.split('-')[0]))], kind = kinds[Math.floor(rnd() * kinds.length)], cols = left.filter(k => k.split('-')[0] === kind)
  return cols[Math.floor(rnd() * cols.length)]
}
export const Coin = ({ size = 22 }: { size?: number }) => <svg className="coin" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#d99a2b" /><circle cx="12" cy="11.3" r="10" fill={Y} /><path d={Star(12, 11.6, 6.4)} fill="#fff3c4" stroke="#d99a2b" strokeWidth=".9" strokeLinejoin="round" /></svg>

/* Points and outfits read back from storage or a backup. */
export function cleanPurse(o: any, today: string, ok: (v: unknown) => boolean): Purse {
  const day = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v), p: Purse = { since: day(o?.since) ? o.since : today, got: {}, prizes: [], wear: { a: [], b: [] } }
  for (const [k, v] of Object.entries(o?.got || {})) if (day(k) && Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 20) p.got[k] = v as number
  for (const x of Array.isArray(o?.prizes) ? o.prizes : []) if (x && ok(x.id) && typeof x.what === 'string' && wearOf(x.what) && day(x.date) && !p.prizes.some(y => y.what === x.what)) p.prizes.push({ id: x.id, what: x.what, date: x.date, cost: Number.isInteger(x.cost) && x.cost >= 0 && x.cost <= 1000 ? x.cost : SPIN })
  for (const z of ['a', 'b'] as const) for (const k of Array.isArray(o?.wear?.[z]) ? o.wear[z] : []) if (p.prizes.some(x => x.what === k) && !p.wear[z].some(y => wearOf(y)!.slot === wearOf(k)!.slot)) p.wear[z].push(k)
  return p
}
