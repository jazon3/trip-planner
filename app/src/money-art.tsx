/** Small travel-journal illustrations. All outlines and highlights scale with the
 * drawing, with no external fonts, styles, masks or shared SVG definition IDs. */
const ink = '#533337', gold = '#ffbd45', paper = '#fff0cb', milk = '#fffcec'
const coral = '#f37968', aqua = '#80d4c3', blue = '#86c3ed', lilac = '#b6a2ed'
const line = {fill: 'none', stroke: ink, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round'} as const
type Size = {size?: number}

function Spark({x,y,r,fill='#ffe289'}:{x:number; y:number; r:number; fill?:string}) {
  return <path transform={`translate(${x} ${y}) scale(${r/8})`} d="M0-10Q1-2 8 0Q1 2 0 10Q-1 2-8 0Q-1-2 0-10Z" fill={fill} stroke="#985832" strokeWidth="1.6"/>
}
function Token({x,y,tilt,scale=1}:{x:number; y:number; tilt:number; scale?:number}){
  return <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${scale})`} {...line} strokeWidth="2.5">
    <ellipse rx="14" ry="16" cx="2.8" cy=".7" fill="#dc7932"/>
    <ellipse rx="14" ry="16" fill="#ffcf4e"/>
    <ellipse rx="10.2" ry="12.1" fill="#ffad32" stroke="#d6712c" strokeWidth="1.6"/>
    <path d="M0-9L2.3-3.4L7.9-2.5L4 1.9L5 8L0 5L-5 8L-4 1.9L-8-2.5L-2.4-3.4Z" fill="#fff292" stroke="none"/>
    <path d="M-11-5Q-9-12-3-13M3 13L6 12" stroke={milk} strokeWidth="2.4"/>
  </g>
}

/** Width to height ratio 8:7. */
export function PocketArt({size=112}:Size) {
  return <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width={size} height={size*7/8} viewBox="0 0 160 140" {...line}>
    <ellipse cx="80" cy="127" rx="65" ry="7" fill="#704037" opacity=".16" stroke="none"/>
    <Spark x={10} y={23} r={6}/><Spark x={141} y={21} r={6} fill={milk}/>
    <Spark x={43} y={10} r={5} fill={milk}/>
    <path d="M96 34Q103 22 110 21M91 28L94 22M29 15L31 20M22 22L26 24" stroke="#bc6837" strokeWidth="2.4"/>
    <Token x={64} y={18} tilt={23} scale={.87}/><Token x={126} y={43} tilt={-28} scale={1.05}/>
    {/* A ticket and the back half of the open kiss lock. */}
    <g transform="rotate(-7 78 90)">
      <path d="M30 79Q36 39 75 39Q115 39 127 79Z" fill="#8f4935" strokeWidth="4"/>
      <path d="M36 69Q45 41 74 42Q107 42 121 70" stroke="#ffcc64" strokeWidth="4"/>
      <path d="M86 42L90 35" strokeWidth="7"/><path d="M86 42L90 35" strokeWidth="3" stroke={gold}/>
      <circle cx="93" cy="32" r="7" fill={gold}/><circle cx="91" cy="30" r="2.4" fill={milk} stroke="none"/>
      <g transform="translate(44 49) rotate(-19)" strokeWidth="2.4">
        <path d="M-19-26H19V-13C13-13 13-5 19-5V27H-19V-5C-13-5-13-13-19-13Z" fill={blue}/>
        <path d="M-16-23H16V-16H-16Z" stroke="none" fill="#dbf5ff"/>
        <path d="M-9-9H9" strokeDasharray="3 4" strokeWidth="1.7"/>
        <path d="M-7 6H9M-9 13H11" stroke="#45779b"/>
      </g>
      {/* Apricot leather, gusset, stitched ear panels and lower piping. */}
      <path d="M27 84L31 56Q31 47 38 49L58 58Q79 52 98 58L119 47Q127 43 128 51L131 77Q148 97 136 115Q122 134 75 130Q27 129 19 114Q12 100 27 84Z" fill="#bd613a" strokeWidth="3.7"/>
      <path d="M27 80Q25 67 29 50Q31 43 37 46Q48 50 56 58Q78 52 98 58Q108 49 118 46Q124 44 125 51Q129 66 126 80C149 112 122 127 75 127C32 127 4 114 27 80Z" fill="#ec9651" strokeWidth="3.6"/>
      <path d="M29 80L31 51Q32 46 37 49L54 60L97 59L119 49Q124 48 124 73Q114 70 105 70Q100 88 89 89Q71 81 59 93Q44 103 23 98Q23 90 29 80" fill="#ffb867" stroke="none"/>
      {[-1,1].map(d=><g key={d} transform={`translate(77 0) scale(${d} 1)`}>
        <path d="M23 63Q33 55 40 54Q44 59 43 71Z" fill="#ff9484" stroke="#994730" strokeWidth="2"/>
        <path d="M48 85Q61 106 41 115Q28 121 0 121" stroke="#ffddb0" strokeDasharray="3 4" strokeWidth="1.8"/>
        <path d="M48 83Q50 89 52 91" stroke="#ac582f" strokeWidth="2.4"/>
      </g>)}
      <path d="M32 78C43 51 108 49 122 78" stroke="#653834" strokeWidth="10"/>
      <path d="M32 78C43 51 108 49 122 78" stroke={gold} strokeWidth="5.4"/>
      <path d="M39 69Q48 61 63 60M108 64L113 67" stroke="#fff4af" strokeWidth="2.5"/>
      <path d="M76 58L71 47" strokeWidth="8"/><path d="M76 58L71 47" stroke={gold} strokeWidth="3"/>
      <circle cx="70" cy="45" r="8.6" fill={gold}/>
      <path d="M65.5 43Q67 40 70 40" stroke={milk} strokeWidth="3"/>
      <path d="M69 66L70 71M77 65V73M85 66L84 71" stroke="#cf713d" strokeWidth="3"/>
      <path d="M45 107C44 100 55 101 61 95Q77 72 93 95C100 101 109 98 109 107Q109 117 78 117T45 107Z" fill="#fff2cd" stroke="none"/>
      {[-1,1].map(d=><g key={d} transform={`translate(77 0) scale(${d} 1)`}>
        <ellipse cx="21" cy="87" ry="6" rx="4.8" fill={ink} stroke="none"/>
        <circle cx={21-d*1.2} cy="85" r="1.75" stroke="none" fill="white"/>
        <ellipse cx="31" cy="97" rx="8" ry="4.6" fill="#f27c64" stroke="none"/>
        <path d="M29 96L28 98M34 96L33 98" stroke="#ffc1a0" strokeWidth="1.6"/>
        <path d="M38 95L44 94M38 99L44 101" strokeWidth="1.75"/>
        <path d="M0 96C0 103 10 103 11 96" strokeWidth="2.8"/>
      </g>)}
      <path d="M73 93Q77 91 81 93Q77 99 73 93" fill={ink} strokeWidth="2"/>
      <path d="M34 53L33 63M42 54L45 56" stroke="#fff6bf" strokeWidth="2.6"/>
      <circle cx="32" cy="78" r="4" fill="#f9b249" strokeWidth="2"/>
      <circle cx="122" cy="78" r="4" fill="#f9b249" strokeWidth="2"/>
      {/* Small enamel heart charm. */}
      <path d="M31 80Q18 87 18 98" strokeWidth="5"/>
      <path d="M31 80Q18 87 18 98" stroke={gold} strokeWidth="2.2" strokeDasharray="2 3"/>
      <path d="M16 116C-1 101 12 92 19 99C29 92 38 107 16 116Z" fill={coral} strokeWidth="2.7"/>
      <path d="M11 103L13 101" stroke={paper} strokeWidth="2.8"/>
    </g>
    <Spark x={148} y={75} r={8}/>
    <Spark x={141} y={115} r={5} fill={milk}/>
    <circle cx="149" cy="92" r="2.5" stroke="none" fill="#f58950"/>
  </svg>
}

export function ReceiptArt({size=80}:Size) {
  return <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width={size} height={size} viewBox="0 0 100 100" {...line} strokeWidth="2.65">
    <ellipse cx="49" cy="89" rx="39" ry="4.8" fill="#704037" opacity=".15" stroke="none"/>
    <g transform="rotate(-10 43 53)">
      <path d="M23 13H66Q76 13 76 23V31H22Z" fill="#e9af75"/>
      <path d="M67 13Q59 13 59 24V87L53 82L47 87L41 82L35 87L29 82L23 87L17 82L11 87V24Q11 13 23 13Z" fill="#ffe3ad"/>
      <path d="M62 14Q55 18 55 26V81L53 79L47 84L41 79L35 84L29 79L23 84L17 79L12.5 83V24Q12.5 14 23 14Z" fill={milk} stroke="none"/>
      <path d="M19 22H50M19 71H50" stroke="#cc9c77" strokeWidth="2" strokeDasharray="2 4"/>
      <path d="M19 49H33M19 55H37M45 49H50M45 55H50" stroke="#7597b9" strokeWidth="2.3"/>
      <path d="M19 64H28M38 64H50" strokeWidth="3.4"/>
      <path d="M24 32V35M45 32V35" strokeWidth="4.3"/>
      <path d="M30 36Q34 43 39 36" strokeWidth="2.2"/>
      <path d="M18 39H22M47 39H51" stroke="#ffab98" strokeWidth="3.3"/>
    </g>
    <g transform="translate(74 55) rotate(31)" strokeWidth="2.4">
      <path d="M-9-26Q-9-33-2-33H2Q9-33 9-26V19L0 36L-9 19Z" fill="#ffce58"/>
      <path d="M5-13H8V19H5Z" fill="#e58138" stroke="none"/>
      <path d="M-9-26Q-9-33-2-33H2Q9-33 9-26V-21H-9Z" fill={coral}/>
      <rect x="-10" y="-22" width="20" height="8" rx="2.4" fill={blue}/>
      <path d="M-4-9V12M-4-27V-28" stroke={milk} strokeWidth="2.6"/>
      <path d="M-9 19L-5 16L0 19L5 16L9 19L0 36Z" fill={paper}/>
      <path d="M-3 30H3L0 36Z" fill={ink}/>
    </g>
    <Spark x={7} y={10} r={5}/><Spark x={82} y={11} r={5}/>
    <Spark x={88} y={79} r={6} fill={milk}/>
  </svg>
}

/** Match descriptive labels rather than database IDs so custom categories can
 * get icons too. The final luggage tag works for all other labels. */
export const categoryExamples:string[] = [
  'Food', 'Transport', 'Shopping', 'Activities', 'Hotels', 'Flights',
  'Coffee', 'Gifts', 'Health', 'Photos', 'Mobile data', 'Settled up', 'Other'
]
function SymbolArt({label}:{label:string}) {
  if (/settled|settlement|repay|reimburs|paid back|還款|还款/.test(label)) return <>
    <circle cx="19" cy="21" r="16" fill={gold}/>
    <circle cx="19" cy="21" r="11.8" fill="#ffe47e" stroke="#dc8438" strokeWidth="2"/>
    <path d="M19 12L21 18L28 19L23 23L24 29L19 26L14 29L15 23L10 19L17 18Z" fill="#ed9837" stroke="none"/>
    <circle cx="32" cy="32" r="13" fill={aqua}/>
    <path d="M26 32L31 37L39 27" stroke={ink} strokeWidth="3.6"/>
  </>
  if (/coffee|tea\b|cafe|café|boba|drinks?|beverages?|茶|咖啡|飲料|饮料/.test(label)) return <>
    <path d="M33 16C49 14 48 34 32 32" strokeWidth="7"/>
    <path d="M33 16C49 14 48 34 32 32" stroke={paper} strokeWidth="2.2"/>
    <path d="M6 13H35V24Q35 38 21 38T6 24Z" fill="#ef927c"/>
    <ellipse cx="20.5" cy="13" rx="14.5" ry="4.2" fill="#9d5a39"/>
    <path d="M20 31C7 24 15 18 20 22C26 18 33 24 20 31" fill={milk} stroke="none"/>
    <path d="M4 38H41Q39 43 32 43H13Q6 43 4 38Z" fill={paper}/>
  </>
  if (/food|dining|meals?|restaurants?|lunch|breakfast|dinner|snacks?|eating|grocer|brunch|餐|食|飯|饭/.test(label)) return <>
    <path d="M24 21L38 4M30 22L45 10" strokeWidth="3.6"/>
    <path d="M7 24Q3 14 11 13Q13 6 20 10Q26 6 30 15Q37 13 38 24Z" fill={milk}/>
    <path d="M18 19Q24 8 30 19" stroke="#ffc455" strokeWidth="4.8"/>
    <rect x="16" y="36" width="16" height="7" rx="2" fill={paper}/>
    <path d="M4 22H44Q41 39 24 39T4 22Z" fill={coral}/>
    <path d="M11 26H37M18 34Q24 30 30 34" stroke={paper} strokeWidth="2.5"/>
  </>
  if (/flight|airline|plane\b|aviation|airfare|機票|航班|机票/.test(label)) return <g transform="rotate(44 24 24)">
    <path d="M20 15Q20 3 24 2Q29 3 28 15L44 25V31L28 25L27 36L33 40V44L24 42L15 44V40L21 36L20 25L4 31V25Z" fill={milk}/>
    <path d="M18 19L8 26M30 19L40 26" stroke={blue} strokeWidth="3.5"/>
    <path d="M23 12H25" stroke="#518ac5" strokeWidth="4"/>
    <path d="M21 39H27" stroke={coral}/>
  </g>
  if (/transport|transit|taxi|train|rail|bus\b|travel|ferry|metro|mtr\b|uber|rental|parking|gas\b|fuel|交通|地鐵|地铁|運輸|运输|車|车/.test(label)) return <>
    <path d="M16 7L19 3H29L32 7M16 36L10 44M32 36L38 44" strokeWidth="3.3"/>
    <rect x="7" y="7" width="34" height="31" rx="7" fill={blue}/>
    <rect x="12" y="12" width="24" height="13" rx="3" fill="#fff8da" strokeWidth="2.4"/>
    <path d="M24 13V24M20 32H28" strokeWidth="2.6"/>
    <circle cx="14" cy="31.5" r="2.6" fill="#ffe47c" strokeWidth="1.6"/>
    <circle cx="34" cy="31.5" r="2.6" fill="#ffe47c" strokeWidth="1.6"/>
  </>
  if (/gift|souvenir|present|禮|礼|手信/.test(label)) return <>
    <path d="M24 15C2 15 14-5 24 15C33-5 46 15 24 15Z" fill={coral}/>
    <rect x="7" y="18" width="34" height="25" rx="4" fill={gold}/>
    <rect x="4" y="14" width="40" height="10" rx="3" fill="#ffde76"/>
    <path d="M19.5 14H28.5V43H19.5Z" fill={coral} strokeWidth="2.2"/>
  </>
  if (/shop|clothes|clothing|beauty|merch|mall|fashion|購|购|買|买/.test(label)) return <>
    <path d="M15 18Q14 4 24 4Q34 4 33 18" strokeWidth="3.8"/>
    <path d="M10 14H38L43 39Q43 43 39 43H9Q5 43 5 39Z" fill="#ffbe59"/>
    <path d="M11 18L9 30" stroke="#ffecaf" strokeWidth="2.5"/>
    <path d="M16 14V20M32 14V20" strokeWidth="3.6"/>
    <path d="M24 37C5 27 20 20 24 26C29 20 42 27 24 37Z" fill={coral} strokeWidth="2"/>
  </>
  if (/hotel|stay|accommodat|lodg|hostel|housing|airbnb|room|rent\b|sleep|住宿|酒店|旅館|旅馆/.test(label)) return <>
    <rect x="7" y="7" width="34" height="24" rx="6" fill="#d59761"/>
    <rect x="12" y="13" width="24" height="13" rx="5" fill={milk} strokeWidth="2.3"/>
    <path d="M7 21H41L45 34V39H3V34Z" fill={aqua}/>
    <path d="M10 39V43M38 39V43" strokeWidth="4"/>
    <path d="M4 34H44" strokeWidth="2.6"/>
    <path d="M11 25H37" strokeWidth="2.6" stroke="#dbfff4"/>
  </>
  if (/activit|admission|entertain|tour|ticket|show|fun|museum|experien|attraction|sight|遊|游|票|活動|活动/.test(label)) return <g transform="rotate(-21 24 24)">
    <path d="M4 11H44V19C37 19 37 29 44 29V37H4V29C11 29 11 19 4 19Z" fill={lilac}/>
    <path d="M32 12V36" strokeDasharray="3 5" strokeWidth="2.2"/>
    <path d="M20 15L23 21L29 22L24.5 26L26 32L20 29L14 32L15 26L11 22L17 21Z" fill="#ffdb68" strokeWidth="1.9"/>
  </g>
  if (/health|medic|pharmac|doctor|insurance|醫|医|藥|药/.test(label)) return <>
    <rect x="16" y="5" width="16" height="13" rx="4" fill={paper}/>
    <rect x="4" y="12" width="40" height="29" rx="6" fill={milk}/>
    <path d="M24 19V34M16.5 26.5H31.5" stroke={coral} strokeWidth="6"/>
  </>
  if (/phot|film|camera|相機|相机|攝影|摄影/.test(label)) return <>
    <path d="M8 12H14L17 7H31L34 12H40Q45 12 45 18V35Q45 40 39 40H9Q3 40 3 35V18Q3 12 8 12Z" fill={gold}/>
    <path d="M4 20H44V33H4Z" fill={paper} strokeWidth="1.8"/>
    <circle cx="24" cy="26" r="10" fill={blue}/>
    <circle cx="22" cy="23" r="3" fill={milk} stroke="none"/>
    <path d="M36 16H39" strokeWidth="2.5"/>
  </>
  if (/mobile|sim\b|data\b|internet|wi-?fi|phone|電信|电信|上網|上网/.test(label)) return <>
    <rect x="10" y="3" width="28" height="42" rx="6" fill={lilac}/>
    <rect x="14" y="8" width="20" height="26" rx="2" fill={milk} strokeWidth="1.9"/>
    <path d="M18 18Q24 12 30 18M21 22Q24 19 27 22M24 26V26.3M22 39H26" strokeWidth="2.8"/>
  </>
  return <g transform="rotate(28 24 24)">
    <path d="M10 19L19 9H29L38 19V40Q38 44 34 44H14Q10 44 10 40Z" fill={aqua}/>
    <circle cx="24" cy="16" r="3.7" fill={paper} strokeWidth="2"/>
    <path d="M24 15V3M16 36H28M16 30H32" strokeWidth="3.1"/>
  </g>
}
export function CategoryArt({name,size=30}:Size & {name:string}){
  return <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 48 48" width={size} height={size} {...line}>
    <SymbolArt label={name.toLowerCase()}/>
  </svg>
}
