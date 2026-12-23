import type { Purse } from './store'
import { B, E, Heart, INK, Parts, Star, type Part } from './draw'

/* Points: 10 for a day someone keeps within their day budget, and 1 more for every 10% they're under, up to 10. Each person has their own.
   A spin of the prize machine costs 10 and always gives an outfit you don't have. */
export const SPIN = 10
export const dayPoints = (spent: number, budget: number) => spent > budget + .005 ? 0 : 10 + Math.min(10, Math.max(0, Math.floor((1 - spent / budget) * 10 + 1e-6)))
export const pointsIn = (p: Purse) => Math.max(0, Object.values(p.got).reduce((n, x) => n + x, 0) - p.prizes.reduce((n, x) => n + x.cost, 0))

const Y = '#f4c767', O = '#e79a4f', R = '#d9776a', P = '#f0a3b5', U = '#5b8fc4', V = '#a38fd2', K = '#343a56', W = '#fff8ec', G = '#86b58f', D = '#4f8064', T = '#d9a469', N = '#42618c', S = '#9aa6bd', F = '#8dbd7c', M = '#a8714a'
const SH = 'rgba(90, 40, 50, .22)', LT = 'rgba(255, 255, 255, .68)', C = 'c', gold = '#ffcf57', plum = '#5f4a54', sky = '#74b6e5'

/* Drawn on the buddy's 60 x 66 stage, except faces, which are centred on the eyes ('eyes') or the nose ('nose').
   rare: 1 common, 2 rare, 3 super rare. Each colour is its own prize, saved as "<key>-<colour number>", so keys and colour order never change. */
export type Slot = 'top' | 'face' | 'neck' | 'hand'
type Wear = { name: string; slot: Slot; rare: 1 | 2 | 3; cols: string[]; art: Part[]; back?: Part[]; at?: 'eyes' | 'nose'; box?: string }
const w = (slot: Slot, rare: 1 | 2 | 3, name: string, cols: string[], art: Part[], more: Partial<Wear> = {}): Wear => ({ name, slot, rare, cols, art, ...more })
const one = [Y], side = { box: '25 -6 34 28' }, tall = { box: '22 -21 60 88' }, eyes = { at: 'eyes' as const }
/* A little five-petal flower */
const bloom = (x: number, y: number, r: number, col: string, mid = gold): Part[] => [['u', [0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * Math.PI * .4; return E(Math.round((x + r * .62 * Math.cos(a)) * 10) / 10, Math.round((y + r * .62 * Math.sin(a)) * 10) / 10, r * .48) }).join(''), col], ['f', E(x, y, r * .34), mid]]
export const WEARS: Record<string, Wear> = {
  party: w('top', 1, 'Party hat', [V, R, U], [['b', 'M19.5 12L30-11L40.5 12Q30 16.5 19.5 12Z', C], ['l', 'M25.6 .5Q30 2.7 34.6 .5M22.8 7Q30 10.2 37.3 7', gold, 2.4], ['b', E(30, -11.5, 3.8), gold], ['h', 'M25.3 1.5L27.7-4', 1.8]]),
  beanie: w('top', 1, 'Beanie', [R, U, G], [['b', 'M14 10Q14-5.5 30-5.5T46 10Z', C], ['l', 'M23.5 6Q23 0 26-3.5M36.5 6Q37 0 34-3.5M30 6V-4', SH, 1.6], ['b', B(12, 6, 36, 8.5, 4.2), W], ['l', 'M18 8.5v3.5M24 8.5v3.5M30 8.5v3.5M36 8.5v3.5M42 8.5v3.5', '#d8c4a6', 1.5], ['b', E(30, -7.5, 5.2), W], ['h', 'M18 3Q19.2-1 22.3-2.8', 2]]),
  beret: w('top', 1, 'Beret', [K, R, D], [['o', 'M30-3.5L32.5-7.5', C, 1.5], ['b', 'M11 8Q10-4.5 29-4.5T49 5Q50.5 11.5 30 11.5T11 8Z', C], ['l', 'M15 9Q30 12 46 7.5', SH, 1.9], ['h', 'M16 3Q18.5-.5 23.5-1.5', 2]]),
  tophat: w('top', 1, 'Top hat', [K, V], [['b', 'M19.5 9V-10.5Q19.5-13 22-13H38Q40.5-13 40.5-10.5V9Z', C], ['f', 'M20.3 1.3H39.7V6.5H20.3Z', gold], ['b', B(11, 6.5, 38, 5.7, 2.8), C], ['h', 'M23.5-1.5V-9', 1.9]]),
  cap: w('top', 1, 'Cap', [U, R, G], [['b', 'M14.5 11.5Q14.5-4.5 30-4.5T45.5 11.5Z', C], ['l', 'M30-4V11M22.5 11Q21.5 2 26.5-3.5M37.5 11Q38.5 2 33.5-3.5', SH, 1.5], ['b', 'M38.5 6.5Q54 4 59 11.5Q51 16.5 36 12.5Q36 8 38.5 6.5Z', W], ['b', E(30, -4.8, 2.2), W], ['h', 'M18 5Q19 1 21.5-1', 2]]),
  bucket: w('top', 1, 'Bucket hat', ['#efd9ad', P, U], [['b', 'M18.5 7L20.5-5.5Q21-8 23.5-8H36.5Q39-8 39.5-5.5L41.5 7Z', C], ['b', 'M18 4.5Q30 1 42 4.5L50 13Q50.5 15 48 14.5Q30 8 12 14.5Q9.5 15 10 13Z', C], ['l', 'M19.2 1.5Q30-1.5 40.8 1.5', LT, 2.2], ['h', 'M24-2.5V-4.8', 1.9]]),
  straw: w('top', 1, 'Straw hat', [R, U], [['b', 'M19 9Q19-8 30-8T41 9Z', '#f3d595'], ['f', 'M19.7 1Q30 5.5 40.3 1L41 7Q30 11 19 7Z', C], ['b', 'M7 8.5Q7 5 19.5 5.8Q30 10.5 40.5 5.8Q53 5 53 8.5Q53 14 30 14T7 8.5Z', '#f3d595'], ['l', 'M12.5 9.5Q30 14 47.5 9.5', '#d6a557', 1.5], ['h', 'M23.5-1.5Q24-4.5 26.5-5.5', 1.8]]),
  flower: w('top', 1, 'Flower', [P, W, V], bloom(43, 9.5, 10, C), side),
  bow: w('top', 1, 'Bow', [R, P, U], [['b', 'M42 9.5L31.5 2.5Q28 9.5 32.5 18ZM42 9.5L53 0Q58 7 52 16Z', C], ['l', 'M33.5 8.5L37.5 9.2M51 6L47 8.2', SH, 1.7], ['b', E(42, 9.3, 3.7), W], ['h', 'M33 5.5L35.5 7', 1.6]], side),
  frog: w('top', 2, 'Frog hat', [F], [['b', E(20.5, -4, 6.5), F], ['b', E(39.5, -4, 6.5), F], ['b', 'M13 13Q12-3 30-3T47 13Q30 17.5 13 13Z', F], ['b', E(20.5, -5, 3.7), W], ['b', E(39.5, -5, 3.7), W], ['f', E(20.9, -4.7, 1.7) + E(39.1, -4.7, 1.7), INK], ['l', 'M24 5.5q6 4 12 0', INK, 1.6], ['f', E(18.5, 5.5, 2.5, 1.6) + E(41.5, 5.5, 2.5, 1.6), P]]),
  grad: w('top', 2, 'Graduation cap', [K], [['b', 'M18 4V11Q30 18 42 11V4Z', '#454e70'], ['b', 'M6 3L30-7.5L54 3L30 13.5Z', C], ['l', 'M30 3L47 6.5V14.5', gold, 2.2], ['b', E(47, 16.5, 2.8), gold], ['h', 'M15.5 2.5L28-3', 1.7]]),
  chef: w('top', 2, 'Chef hat', [W], [['b', 'M19 6Q7.5 3.5 10.5-5Q14-12.5 22-9.5Q30-18 38-9.5Q46-12.5 49.5-5Q52.5 3.5 41 6Z', C], ['s', 'M18 4.5Q30 1.5 42 4.5L41 6H19Z'], ['b', B(17, 3.5, 26, 9.8, 2.7), C], ['l', 'M24-1V-5.5M30-.5V-6.5M36-1V-5.5', '#d8c4a6', 1.7]]),
  phones: w('top', 2, 'Headphones', [U, P], [['o', 'M9 24Q7.5 1.5 30 1.5T51 24', '#59638a', 2.6], ['b', B(3.5, 17, 9.5, 16.5, 4.7), C], ['b', B(47, 17, 9.5, 16.5, 4.7), C], ['h', 'M6.8 27V22M50.3 27V22', 1.8]], { box: '-1 -6 62 44' }),
  cowboy: w('top', 2, 'Cowboy hat', [M, P], [['b', 'M18 9Q17.5-9 24.5-9Q28-9 30-6Q32-9 35.5-9Q42.5-9 42 9Z', C], ['f', 'M18.5 2.5Q30 6.5 41.5 2.5L42 7.5Q30 11.5 18 7.5Z', W], ['b', 'M3.5 2.5Q7.5-.5 12 3.5Q19 8.5 30 8.5T48 3.5Q52.5-.5 56.5 2.5Q55 14.5 30 14.5T3.5 2.5Z', C], ['h', 'M8.5 6.5Q12 10 18 11.5M22.5-.5Q22.5-4 24.5-5.5', 1.8]]),
  wizard: w('top', 2, 'Wizard hat', [V, N], [['b', 'M17.5 10.5L31.5-14.5Q36-20.5 41-15Q37.5-14.5 37-10L42.5 10.5Z', C], ['b', 'M8.5 10.5Q8.5 6.5 19 6.8Q30 10.5 41 6.8Q51.5 6.5 51.5 10.5Q51.5 15.5 30 15.5T8.5 10.5Z', C], ['f', Star(29.5, -.5, 5.6), gold], ['f', E(34, -9, 1.2) + E(36.5, 4.5, 1.2), gold], ['h', 'M13 11.5Q17 13 22 13.3', 1.7]]),
  santa: w('top', 2, 'Santa hat', [R], [['b', 'M14 10Q15.5-7.5 33-7.5Q47-6.5 50 6.5Q43.5 1.5 38 3Q41.5 6 44 10Z', C], ['l', 'M33.5-2.5Q37-1 38 3', SH, 1.7], ['b', B(11.5, 6.5, 37, 8.5, 4.2), W], ['b', E(50.5, 7.5, 4.9), W], ['h', 'M19 2.5Q20.5-1.5 24.5-3.5', 2]]),
  pirate: w('top', 2, 'Pirate hat', [K], [['b', 'M6 10Q8-11.5 30-11.5T54 10Q42 3.5 30 3.5T6 10Z', C], ['l', 'M10.5 5Q19 0 30 0T49.5 5', gold, 1.9], ['l', 'M25-1.5L35-6.5M25-6.5L35-1.5', W, 1.9], ['b', E(30, -5.5, 4), W], ['f', E(28.5, -5.7, 1.05) + E(31.5, -5.7, 1.05), INK], ['h', 'M12.5-1.5Q15-5.5 19-7.2', 1.7]]),
  viking: w('top', 2, 'Viking helmet', [S], [['b', 'M16 6.5Q3.5 5 1.5-9.5Q2-11.5 4-10Q8.5-4 17.5-2ZM44 6.5Q56.5 5 58.5-9.5Q58-11.5 56-10Q51.5-4 42.5-2Z', W], ['b', 'M14 11.5Q14-6.5 30-6.5T46 11.5Z', C], ['b', 'M27-6.8Q30-8.5 33-6.8V9H27Z', gold], ['b', B(12, 7, 36, 6.5, 3.2), gold], ['f', E(19, 10.2, 1.3) + E(41, 10.2, 1.3) + E(30, 10.2, 1.3), '#b9803a'], ['h', 'M18.5 3Q19.5-.5 22.5-2.5', 1.9]]),
  dimsum: w('top', 2, 'Dim sum hat', [T], [['b', E(21.5, -4, 6.3, 5.8), W], ['b', E(38.5, -4, 6.3, 5.8), W], ['b', E(30, -6.5, 7.3, 6.8), W], ['l', 'M30-12.5v3.8M26.5-10.5l1.7 3M33.5-10.5l-1.7 3', '#d8b48a', 1.5], ['b', B(13.5, -2.5, 33, 15, 3.8), C], ['f', 'M14.3 3.5H45.7V7H14.3Z', '#bd7f43'], ['l', 'M21-1v4M30-1v4M39-1v4M25.5 8v3.5M34.5 8v3.5', '#b06f38', 1.5]]),
  tart: w('top', 2, 'Egg tart hat', [T], [['b', 'M13.5 1.5H46.5L42.5 10.5Q30 15.5 17.5 10.5Z', '#eda650'], ['l', 'M21 7l1.2 4M27 8.5l.4 4M33 8.5l-.4 4M39 7l-1.2 4', '#c8743a', 1.6], ['b', 'M11.5 1.5Q11-3 16.5-3.5Q19-7 24.5-6Q30-8.5 35.5-6Q41-7 43.5-3.5Q49-3 48.5 1.5Q48 6 42 5.7Q37.5 8.8 30 8.5T18 5.7Q12 6 11.5 1.5Z', '#f7bd6d'], ['f', E(30, -.3, 13, 4.5), '#ffd257'], ['f', E(26, .5, 2.2, 1) + E(34.5, 1.5, 1.8, .8), '#dd7b30'], ['h', 'M20.5-1.5Q22.5-3.3 26-3.6', 1.7]]),
  propeller: w('top', 2, 'Propeller cap', [R], [['b', 'M14.5 11Q14.5-4 30-4T45.5 11Z', gold], ['b', 'M30-4Q21.5 2 22 11.5H38Q38.5 2 30-4Z', C], ['b', B(12.5, 8, 35, 5.7, 2.8), U], ['o', 'M30-4.5V-9', '#d3dcea', 1.5], ['b', E(21.5, -10, 8.5, 3), sky], ['b', E(38.5, -10, 8.5, 3), G], ['b', E(30, -10, 2.3), gold]]),
  garland: w('top', 2, 'Flower crown', [P], [['o', 'M12.5 10Q30-.5 47.5 10', '#4f9464', 2], ...bloom(14.5, 9, 5.4, C), ...bloom(45.5, 9, 5.4, C), ...bloom(22, 4.5, 5.4, W), ...bloom(38, 4.5, 5.4, W), ...bloom(30, 2.5, 6.4, V)]),
  cloud: w('top', 2, 'Rain cloud', ['#cfd8e8'], [['l', 'M21 2.5l-1.7 4.5M30 3.5l-1.7 4.5M39 2.5l-1.7 4.5', sky, 2.5], ['u', E(20.5, -7.5, 7) + E(31, -11, 9) + E(40.5, -7, 7) + B(14.5, -9, 32.5, 8.7, 4.3), C], ['f', E(27.5, -6.5, 1.3) + E(34.5, -6.5, 1.3), INK], ['l', 'M29.3-3.7Q31-2.3 32.7-3.7', INK, 1.3], ['f', E(24, -4.2, 2, 1.2) + E(38, -4.2, 2, 1.2), P], ['h', 'M24-13.5Q26-16.5 29.5-17.2', 1.9]]),
  halo: w('top', 3, 'Halo', one, [['l', E(30, -7, 15, 4.8), 'rgba(255, 232, 150, .55)', 8], ['o', E(30, -7, 15, 4.8), gold, 2.6], ['h', 'M18.5-9Q22-11 27-11.5', 1.5]]),
  crown: w('top', 3, 'Golden crown', one, [['b', 'M15 12L12.5-5Q12.5-7 14.5-5.8L22 1L28.3-10.5Q30-13 31.7-10.5L38 1L45.5-5.8Q47.5-7 47.5-5L45 12Q30 16.5 15 12Z', gold], ['l', 'M16.8 8.5Q30 12.3 43.2 8.5', '#e08f35', 1.8], ['b', E(30, 3.3, 3), R], ['b', E(21.3, 4.3, 2.2), sky], ['b', E(38.7, 4.3, 2.2), sky], ['b', E(30, -12.5, 2.5), gold], ['b', E(13.5, -6.5, 2.2), gold], ['b', E(46.5, -6.5, 2.2), gold], ['h', 'M17 2.5L16.3-1.5', 1.8]]),
  tiara: w('top', 3, 'Tiara', [P, U], [['b', 'M12.5 12.5Q12-2.5 21.5 1.5Q26-2.5 30-10.5Q34-2.5 38.5 1.5Q48-2.5 47.5 12.5Q30 4 12.5 12.5Z', '#e9eff9'], ['b', 'M30-5.5L34-.5L30 4.5L26-.5Z', C], ['b', E(20.5, 5.5, 2.5), C], ['b', E(39.5, 5.5, 2.5), C], ['b', E(30, -11, 2.1), C], ['h', 'M15.5 6.5Q15.8 3.3 18 2.9', 1.5]]),
  horn: w('top', 3, 'Unicorn horn', ['#f7d9e6'], [['b', 'M24 9L30-17.5Q31.2-20 32.5-17.5L38 9Z', C], ['l', 'M26.3 2.5L35.7-.5M27.8-3.5L34-5.8M29.2-10L32.7-11.3', '#e08db8', 1.9], ...bloom(23, 9, 5, V), ...bloom(38.5, 9, 5, V), ...bloom(30.8, 10.5, 5.4, P)]),
  ufo: w('top', 3, 'Little UFO', [S], [['f', 'M22.5-2L15.5 12H44.5L37.5-2Z', 'rgba(255, 236, 150, .72)'], ['b', 'M20.5-7Q20.5-19 30-19T39.5-7Z', '#d3f0fb'], ['b', E(30, -9.5, 4.6, 5), '#a6dd8a'], ['f', E(28.3, -10.5, 1.2, 1.6) + E(31.7, -10.5, 1.2, 1.6), INK], ['b', E(30, -5.5, 18, 5.6), C], ['f', E(17.5, -5.5, 1.9) + E(30, -2.8, 1.9) + E(42.5, -5.5, 1.9), gold], ['h', 'M23.5-13Q24.5-15.7 27-16.5', 1.6]]),

  specs: w('face', 1, 'Round glasses', [K, R], [['f', E(-8, 0, 7) + E(8, 0, 7), 'rgba(255, 255, 255, .25)'], ['l', E(-8, 0, 7) + E(8, 0, 7) + 'M-1.2-1Q0-2.3 1.2-1', C, 2.4], ['h', 'M-12.2-2Q-11.3-4-9.5-4.5M3.8-2Q4.7-4 6.5-4.5', 1.5]], eyes),
  monocle: w('face', 1, 'Monocle', one, [['l', 'M14 5Q19 11.5 15 18', gold, 1.7], ['f', E(8, 0, 7.3), 'rgba(222, 244, 253, .4)'], ['o', E(8, 0, 7.3), gold, 1.7], ['h', 'M4-2Q5-4.2 7-4.7', 1.5]], eyes),
  tache: w('face', 1, 'Moustache', [K, M], [['b', 'M0 7.5Q-4.5 3.5-9 6Q-13 8.5-18 5.5Q-16.5 13.5-9 13.3Q-3 13 0 10.2Q3 13 9 13.3Q16.5 13.5 18 5.5Q13 8.5 9 6Q4.5 3.5 0 7.5Z', C], ['h', 'M-8.5 8.3Q-6.5 6.8-4.2 7.5', 1.5]], { at: 'nose', box: '-21 -9 42 36' }),
  threed: w('face', 1, '3D glasses', [W], [['b', B(-18, -6.7, 36, 13.4, 3.5), C], ['f', B(-15.3, -4.2, 13.3, 8.4, 1.7), R], ['f', B(2, -4.2, 13.3, 8.4, 1.7), U], ['h', 'M-12.5 1.5L-9.5-1.8M5 1.5L8-1.8', 1.7]], eyes),
  shades: w('face', 2, 'Sunglasses', [K, P, U], [['b', 'M-18-5.5Q-18-7.2-16.3-7.2H16.3Q18-7.2 18-5.5V-2.5Q18 7 9.3 7T.9-1.2H-.9Q-1 7-9.3 7T-18-2.5Z', C], ['l', 'M-13.5-3.5L-9 2.5M4.5-3.5L9 2.5', LT, 2.2]], eyes),
  hearts: w('face', 2, 'Heart glasses', [R, P], [['b', Heart(-8.4, .5, 8.4), C], ['b', Heart(8.4, .5, 8.4), C], ['l', 'M-1.7-1.5H1.7', INK, 2], ['h', 'M-12.7-2.5Q-12-4-10.5-4.2M4-2.5Q4.7-4 6.2-4.2', 1.7]], eyes),
  stars: w('face', 2, 'Star glasses', one, [['b', Star(-8.5, 0, 11, .56), gold], ['b', Star(8.5, 0, 11, .56), gold], ['f', E(-8.5, .5, 4.3) + E(8.5, .5, 4.3), K], ['h', 'M-10.5-1L-9.5-2M6.5-1L7.5-2', 1.5]], eyes),
  snorkel: w('face', 2, 'Snorkel', [U, O], [['o', 'M17.5 4Q26 4 24.5-20', C, 2.2], ['f', B(-17, -7.7, 34, 16, 7), 'rgba(205, 238, 250, .5)'], ['o', B(-17, -7.7, 34, 16, 7), C, 2.3], ['h', 'M-12.5-1Q-12-3.7-9-4.2', 1.8]], { at: 'eyes', box: '-24 -25 54 40' }),

  bowtie: w('neck', 1, 'Bow tie', [R, U, K], [['b', 'M30 45.5L19 38.5Q16 45.5 19 52.5ZM30 45.5L41 38.5Q44 45.5 41 52.5Z', C], ['l', 'M20.5 45.5H25M39.5 45.5H35', SH, 1.7], ['b', E(30, 45.5, 3.5), W], ['h', 'M20.7 42L22.8 43.3', 1.5]]),
  tie: w('neck', 1, 'Tie', [U, R], [['b', 'M25.5 41.5H34.5L32 47L35.5 58L30 63L24.5 58L28 47Z', C], ['l', 'M27 53L32.7 50M25.7 58.5L34.5 53.7', LT, 2]]),
  stripes: w('neck', 1, 'Striped scarf', [R, D, V], [['b', 'M35.5 45L43.5 43.5L46 58L37.5 60Z', C], ['b', 'M15.4 40Q30 43.5 44.5 40C52.5 49 12.8 51.5 14.2 43Z', C], ['l', 'M19.5 42.7l-.9 4.2M26 44v4.5M33.5 44l.4 4.5M40 42.7l1.2 3.8M37.5 50.5l6.3-1.2M38 55.5l6.7-1.3', W, 2]]),
  bandana: w('neck', 1, 'Bandana', [R, U, G], [['b', 'M14 40.5Q30 46.5 46 40.5Q48 44 44 46.5L32.3 57.5Q30 59.5 27.7 57.5L16 46.5Q12 44 14 40.5Z', C], ['f', E(22, 46.3, 1.3) + E(30, 47.5, 1.3) + E(38, 46.3, 1.3) + E(26.5, 51.3, 1.3) + E(33.5, 51.3, 1.3), W]]),
  lei: w('neck', 1, 'Flower garland', [P, V], [...bloom(15.5, 42.5, 5, C), ...bloom(44.5, 42.5, 5, C), ...bloom(20.5, 46.5, 5, W), ...bloom(39.5, 46.5, 5, W), ...bloom(26.5, 49, 5, C), ...bloom(33.5, 49, 5, C)]),
  bell: w('neck', 1, 'Bell collar', [R, U], [['o', 'M15 41.5Q30 49.5 45 41.5', C, 2.7], ['b', E(30, 50, 5.2), gold], ['l', 'M25.3 50.5H34.7', '#d98a30', 1.6], ['f', E(30, 53, 1.3), INK], ['h', 'M27.3 47.8Q28.3 46.7 29.5 46.7', 1.4]]),
  pearls: w('neck', 2, 'Pearls', ['#efe6f5'], [[15.5, 42], [19.5, 45], [24, 47.2], [28.8, 48.3], [33.5, 48], [38, 46.3], [42, 43.5], [45, 40.8]].flatMap(([x, y]): Part[] => [['b', E(x, y, 2.7), C], ['f', E(x - .8, y - .8, .9), '#ffffff']])),
  medal: w('neck', 2, 'Medal', [U, R], [['b', 'M18.5 41L26.5 41.5L33.5 51H27Z', C], ['b', 'M41.5 41L33.5 41.5L26.5 51H33Z', C], ['b', E(30, 55, 7.3), gold], ['l', E(30, 55, 5.2), '#e08f35', 1.2], ['f', Star(30, 55, 4.2), W]]),
  camera: w('neck', 2, 'Camera', [K], [['l', 'M16.5 41.5Q21 45 21.5 49.5M43.5 41.5Q39 45 38.5 49.5', M, 2.3], ['b', B(26, 45.5, 8, 5, 1.7), '#8a7682'], ['b', B(17.5, 48, 25, 15, 4), '#fff2cf'], ['f', 'M18.3 52H41.7V59.3H18.3Z', C], ['b', E(30, 55.7, 5.6), W], ['b', E(30, 55.7, 3.5), sky], ['f', E(28.7, 54.4, 1.2), '#ffffff'], ['f', B(37, 49.6, 3.5, 1.9, .6), gold]]),
  cape: w('neck', 3, 'Hero cape', [R, V], [['o', 'M15 41.5Q30 48.5 45 41.5', C, 2.5], ['b', E(30, 47, 4.5), gold], ['f', Star(30, 47, 3), W]], { back: [['b', 'M17 40Q-3 52 0 64.5Q30 71 60 64.5Q63 52 43 40Z', C], ['l', 'M9.5 63.5Q10.5 54 17 46.5M50.5 63.5Q49.5 54 43 46.5', SH, 2.2]], box: '-3 34 66 36' }),

  balloon: w('hand', 1, 'Balloon', [R, U, Y], [['l', 'M50 55Q55.5 38 53 16', '#8a6f72', 1.6], ['b', 'M50.3 18.5L53 14.5L55.7 18.5Z', C], ['b', 'M53 15.5Q42.5 10.5 42.5 1T53-10T63.5 1T53 15.5Z', C], ['h', 'M46.5-.5Q47.3-4.8 51-6.3', 2.4]], tall),
  boba: w('hand', 1, 'Milk tea', ['#e6bf92'], [['o', 'M53.5 45L56 35', R, 1.7], ['b', 'M45 46H61L59.3 61.5Q59 63.5 57 63.5H49Q47 63.5 46.7 61.5Z', C], ['f', 'M46 46.7H60L59.6 50Q56 52 52.5 50.3T46.3 50.3Z', W], ['f', E(50, 60, 1.6) + E(53.5, 60.5, 1.6) + E(56.8, 59.8, 1.6) + E(51.5, 56.8, 1.6) + E(55.2, 56.7, 1.6), '#54343c'], ['b', B(43.5, 43, 19, 4.7, 2.2), W]]),
  icecream: w('hand', 1, 'Ice cream', [P, '#a9d8c2'], [['b', 'M45.5 47.5L52 63.5Q53 65.5 54 63.5L60.5 47.5Z', '#eebf86'], ['l', 'M49 50L55 58M57 50L51 58', '#c98545', 1.3], ['b', E(53, 45, 8, 6.7), C], ['b', E(53, 36.5, 6.5, 6), W], ['b', E(53, 29.5, 2.5), R], ['h', 'M48 43.5Q48.7 41.7 50.3 41.2', 1.6]]),
  lantern: w('hand', 1, 'Lantern', [O], [['o', 'M46.5 58L55.5 33.5', M, 1.5], ['l', 'M55.5 34V39M55.5 56V59.5', gold, 2], ['b', E(55.5, 47.5, 8.5, 7.7), '#ff9d4d'], ['l', 'M55.5 40.5V54.5M51 42Q48.5 47.5 51 53M60 42Q62.5 47.5 60 53', '#dd6d33', 1.3], ['b', B(51, 38, 9, 3.7, 1.4), M], ['b', B(51, 53.5, 9, 3.7, 1.4), M]]),
  lolly: w('hand', 1, 'Lollipop', [R, V], [['o', 'M49 61L54 43', W, 1.4], ['b', E(55, 35, 9), C], ['l', 'M55 35q2.7-3 4.3.2t-4.3 5-7-4.7 7-7.5', W, 2.2]]),
  suitcase: w('hand', 1, 'Suitcase', [M, U, P], [['o', 'M49 47V43.5H57V47', '#d9a469', 1.5], ['b', B(42, 46.5, 22, 18, 4.5), C], ['l', 'M48 47.5V63.5M58 47.5V63.5', gold, 2.3], ['f', Heart(53, 55.5, 3), W]], { box: '38 39 30 28' }),
  book: w('hand', 1, 'Book', [U, R, G], [['b', B(44, 44.5, 17.5, 20, 3), C], ['b', 'M47 59.7H61.5V64.5H47Q44 64.5 44 62T47 59.7Z', W], ['b', B(48, 48.5, 10, 6, 1.7), W], ['h', 'M46.3 57V49.5', 1.3]], { box: '39 41 28 27' }),
  umbrella: w('hand', 2, 'Umbrella', [U, R, Y], [['o', 'M53 3V58.5Q53 63 49 62', M, 1.5], ['b', 'M32.5 4.5Q33.5-16.5 53-16.5T73.5 4.5Q70 1 66.5 4.5Q63 1 59.7 4.5Q56.3 1 53 4.5Q49.7 1 46.3 4.5Q43 1 39.5 4.5Q36 1 32.5 4.5Z', C], ['l', 'M46.3 3Q46.5-9 53-15.5M59.7 3Q59.5-9 53-15.5', SH, 1.7], ['b', E(53, -17.5, 2), gold], ['h', 'M37.5-1.5Q39-7.5 43.5-10.8', 2.2]], tall),
  bouquet: w('hand', 2, 'Bouquet', [R, V], [['b', 'M53 65L43.5 47H62.5Z', '#fff2cf'], ['l', 'M53 62.5L49.5 51M53 62.5L56.5 51', '#d9b98c', 1.3], ...bloom(46.5, 43.5, 6.6, P), ...bloom(59.5, 43.5, 6.6, Y, '#fff8ec'), ...bloom(53, 37.5, 7, C), ...bloom(53, 47, 6, W)]),
  guitar: w('hand', 2, 'Little guitar', [T, R], [['o', 'M51 49L61.5 34', M, 2.4], ['b', 'M59 34L62.5 28.5L67 31.5L63.5 37Z', plum], ['u', E(45.5, 56.5, 8) + E(51.3, 49.5, 6.2), C], ['b', E(48, 53.5, 2.9), plum], ['l', 'M43.5 59.5L46 61.5', INK, 1.7], ['h', 'M40.3 55.5Q40.8 52.8 43 51.5', 1.7]], { box: '34 25 36 42' }),
  kite: w('hand', 2, 'Kite', [R, U], [['l', 'M49 56Q58.5 40 54.5 21', '#8a6f72', 1.5], ['b', 'M54.5-14.5L66 1L54.5 21.5L43 1Z', C], ['l', 'M54.5-13V20M44.5 1H64.5', W, 1.9], ['b', 'M55.5 28L51 25V31ZM55.5 28L60 25V31Z', gold], ['h', 'M50-4.5L52.3-7.7', 1.7]], tall),
  sparkler: w('hand', 3, 'Sparkler', one, [['o', 'M48 61L53 40', '#d3dcea', 1.3], ['l', 'M53 16v-5.5M37.5 30h-5M68.5 30h5M42 19l-4-4M64 19l4-4M42.5 40.5l-3 3M63.5 40.5l3 3', gold, 2.7], ['b', Star(53, 30, 11.5, .52), '#ffe9a8'], ['f', Star(53, 30, 5.5, .52), '#ffffff']], { box: '28 6 50 58' }),
  wand: w('hand', 3, 'Magic wand', one, [['o', 'M47 63L53.5 44', '#c5afe9', 2], ['b', Star(56, 33, 12, .54), gold], ['l', 'M43 26l-2.5-2.5M68.5 44l2.5 2.5M69 22.5l2.5-2.5', P, 2.3], ['h', 'M51.5 31.5L54 31', 1.7]], { box: '36 16 40 50' }),
  trophy: w('hand', 3, 'Trophy', one, [['o', 'M46 43H42.5Q42 52 48.5 52.5M60 43H63.5Q64 52 57.5 52.5', gold, 1.5], ['b', 'M51 54H55V60.5H51Z', O], ['b', 'M45 40H61V47.5Q61 56.5 53 56.5T45 47.5Z', gold], ['b', B(46, 59.5, 14, 5.3, 1.7), M], ['f', Star(53, 47.5, 4.9), W], ['h', 'M47.7 47V43.3', 1.5]], { box: '38 36 30 32' }),
}
export const SLOTS_W: [Slot, string][] = [['top', 'Hats'], ['face', 'Faces'], ['neck', 'Necks'], ['hand', 'Hands']]
export const RARE = ['', 'Common', 'Rare', 'Super rare'], RARE_COL = ['', '#6495c8', '#a38fd2', '#f4c767']
export const wearOf = (k: string) => { const [key, n] = k.split('-'), x = WEARS[key]; return x && x.cols[+n] ? x : null }
const colOf = (k: string) => { const [key, n] = k.split('-'); return WEARS[key].cols[+n] }
export const ALL = Object.entries(WEARS).flatMap(([k, x]) => x.cols.map((_, n) => `${k}-${n}`))

/* What a buddy is wearing in one place. ex, ey: how far apart and how high that animal's eyes are. */
export const WearG = ({ k, ex, ey, back }: { k: string; ex: number; ey: number; back?: boolean }) => { const x = wearOf(k); if (!x || (back && !x.back)) return null
  const g = <Parts p={back ? x.back! : x.art} tint={colOf(k)} edge={1.45} />
  return x.at === 'eyes' ? <g transform={`translate(30 ${ey}) scale(${ex / 8} 1)`}>{g}</g> : x.at === 'nose' ? <g transform="translate(30 24.5)">{g}</g> : g }
export const WearArt = ({ k, size = 60 }: { k: string; size?: number }) => { const x = wearOf(k)!; return <svg viewBox={x.box || (x.slot === 'top' ? '1 -23 58 44' : x.slot === 'face' ? '-22 -18 44 36' : x.slot === 'neck' ? '11 36 38 30' : '37 26 32 42')} width={size} height={size} aria-hidden="true">{x.back && <Parts p={x.back} tint={colOf(k)} edge={1.45} />}<Parts p={x.art} tint={colOf(k)} edge={1.45} /></svg> }

/* What comes out: about 2 in 3 are common and 1 in 14 super rare, never one you have. After 7 common ones in a row the next is better. */
export function drawPrize(p: Purse, rnd: () => number = Math.random): string | null {
  const has = new Set(p.prizes.map(x => x.what)), left = ALL.filter(k => !has.has(k)); if (!left.length) return null
  const last = p.prizes.slice(-7), dry = last.length === 7 && last.every(x => wearOf(x.what)?.rare === 1), n = rnd()
  const have = [1, 2, 3].filter(r => left.some(k => wearOf(k)!.rare === r)); let want = dry ? (n < .8 ? 2 : 3) : n < .65 ? 1 : n < .93 ? 2 : 3
  if (!have.includes(want)) want = (dry && have.find(r => r > 1)) || have[0] // that kind is all found: fall back to what's left
  const kinds = [...new Set(left.filter(k => wearOf(k)!.rare === want).map(k => k.split('-')[0]))], kind = kinds[Math.floor(rnd() * kinds.length)], cols = left.filter(k => k.split('-')[0] === kind)
  return cols[Math.floor(rnd() * cols.length)]
}
export const Coin = ({ size = 22 }: { size?: number }) => <svg className="coin" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><Parts edge={1.5} p={[['b', E(12, 12, 10.8), '#ffbe50'], ['f', E(12, 12, 8.3), '#ffda78'], ['l', E(12, 12, 8.3), '#e79a3a', 1], ['f', Star(12, 12.4, 6.2), '#fff6d6'], ['h', 'M5.8 9.5Q6.8 6.7 9.3 5.6', 1.4]]} /></svg>

/* Points and outfits read back from storage or a backup. */
export function cleanPurse(o: any, today: string, ok: (v: unknown) => boolean): Purse {
  const day = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v), p: Purse = { since: day(o?.since) ? o.since : today, got: {}, prizes: [], wear: [] }
  for (const [k, v] of Object.entries(o?.got || {})) if (day(k) && Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 20) p.got[k] = v as number
  for (const x of Array.isArray(o?.prizes) ? o.prizes : []) if (x && ok(x.id) && typeof x.what === 'string' && wearOf(x.what) && day(x.date) && !p.prizes.some(y => y.what === x.what)) p.prizes.push({ id: x.id, what: x.what, date: x.date, cost: Number.isInteger(x.cost) && x.cost >= 0 && x.cost <= 1000 ? x.cost : SPIN })
  for (const k of Array.isArray(o?.wear) ? o.wear : []) if (p.prizes.some(x => x.what === k) && !p.wear.some(y => wearOf(y)!.slot === wearOf(k)!.slot)) p.wear.push(k)
  return p
}
