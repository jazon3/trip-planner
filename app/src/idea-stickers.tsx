import { matchKeep } from './souvenirs'

/** The same drawing follows an idea from the notebook to the day picker.
 * These are decorative, separate from the souvenirs earned for finishing a plan. */
export const STICKERS = ['food', 'cafe', 'nature', 'ride', 'shopping', 'sights', 'task', 'wish'] as const
type Sticker = typeof STICKERS[number]

// Match whole English words so "train" doesn't catch "training". More specific
// hints win when a plan has several, e.g. "Coffee at the flower market".
const hints: [Sticker, RegExp][] = [
  ['task', /\b(?:pack|packing|renew|reserve|book(?= (?:the|a|an|tickets?|flights?|hotel|train|table|dinner|lunch)\b)|confirm|check[ -]?in|check[ -]?out|email|call|laundry|passport|homework|exam|study|meeting|appointments?|chores?|checklist|to[ -]?do)\b|預[訂約]|预[订约]|收拾|行李|[護护]照|功[課课]|作[業业]|洗衣|打[電电][話话]/],
  ['cafe', /\b(?:boba|tea|coffee|latte|cappuccino|matcha|espresso|bakery|bakeries|pastries|cakes?|tarts?|waffles?|croissants?|donuts?|cookies?|desserts?|ice cream|gelato)\b|\bcaf[eé]s?(?![a-z])|咖啡|[奶抹泡]茶|甜[品點点]|蛋[糕撻挞]|雪糕/],
  ['food', /\b(?:breakfast|brunch|lunch|dinner|supper|picnic|eat|food|dining|meals?|restaurants?|snacks?|bento|rice|noodles?|ramen|pasta|pizza|sushi|dim ?sum|yum cha|dumplings?|buns?|wontons?|hot ?pot|bbq|barbecue|seafood|burgers?)\b|[早午晚]餐|吃|[飯饭]|[點点]心|[飲饮]茶|美食|小食|[麵面][館馆]|火[鍋锅]|壽司|寿司|[燒烧]味/],
  ['ride', /\b(?:tram|ferry|ferries|boat|cruise|cable car|gondola|train|rail|railway|mtr|metro|subway|bus|taxi|flight|airport|bike|cycle|cycling|ride)\b|[纜缆火電电列巴單单][車车]|[飛飞][機机]|[機机][場场]|巴士|[地港高][鐵铁]|船|渡[輪轮]/],
  ['shopping', /\b(?:shops?|shopping|markets?|malls?|boutiques?|outlets?|souvenirs?|gifts?|buy|thrift|vintage|bookstore|bookshop)\b|[購购]物|[買买]|逛街|[市商][場场]|夜市|手信/],
  ['sights', /\b(?:museum|gallery|temple|shrine|castle|palace|cathedral|monastery|buddha|theatre|theater|concert|show|movies?|cinema|tower|skyline|ruins|zoo|aquarium|disneyland|ocean park|theme park|sightseeing|exhibit(?:ion)?)s?\b|博物|美[術术]|城堡|寺|[廟庙]|[樂乐][園园]|海洋公[園园]|展[覽览]|演唱[會会]|[電电]影/],
  ['nature', /\b(?:hike|hiking|trail|mountains?|peak|hill|walk|parks?|gardens?|forest|camping|beach|sea|seaside|coast|island|river|lake|waterfall|harbou?r|promenade|sunset|sunrise|flowers?|swim(?:ming)?)\b|山|步道|散步|徒步|公[園园]|花[園园]|海|[島岛]|湖|日[出落]|游泳/],
]
// Names the hints miss, like a shop or a dish, may still have a souvenir. That says what kind of place it is.
const KEPT: Record<string, Sticker> = {
  tart: 'cafe', bun: 'cafe', puff: 'cafe', tea: 'cafe', coffee: 'cafe', dimsum: 'food', noodles: 'food', skewer: 'food', popcorn: 'sights', painting: 'sights', globe: 'sights', key: 'sights', camera: 'sights', whale: 'sights',
  perfume: 'shopping', candle: 'shopping', bag: 'shopping', tee: 'shopping', gift: 'shopping', ferry: 'ride', tram: 'ride', train: 'ride', plane: 'ride', peak: 'nature', plant: 'nature', shell: 'nature', pencil: 'task', book: 'task',
}
export function stickerFor(text: string): Sticker {
  const title = text.toLowerCase()
  return hints.find(([, pattern]) => pattern.test(title))?.[0] ?? KEPT[matchKeep(title) || ''] ?? 'wish'
}

const ink = '#55373a', cream = '#fff5d8', white = '#fffdf4', gold = '#ffca49', coral = '#ff7867'
const mint = '#74d4bc', sky = '#90d5f4', pink = '#ff94aa', leaf = '#a6d86f'

function Face({ x, y, scale = 1, wink = false }: { x: number; y: number; scale?: number; wink?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke="none" fill={ink}>
    <path d="M-11 4h2M9 4h2" stroke="#fc8e85" strokeWidth="3.6"/>
    <ellipse cx="-7" rx="2" ry="2.7"/><circle cx="-7.5" cy="-1" r=".68" fill="white"/>
    {wink ? <path d="M9-2 5 0l4 1.5" fill="none" stroke={ink} strokeWidth="2.2"/> :
      <><ellipse cx="7" rx="2" ry="2.7"/><circle cx="6.5" cy="-1" r=".68" fill="white"/></>}
    <path d="M-2.5 2q2.5 4 5 0" stroke={ink} strokeWidth="1.9" fill="none"/>
  </g>
}

function Glint({ x, y }: { x: number; y: number }) {
  return <path transform={`translate(${x} ${y})`} d="M0-5Q1-1 4 0Q1 1 0 5Q-1 1-4 0Q-1-1 0-5Z" fill="#ffe985" stroke="#a3643e" strokeWidth="1.6"/>
}

function Bento() {
  return <>
    <rect x="4" y="27" width="56" height="30" rx="8" fill="#cc4f4b"/>
    <rect x="4" y="21" width="56" height="30" rx="8" fill={coral}/>
    <rect x="8" y="25" width="48" height="22" rx="5" fill="#94443a" strokeWidth="1.7"/>
    <path d="M39 31C31 19 38 12 44 15Q49 7 54 16Q62 15 58 24Q61 32 48 33Z" fill={leaf}/>
    <path d="M51 18l-4 9" stroke="#599551" strokeWidth="2"/>
    <circle cx="49" cy="28" r="7.3" fill="#ff5559"/>
    <path d="M48 24q-2 0-3 2" stroke="#ffc6b1" strokeWidth="2"/>
    <rect x="36" y="33" width="20" height="14" rx="4" fill={gold} strokeWidth="2"/>
    <path d="M50 34v6q-2 5-6 0v-6" fill="#ff9b38" stroke="#d57a38" strokeWidth="1.6"/>
    <path d="M40 36h2" stroke={white}/>
    <path d="M12 25 20 12Q26 3 33 12L43 30Q51 46 35 47H18Q1 47 12 25Z" fill={white}/>
    <path d="M10 38q14 9 33-2 1 10-9 10H18q-8 0-8-8" stroke="none" fill="#ffe6c9"/>
    <path d="M20 47V37q0-2 2-2h9q2 0 2 2v10Z" fill="#466574" strokeWidth="2"/>
    <path d="M24 38v4" stroke="#90a6a4" strokeWidth="2"/>
    <path d="M23 17l1-1m4 4 1-1m1-5 1 1" stroke="#b07d59" strokeWidth="1.9"/>
    <Face x={26.5} y={27}/>
    <path d="M10 53h6" stroke="#ffb28b" strokeWidth="2"/>
    <Glint x={9} y={11}/>
  </>
}

function Matcha() {
  return <g transform="rotate(6 32 32)">
    <path d="M19 19 13 6l5-2 7 14" fill={mint}/>
    <path d="M17 10l3-1" stroke={white}/>
    <path d="M14 24 18 53Q18 58 24 58H40Q46 58 46 53L50 24Z" fill="#f79298"/>
    <path d="M16 31 18 44Q25 41 32 45T46 44L48 31Z" fill={cream} stroke="none"/>
    <path d="M15.5 25 17 35Q25 39 33 35T47 36L48.5 25Z" fill={leaf} stroke="none"/>
    <path d="M19 30 21 43" stroke={white}/>
    <path d="M25 52l1-2m7 4 1-2m6-2 1-2" stroke="#fff3bd" strokeWidth="2"/>
    <Face x={32} y={36}/>
    <path d="M14 22Q11 13 22 13Q27 2 37 12Q49 10 50 22Z" fill={white}/>
    <path d="M23 15q4 0 4 3" stroke="#ffc59a" strokeWidth="2"/>
    <path d="M35 12Q35 7 42 7Q54 7 51 15L45 21Q40 24 37 18Z" fill="#f86a6f" strokeWidth="2.1"/>
    <path d="M40 11Q34 10 35 5l6 1q4-8 6 2l-4 3" fill={leaf} strokeWidth="2"/>
    <path d="M40 15h.1m5-2h.1m-1 4h.1" stroke="#fff3bd" strokeWidth="2"/>
    <rect x="11" y="21" width="42" height="6" rx="3" fill={mint}/>
    <Glint x={8} y={39}/><Glint x={56} y={32}/>
  </g>
}

function Map() {
  return <>
    <path d="M4 21 22 15 41 21 57 15 60 51 42 57 22 51 4 57Z" fill={cream}/>
    <path d="M22 16 41 22 42 56 22 50" fill="#ffdda1" stroke="none"/>
    <path d="M9 48 16 43Q21 41 26 46T36 47Q47 40 53 47" stroke="#de6753" strokeWidth="2.6" strokeDasharray="3 5"/>
    <path d="M8 39 20 14Q23 9 26 14L38 35 22 34Z" fill={mint}/>
    <path d="M17 22l4-8q2-4 4 0l4 7-6-2Z" stroke="none" fill={white}/>
    <path d="M19 38 33 10Q36 4 40 10L54 36 42 40 22 35Z" fill={leaf}/>
    <path d="M27 25l7-14q2-5 5 0l7 13-7-3-4 5-3-5Z" stroke="none" fill={white}/>
    <path d="M27 32l3-6m-5 8 .1-.1" stroke="#669851" strokeWidth="2"/>
    <path d="M42 43V55M22 38V50" stroke="#c78f5d" strokeWidth="1.5"/>
    <path d="M46 45Q35 33 35 27A11 11 0 0 1 57 27Q57 33 46 45Z" fill={coral}/>
    <circle cx="46" cy="27" r="6.7" fill={cream} strokeWidth="1.8"/>
    <Face x={46} y={26.4} scale={.49}/>
    <circle cx="11.5" cy="12" r="6.5" fill={gold} strokeWidth="2"/>
    <path d="M9 11q0-2 2-2" stroke={white} strokeWidth="1.8"/>
  </>
}

function CableCar() {
  return <>
    <path d="M5 15 59 4" strokeWidth="3"/>
    <path d="M25 10v4q0 5 7 5v5" strokeWidth="5"/>
    <rect x="14" y="7" width="22" height="5.5" rx="2.7" transform="rotate(-11 25 10)" fill={gold}/>
    <rect x="10" y="20" width="44" height="37" rx="11" fill={mint}/>
    <path d="M12 46q14 8 40 0-1 10-10 10H22Q12 55 12 46" stroke="none" fill="#42ab9e"/>
    <rect x="15" y="17" width="34" height="6" rx="3" fill={coral}/>
    <rect x="14" y="26.5" width="36" height="12.5" rx="4" fill={sky} strokeWidth="2"/>
    <path d="M23 28l-6 9h5l6-9Zm19 0-6 9h5l6-9Z" stroke="none" fill="#daf9fe"/>
    <path d="M32 27v11" strokeWidth="2.4"/>
    <path d="M19 20h8" stroke={cream} strokeWidth="1.8"/>
    <Face x={32} y={45}/>
    <Glint x={52} y={14}/>
  </>
}

function Boutique() {
  return <>
    <rect x="9" y="19" width="46" height="36" rx="3" fill={cream}/>
    <rect x="14" y="30" width="19" height="17" rx="3" fill={sky} strokeWidth="2"/>
    <path d="M22 32 16 42V45H19L27 32Z" fill="#d4f7ff" stroke="none"/>
    <rect x="38" y="30" width="12" height="25" rx="3" fill={mint} strokeWidth="2"/>
    <circle cx="41.5" cy="43" r="1.5" fill={ink} stroke="none"/>
    <rect x="5" y="53" width="54" height="5" rx="2.5" fill="#efab70" strokeWidth="2"/>
    <Face x={23.5} y={38} scale={.7}/>
    <path d="M5 19 12 9Q13 7 16 7H48Q51 7 52 9L59 19Q59 31 48 25Q42 31 37.5 25Q32 31 26.5 25Q20 31 16 25Q5 31 5 19Z" fill={pink}/>
    <path d="M16 24V19L21 8H28L26.5 19V24Q21 30 16 24ZM37.5 24V19L36 8H43L48 19V24Q43 30 37.5 24" fill={white} stroke="none"/>
    <path d="M6 19H58M16 19v5m10.5-5v5m11-5v5M48 19v5" stroke="#ae535b" strokeWidth="1.6"/>
    <path d="M32 18q-10-7-5-11 2-2 5 1 3-3 5-1 5 4-5 11Z" fill="#ff666f" strokeWidth="1.9"/>
    <path d="M10 54Q0 53 4 46Q5 37 12 41Q20 39 19 47Q25 54 13 54Z" fill={leaf} strokeWidth="2"/>
  </>
}

function Castle() {
  return <>
    <path d="M32 16V4l11 3-11 4" fill={coral} strokeWidth="2"/>
    <rect x="21" y="24" width="22" height="24" fill="#ffe8ae"/>
    <path d="M20 26 31 13Q32 11 33 13L44 26Z" fill="#af92ee"/>
    <path d="M27 22l4-5" stroke="#ffefd0" strokeWidth="2"/>
    <circle cx="32" cy="32" r="3.2" fill={gold} strokeWidth="1.8"/>
    {[-1,1].map(d => <g key={d} transform={`translate(32 0) scale(${d} 1)`}>
      <rect x="13" y="32" width="11" height="24" fill="#ffc2bc"/>
      <path d="M10 33 18 20Q19 18 20 20L27 33Z" fill={sky}/>
      <path d="M18.5 39v4" strokeWidth="3.6"/>
      <path d="M15 29l3-5" stroke={white} strokeWidth="2"/>
      <path d="M19 57H26Q31 56 28 51Q29 45 22 47Q17 48 19 57Z" fill={mint} strokeWidth="2"/>
    </g>)}
    <rect x="18" y="37" width="28" height="20" rx="2" fill={cream}/>
    <Face x={32} y={43} scale={.87}/>
    <path d="M27 57v-4a5 5 0 0 1 10 0v4Z" fill="#ca8562" strokeWidth="2"/>
    <Glint x={12} y={12}/><Glint x={52} y={9}/>
  </>
}

function Checklist() {
  return <>
    <g transform="rotate(-6 30 32)">
      <rect x="8" y="9" width="39" height="48" rx="5" fill="#e78c53"/>
      <rect x="12" y="13" width="31" height="39" rx="2" fill={white} strokeWidth="1.8"/>
      <path d="M19 15v-3q0-3 4-3a4.5 4.5 0 0 1 9 0q4 0 4 3v3Z" fill={gold} strokeWidth="2"/>
      <Face x={27} y={24} scale={.9}/>
      <path d="M17 35l3 3 5-7" stroke="#329578" strokeWidth="3"/>
      <path d="M29 35h9M29 44h9" stroke="#7998b8"/>
      <rect x="18" y="42" width="5" height="5" rx="1" stroke="#7998b8" strokeWidth="2"/>
    </g>
    <g transform="rotate(22 48 37)" strokeWidth="2.2">
      <rect x="43" y="14" width="10" height="34" rx="4" fill={pink}/>
      <path d="M43 21h10v26l-5 10-5-10Z" fill={gold}/>
      <path d="M43 47h10l-5 10Z" fill={cream} strokeWidth="1.8"/>
      <path d="M46 29v12" stroke={white} strokeWidth="1.8"/>
      <rect x="42" y="20" width="12" height="5" rx="1" fill={mint} strokeWidth="1.8"/>
    </g>
  </>
}

function Wish() {
  return <>
    <path d="M16 47Q21 15 58 7Q61 38 37 49Z" fill={coral}/>
    <path d="M21 44Q30 20 57 14Q58 39 36 47Z" fill="#ffdf77" stroke="none"/>
    <path d="M28 43Q40 24 56 22Q53 38 36 46Z" fill={mint} stroke="none"/>
    <path d="M43 19q6-4 10-5" stroke={cream} strokeWidth="2"/>
    <g transform="translate(3 -1) rotate(-12 24 39)">
      <path d="M20 21Q24 14 28 21L33 30 43 32Q50 34 45 39L37 46 38 55Q39 62 32 59L24 55 15 59Q8 62 10 54L11 45 4 39Q-1 33 6 32L15 30Z" fill={gold}/>
      <path d="M11 57Q25 48 36 40L36 46 37 55Q37 60 32 57L24 54 14 58Z" fill="#ffa634" stroke="none"/>
      <path d="M19 31l4-7M8 36l4-1" stroke="#fff6b9" strokeWidth="3"/>
      <Face x={24} y={40} wink scale={1.15}/>
    </g>
    <Glint x={9} y={16}/><Glint x={25} y={8}/><Glint x={54} y={47}/>
  </>
}

const drawings = { food: Bento, cafe: Matcha, nature: Map, ride: CableCar, shopping: Boutique, sights: Castle, task: Checklist, wish: Wish }

export function IdeaSticker({ kind, size = 44 }: { kind: Sticker; size?: number }) {
  const Drawing = drawings[kind]
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" stroke={ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <Drawing/>
  </svg>
}
