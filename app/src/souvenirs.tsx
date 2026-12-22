/* A little keepsake for every finished plan, matched to its name. Drawn on a 48 x 48 stage, standing on y = 45. */
const c = (x: number, y: number, r: number, r2 = r) => `M${x - r} ${y}a${r} ${r2} 0 1 0 ${2 * r} 0a${r} ${r2} 0 1 0 ${-2 * r} 0z`
const r = (x: number, y: number, w: number, h: number, q = 2) => `M${x + q} ${y}h${w - 2 * q}q${q} 0 ${q} ${q}v${h - 2 * q}q0 ${q} ${-q} ${q}h${-(w - 2 * q)}q${-q} 0 ${-q} ${-q}v${-(h - 2 * q)}q0 ${-q} ${q} ${-q}z`
const K = '#3a3f5c', W = '#fff8ec', Y = '#f4c767', O = '#e79a4f', B = '#9a6646', T = '#d9a469', P = '#eaa3b5', U = '#6495c8', V = '#a38fd2', G = '#86b58f', D = '#4f8064', R = '#d9776a', S = '#d3dcea', N = '#42618c'
/* [path, fill] or [path, stroke, width] */
type Mark = [string, string, number?]
export const KEEPS = {
  tart: ['Egg tart', [[r(9, 30, 30, 15, 4), T], ['M15 31v13M21 31v14M27 31v14M33 31v13', '#b97f45', 1.6], [c(24, 29, 18, 7), '#e3b071'], [c(24, 28, 14, 4.8), Y], [c(19, 27.5, 2.4, 1), O], [c(28, 29.5, 1.8, .8), O]]],
  bun: ['Pineapple bun', [['M5 38q0-23 19-23t19 23q0 7-7 7H12q-7 0-7-7z', T], [r(10, 33, 28, 5, 1.5), '#fff3c0'], ['M6 32Q8 14 24 14t18 18q-4-3-9 0-4 3-9 0-5-3-9 0-4 3-9 0z', Y], ['M13 21l13 9M21 16l14 11M35 20l-13 10M27 15L12 26', O, 1.4]]],
  dimsum: ['Dim sum basket', [['M17 12q-3-3 0-6M24 11q-3-3 0-6M31 12q-3-3 0-6', S, 1.8], [c(16, 25, 7), W], [c(32, 25, 7), W], [c(24, 22, 7.5), W], ['M24 15v5M21 16l2 4M27 16l-2 4M14 19l1.5 4M34 19l-1.5 4', '#d8c9ae', 1.2], [r(5, 27, 38, 18, 4), T], ['M5 36h38', '#b97f45', 2], ['M12 28v7M20 28v7M28 28v7M36 28v7M16 37v7M24 37v7M32 37v7', '#c78f55', 1.2]]],
  noodles: ['Bowl of noodles', [['M27 24L42 5M31 25L46 9', B, 2], [c(24, 26, 19, 6), W], ['M9 26q5-4 9 0t9 0 9 0', Y, 2.6], [c(32, 24, 5, 3.6), '#fff'], [c(32, 24, 2.4, 1.8), O], ['M12 23l5-2', D, 2.4], ['M5 27h38q-1 18-17 18h-4Q6 45 5 27z', U], ['M9 33q15 5 30 0', W, 1.8]]],
  skewer: ['Fish balls', [['M33 45L17 3', B, 2.2], [c(20, 11, 7), Y], [c(24.5, 22.5, 7), T], [c(29, 34, 7), Y], ['M16 9q2-3 5-2M21 20q2-3 5-2M25 32q2-3 5-2', W, 1.6]]],
  coffee: ['Coffee', [['M18 13q-3-4 0-8M26 13q-3-4 0-8', S, 2], ['M36 24q8 0 7 6t-9 6', W, 3.4], ['M7 20h30v12q0 10-10 10H17Q7 42 7 32z', W], [c(22, 21, 15, 4), '#f1e3cd'], [c(22, 21.5, 12, 2.8), B], [c(22, 43, 19, 2.4), S]]],
  tea: ['Milk tea', [['M26 12L31 1', R, 3], ['M11 14h26l-3 28q-.5 3-3.5 3h-13q-3 0-3.5-3z', '#e6bf92'], ['M12 20h24l-1 5H12.500z', '#f3dcbb'], [c(19, 40, 2.3), K], [c(25, 41, 2.3), K], [c(30, 38, 2.3), K], [c(22, 35, 2.3), K], [c(28, 33, 2.3), K], [r(9, 10, 30, 5, 2), W]]],
  puff: ['Cream puff', [[r(8, 34, 32, 11, 3), T], [r(10, 28, 28, 8, 3), W], ['M8 29q0-13 16-13t16 13z', '#e3b071'], [c(24, 13, 5.5), R], ['M24 8q2-4 5-4-1 4-5 4z', D], ['M14 24q2-4 6-5', '#f7dcae', 1.8]]],
  perfume: ['Perfume', [[r(10, 20, 28, 25, 6), '#d5c8ee'], ['M10 31h28v8q0 6-6 6H16q-6 0-6-6z', V], [r(20, 13, 8, 8, 1), S], [r(17, 5, 14, 9, 3), Y], [r(17, 28, 14, 9, 2), W], ['M20 32.500h8', V, 1.6], ['M14 25v5', '#fff', 1.8]]],
  candle: ['Spa candle', [['M24 5q7 8 0 14-7-6 0-14z', O], ['M24 10q3 5 0 8-3-3 0-8z', Y], ['M24 18v5', K, 1.6], [r(12, 22, 24, 23, 4), W], [r(12, 29, 24, 9, 0), G], ['M24 36q-4-2-3-6 4 1 3 6zM24 36q4-2 3-6-4 1-3 6z', W]]],
  whale: ['Little whale', [['M17 12q-1-6-6-6M17 12q0-6 5-7', '#8cc4ee', 2], ['M3 32q0-15 18-15 13 0 17 9 1-5-2-9 5 0 6 4 3-3 5-2 0 7-7 12-3 14-19 14Q3 45 3 32z', U], ['M4 36q10 6 24 1-4 8-11 8Q6 45 4 36z', W], [c(11, 29, 1.8), K], ['M21 33q4 5 8 2', N, 1.8]]],
  painting: ['Tiny painting', [['M15 45l5-9M33 45l-5-9', B, 2.6], [r(4, 6, 40, 32, 2), T], [r(8, 10, 32, 24, 1), '#cfe4f5'], [c(31, 17, 3.6), O], ['M8 34v-7q8-9 15-2t17-3v11q0 1-1 1z', G], ['M8 34v-3q9-4 17 0t15 0v3z', U]]],
  ferry: ['Star ferry', [[r(27, 6, 6, 10, 1), W], [r(12, 15, 26, 7, 2), W], [r(7, 22, 35, 9, 2), W], ['M11 26.500h28M16 18.500h18', D, 3], ['M2 31h44l-6 12H9z', D], ['M4 35h40', W, 1.6], [r(2, 42.5, 44, 2.5, 1), '#8cc4ee']]],
  tram: ['Ding Ding tram', [[r(11, 3, 26, 38, 4), D], [r(14, 8, 20, 9, 2), '#dcecf8'], [r(14, 23, 20, 9, 2), '#dcecf8'], ['M24 8v9M24 23v9', D, 1.8], [r(11, 18.5, 26, 3, 0), Y], [c(17, 37, 1.8), Y], [c(31, 37, 1.8), Y], [c(17, 42, 3), K], [c(31, 42, 3), K]]],
  train: ['Bullet train', [['M8 41V21Q8 5 24 5t16 16v20z', W], ['M12 24q0-14 12-14t12 14v3q-12 4-24 0z', N], ['M16 17q2-4 6-5', '#8cc4ee', 1.8], ['M8 33q16 6 32 0v5H8z', U], [c(14, 31, 2), Y], [c(34, 31, 2), Y], [r(6, 41, 36, 4, 1), K]]],
  plane: ['Toy plane', [['M24 3q4 0 4 9v7l17 10v5l-17-5v8l5 4v4l-9-3-9 3v-4l5-4v-8L3 34v-5l17-10v-7q0-9 4-9z', U], ['M24 7q2 0 2 5h-4q0-5 2-5z', '#dcecf8'], ['M10 28l8-4M38 28l-8-4', W, 1.8]]],
  peak: ['Little peak', [['M2 45L19 11l8 14 5-8 14 28z', '#7f93b8'], ['M19 11l6 11-3-1-3 4-3-4-3 1zM32 17l5 9-3-1-2 3-3-4z', W], ['M19 11V3', B, 1.8], ['M19 3l8 3-8 3z', R], ['M2 45q22-7 44 0z', G]]],
  plant: ['Garden bonsai', [['M23 33q-1-6 3-10t2-9', B, 3.6], [c(17, 20, 10, 6), D], [c(32, 14, 10, 6), G], [c(24, 8, 8, 5), D], ['M9 33h30l-4 12H13z', U], [r(7, 31, 34, 4, 1.5), N]]],
  shell: ['Seashell', [['M20 45h8l1-5H19z', '#d58aa0'], ['M24 42L4 25Q5 8 24 7t20 18z', P], ['M24 41L9 20M24 41L16 11M24 41V8M24 41l8-30M24 41l15-21', W, 1.6]]],
  bag: ['Shopping bag', [['M17 17v-5q0-7 7-7t7 7v5', B, 2.2], [r(8, 16, 32, 29, 3), 'tint'], ['M24 23l2.4 5 5.6.7-4.1 3.8 1.1 5.5-5-2.7-5 2.7 1.1-5.5-4.1-3.8 5.6-.7z', W]]],
  tee: ['Vintage tee', [['M16 6L2 15l6 9 5-3v24h22V21l5 3 6-9-14-9q-8 6-16 0z', 'tint'], ['M16 27q4-4 8 0t8 0', W, 2.6], ['M16 6q8 6 16 0', K, 1.6]]],
  key: ['Old key', [[c(15, 14, 9), Y, 5], ['M21 20l20 20M34 33l5-5M39 38l4-4', Y, 5]]],
  camera: ['Camera', [[r(16, 8, 16, 10, 2), K], [r(3, 14, 42, 29, 5), K], [r(3, 22, 42, 12, 0), T], [c(24, 28, 11), S], [c(24, 28, 8), N], [c(21, 25, 2.4), '#cfe4f5'], [r(35, 17, 6, 3, 1), Y]]],
  globe: ['Snow globe', [[c(24, 20, 18), '#d6e8f7'], ['M21 36l2-12-2-10h6l-2 10 2 12zM24 14V6', N, 1.6], ['M21 36l2-12-2-10h6l-2 10 2 12z', N], ['M8 29q16-6 32 0-5 9-16 9T8 29z', W], [c(13, 15, 1.3), W], [c(34, 12, 1.3), W], [c(33, 22, 1.3), W], [c(15, 23, 1.3), W], [r(9, 35, 30, 10, 3), B], ['M15 40h18', Y, 1.8]]],
  book: ['Good book', [[r(8, 5, 32, 40, 3), 'tint'], ['M11 38h29v5q0 2-2 2H12q-4 0-4-3.500T11 38z', W], [r(14, 12, 20, 10, 2), W], ['M18 17h12', K, 1.8], ['M31 38v9l-3-2-3 2v-9z', R]]],
  pencil: ['Sharp pencil', [['M5 45l3-13L31 9l10 10-23 23z', Y], ['M13 37L36 14', O, 2], ['M5 45l3-13 10 10z', W], ['M5 45l1.5-6 4.5 4.500z', K], ['M31 9l4-4q3-2 7 1t2 8l-3 5z', P]]],
  popcorn: ['Popcorn', [[c(15, 14, 6), W], [c(24, 10, 7), Y], [c(33, 14, 6), W], [c(20, 16, 6), Y], [c(29, 17, 6), W], ['M8 18h32l-4 27H12z', R], ['M16 18h5l1 27h-4zM27 18h5l-2 27h-4z', W]]],
  postcard: ['Postcard', [[r(3, 12, 42, 30, 3), W], [r(33, 16, 8, 10, 1), 'tint'], ['M24 17v20', S, 1.6], ['M28 31h13M28 36h9', S, 1.8], ['M7 37l6-10 5 6 3-4v8z', G], [c(10, 20, 2.6), O]]],
  lantern: ['Paper lantern', [['M24 1v6M24 40v5M21 40v4M27 40v4', B, 1.8], [c(24, 23, 18, 15), O], ['M24 8v30M14 11q-6 12 0 24M34 11q6 12 0 24', '#cf7f36', 1.6], [r(16, 5, 16, 5, 1.5), B], [r(16, 36, 16, 5, 1.5), B]]],
  star: ['Star charm', [[c(24, 7, 4.5), S, 2.2], ['M24 12l5 10.5 11.5 1.5-8.5 8 2.2 11.500L24 38l-10.2 5.500L16 32l-8.5-8L19 22.500z', Y], ['M19 28q5 5 10 0', K, 1.6], [c(20, 25, 1.2), K], [c(28, 25, 1.2), K]]],
  gift: ['Little gift', [[r(7, 22, 34, 23, 2), 'tint'], [r(4, 15, 40, 9, 2), 'tint'], [r(21, 15, 6, 30, 0), W], ['M24 15q-12-1-9-7t9 7q0-13 6-10t-6 10z', W, 2.4]]],
} satisfies Record<string, [string, Mark[]]> as Record<string, [string, Mark[]]>

const MATCH: [RegExp, string][] = [
  [/egg tart|\btarts?\b|bakehouse/, 'tart'], [/\bbuns?\b|bakery|\bbread\b|toast/, 'bun'], [/dim ?sum|dumpling|yum cha/, 'dimsum'], [/snack|fish ?ball|street food|skewer|\bbbq\b/, 'skewer'],
  [/puff|\bcakes?\b|dessert|pastr|ice ?cream|gelato/, 'puff'], [/milk tea|boba|bubble tea|\btea\b/, 'tea'], [/coffee|caf[eé]\b|espresso/, 'coffee'], [/noodle|cheung fun|ramen|dai pai dong|hot ?pot|\brice\b|\blunch\b|\bdinner\b|restaurant|breakfast|\beat\b/, 'noodles'],
  [/perfume|scent|fragrance|harmay|cosmetic|makeup/, 'perfume'], [/\bspa\b|massage|sauna|onsen/, 'candle'], [/sea ?world|aquarium|whale|ocean/, 'whale'], [/prison|\bjail\b|escape room/, 'key'], [/museum|gallery|\bart\b|exhibit/, 'painting'],
  [/souvenir|\bgifts?\b/, 'gift'], [/vintage|thrift|st[uü]ssy|cloth|sneaker|uniqlo/, 'tee'], [/\bpeak\b|hik(e|ing)|mountain|\btrail\b|climb/, 'peak'], [/ferry|harbou?r|cruise|\bboat\b|\bpier\b|promenade|waterfront/, 'ferry'], [/\btrams?\b/, 'tram'], [/\btrains?\b|\bmtr\b|metro|\brail/, 'train'], [/flight|airport|\bplane\b|\bfly\b/, 'plane'],
  [/tower|skyline|observation|window of the world|ruins/, 'globe'], [/garden|\bpark\b|botanic|forest/, 'plant'], [/island|beach|\bswim|\bsea\b/, 'shell'], [/\bmall\b|market|\bshop|\bstores?\b|k11|mixc|taikoo|\bparc\b|plaza|outlet/, 'bag'], [/photo|camera|studio/, 'camera'], [/movie|cinema|\bfilm\b|concert|disney|theme park/, 'popcorn'],
  [/exam|\bclass\b|homework|essay|assignment|\bstudy|quiz|\btest\b|\blab\b|lecture|\bproject\b/, 'pencil'], [/library|\bread\b|reading|\bbooks?\b/, 'book'],
]
const ANY = ['postcard', 'lantern', 'star', 'postcard'], TINTS = ['#6495c8', '#a38fd2', '#d9776a', '#86b58f', '#e3a860', '#5f9ea6']
const hash = (id: string) => [...id].reduce((h, x) => (h * 31 + x.charCodeAt(0)) >>> 0, 7)
export const keepFor = (i: { id: string; text: string }) => { const t = i.text.toLowerCase(); return MATCH.find(([re]) => re.test(t))?.[1] || ANY[hash(i.id) % ANY.length] }
export const tintOf = (id: string) => TINTS[hash(id) % TINTS.length]
export const keepName = (k: string) => KEEPS[k][0]
export const Keep = ({ k, id, size = 48 }: { k: string; id: string; size?: number }) => (
  <svg className="keep" viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
    {KEEPS[k][1].map(([d, col, w], n) => { const x = col === 'tint' ? tintOf(id) : col; return <path key={n} d={d} fill={w ? 'none' : x} stroke={w ? x : 'none'} strokeWidth={w} /> })}
  </svg>)
