import { holidaySVG, stampSVG, type DayArt, type Holiday } from './seasonal/source/art.mjs'
import { Flower, Glint, brass, ink, paper, pen } from './stationery'

/* Each swatch controls the bench, seams, valance, drapes, and hanging trinkets. */
type Shape = 'ice'|'lantern'|'bloom'|'drop'|'wisteria'|'lotus'|'flag'|'shell'|'star'|'maple'|'fan'|'holly'|
  'heart'|'leaf'|'egg'|'bat'|'gift'|'spark'|'ribbon'|'pearl'
type Swatch = [seat:string, seam:string, ribbon:string, linen:string, ornament:Shape]
const months:Swatch[] = [
  ['#7399be','#435c93','#5571a7','#c8eafa','ice'],
  ['#d47463','#944447','#bf3e37','#ffcf87','lantern'],
  ['#d88094','#ac5164','#df7290','#ffd8da','bloom'],
  ['#69b6ac','#417875','#338887','#c0e9d8','drop'],
  ['#a694cb','#715788','#8f67ad','#e5d5ff','wisteria'],
  ['#82b492','#467667','#337d70','#d8efc5','lotus'],
  ['#68a5bf','#386486','#257d9e','#bce8ef','flag'],
  ['#ef9871','#a65047','#d05348','#ffd0a0','shell'],
  ['#7978b3','#534174','#615695','#d2d1ff','star'],
  ['#cf7452','#9c4836','#b94636','#ffc780','maple'],
  ['#b0805c','#8f4936','#cd721d','#ffdd98','fan'],
  ['#669480','#375969','#347562','#f4dca2','holly']
]
const occasions:Record<Holiday,Swatch> = {
  lunar:['#bd4c43','#8f3437','#b6222f','#ffbf58','lantern'],
  lantern:['#bc5361','#81383f','#c83448','#ffb160','lantern'],
  valentines:['#d9778b','#a12e54','#d63462','#ffced1','heart'],
  qingming:['#80a89e','#477366','#4d8767','#d4ecd3','leaf'],
  earth:['#599eb0','#32677d','#408a6e','#b5eddf','leaf'],
  easter:['#af84b3','#855181','#b464a0','#ffdde9','egg'],
  mother:['#e08a77','#a5473c','#c7425c','#ffd2cb','bloom'],
  dragon:['#519f89','#335668','#d64634','#fada80','flag'],
  father:['#7090be','#43527e','#406a98','#fad993','ribbon'],
  handover:['#c96462','#913947','#bc2f43','#ffd4ab','bloom'],
  qixi:['#8f73ad','#573e7d','#7256a7','#dfa8dc','star'],
  midautumn:['#655588','#423465','#684a8e','#ffb357','lantern'],
  national:['#ca5641','#933034','#c1382a','#ffd092','spark'],
  chungyeung:['#c7854e','#905231','#b04d2a','#ffe28b','bloom'],
  halloween:['#7961a1','#473668','#573568','#ff883c','bat'],
  solstice:['#ab647c','#794460','#a63d5b','#f2b5b7','pearl'],
  eve:['#bb5656','#823747','#29634e','#ffd8ae','holly'],
  christmas:['#347d71','#20534d','#b43134','#faab91','holly'],
  boxing:['#d2554c','#8b343b','#a33a36','#f9c472','gift'],
  newyear:['#896e99','#65496f','#585086','#ffce82','spark'],
  countdown:['#517797','#2f466d','#585992','#ffdb73','spark'],
  leap:['#74b781','#38705c','#248465','#daf18a','leaf']
}
export const fabric = (info:DayArt) => occasions[info.holidays[0]] || months[info.month-1]

function Bauble({shape,c,c2,i}:{shape:Shape;c:string;c2:string;i:number}){
  switch(shape){
    case 'ice': return <g stroke="#f9feff" strokeWidth="1.8" strokeLinecap="round">
      {[0,60,120].map(r=><path key={r} transform={'rotate('+r+')'} d="M0-9V9M-3-7L0-5L3-7M-3 7L0 5L3 7" fill="none"/>)}
    </g>
    case 'star':case 'spark': return <path d="M0-10L3-4L10-3L5 2L6 9L0 6L-6 9L-5 2L-10-3L-3-4Z" stroke="#995027" strokeWidth="1.2" fill={i%2?paper:'#ffe972'}/>
    case 'flag': return <path d="M-9-6H9L0 10Z" fill={i%2?'#ff6348':'#ffe06e'} stroke={ink}/>
    case 'drop':return <path d="M0-10Q13 6 0 9Q-13 6 0-10M-3 2L-1 5" fill="#89deff" stroke="#28608f" strokeWidth="1.4"/>
    case 'lantern':return <g {...pen} strokeWidth="1">
      <path d="M0-11V15" stroke="#a43b25" strokeWidth="2.5"/>
      <rect x="-9" y="-7" width="18" height="14" rx="6" fill={i%2?'#fa8e30':'#ef3529'}/>
      <ellipse rx="4.5" ry="7" fill={i%2?'#ffe370':'#ff6d36'} stroke="#ffa23b"/>
      <path d="M-5-7H5M-5 7H5" stroke="#ffda61" strokeWidth="2.4"/>
    </g>
    case 'bloom':return <Flower x={0} y={0} s={1.45} c={i%2?'#ff9bb7':paper} middle="#e28b23"/>
    case 'wisteria':return <g>
      {[0,1,2,3,4].map(j=><ellipse key={j} cy={j*3-5} cx={j%2?-2:2} rx={6-j*.8} ry="3.4" fill={['#8954b6','#a45ac2','#d690ec','#dbc7ff','#f4cfff'][j]}/>)}
    </g>
    case 'lotus':return <path d="M0 7Q-8-3 0-12Q8-3 0 7Q1-4 10-5Q10 5 0 7Q-10 5-10-5Q-1-4 0 7" fill="#ffaec3" stroke="#ae5468" strokeWidth="1.35"/>
    case 'shell':return <path d="M0 9Q-15-2-8-5Q-7-10-3-7Q0-12 3-7Q8-9 8-5Q15-2 0 9ZM-6-3L0 7L6-3M0-6V7" fill="#ffbea7" stroke="#ba5d50" strokeWidth="1.2"/>
    case 'maple':return <path d="M0 11L0 5L-10 6L-8 1L-12-2L-4-1L-6-8L-1-4L1-11L3-4L8-7L6 0L11-1L8 3L10 6L0 5" fill={i%2?'#ff6134':'#ffa926'} stroke="#8e352f"/>
    case 'fan':return <path d="M0 11V7Q-3 0-11-4Q-9-11-2-9L0-5L1-9Q9-11 11-4Q3 0 0 7M-6-5L0 6L5-5" fill="#ffd933" stroke="#a45026" strokeWidth="1.15"/>
    case 'holly':return <g>
      <path d="M0 0L-8 2L-7-3L-14-6L-6-10L0-6L6-10L14-6L7-3L8 2Z" fill="#348057" stroke="#194b3c"/>
      {[-1,0,1].map(j=><circle key={j} cx={j*3.8} cy={j?0:4} r="3.9" fill="#ef4d41" stroke="#8a2735"/>)}
    </g>
    case 'heart':return <path d="M0 9Q-17-2-7-8Q-3-10 0-5Q3-10 7-8Q17-2 0 9Z" fill={i%2?paper:'#fe6888'} stroke="#b73554" strokeWidth="1.35"/>
    case 'leaf':return <path d="M0-9Q16-7 0 10Q-16-7 0-9ZM0-5V8" stroke="#21634d" strokeWidth="1.2" fill={i%2?'#74ad83':'#b6db75'}/>
    case 'egg':return <path d="M0-10C-9-10-12 11 0 11C12 11 9-10 0-10ZM-7-1L-4-3L0-1L4-3L7-1M-7 4H7" fill={i%2?'#a0e9c3':'#fff7ab'} stroke="#b25583" strokeWidth="1.5"/>
    case 'bat':return <g>
      <path d="M0 5Q-4 1-7 5Q-8-1-14 1Q-10-10-4-5L-3-8L0-5L3-8L4-5Q10-10 14 1Q8-1 7 5Q4 1 0 5Z" fill="#3b224d" stroke="#f7a449"/>
      <path d="M-3-2H-1M1-2H3" stroke="#ffce6d"/>
    </g>
    case 'ribbon':return <path d="M0 0C-15-18-15 18 0 0C15 18 15-18 0 0ZM0-2V2" fill="#5793d1" stroke="#1a3f7e" strokeWidth="1.5"/>
    case 'gift':return <g>
      <rect x="-8" y="-6" width="16" height="15" rx="2" fill={i%2?'#db4338':'#479171'} stroke={ink}/>
      <path d="M0 9V-6Q-9-12-7-5H7Q8-12 0-6M-8 0H8" stroke={brass} strokeWidth="2.7" fill="none"/>
    </g>
    case 'pearl':return <circle r="7.8" fill={i%2?c:c2} stroke={paper}/>
  }
}

// Art comes only from the locally defined glyph generators. Inline the paths for standalone SVG exports.
function Paths({glyph}:{glyph:string}){
  const body=glyph.slice(glyph.indexOf('>')+1,glyph.lastIndexOf('</svg>'))
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{__html:body}}/>
}
function Medal({x,y,holiday,c}:{x:number;y:number;holiday:Holiday;c:string}){
  return <g transform={`translate(${x} ${y}) rotate(6)`}>
    <path d="M0-66V-21" stroke={ink} strokeWidth="2"/>
    <path d="M-12 14L-17 37L-8 33L-3 40L1 18L8 40L12 32L20 35L12 11Z" stroke={ink} strokeWidth="1.1" fill={c}/>
    <circle cy="1.6" r="27" fill="#643142" opacity=".33"/>
    <circle r="26" fill={brass} stroke={ink} strokeWidth="1.7"/>
    <circle r="23.5" fill="#fff8dd" stroke={c} strokeDasharray="2.25 1.5" strokeWidth="1.3"/>
    <g transform="translate(-24 -19.2) scale(.24)"><Paths glyph={holidaySVG(holiday)}/></g>
    <Glint x={20} y={-18} r={5} c="white"/>
  </g>
}
export function CabinTrim({info}:{info:DayArt}){
  const [,,c,c2,shape]=fabric(info)
  const [first,second]=info.holidays
  return <>
    <path d="M-113 0Q-64 23 0 8Q64 23 113 0" stroke={ink} fill="none" strokeWidth="3.1"/>
    <path d="M-113 0Q-64 23 0 8Q64 23 113 0" stroke={brass} fill="none" strokeWidth="1.1"/>
    {[-88,-70,-53,-35,-18,0,18,35,53,70,88].map((x,i)=>{
      const y=8+4*Math.sin(Math.PI*Math.abs(x)/95)
      return <g key={x} transform={`translate(${x} ${y})`}>
        {i%2===1?<g>
          <path d="M0-2V9" stroke={ink} strokeWidth="1.5"/>
          <g transform={`translate(0 ${i===5?12:9}) rotate(${i%3*8-8}) scale(.84)`}>
            <Bauble shape={shape} c={c} c2={c2} i={Math.floor(i/2)}/>
          </g>
        </g>:<><circle cy="3" r="8" fill="#ffec88" opacity=".33"/><circle cy="3" r="3" fill="#ffffcf" stroke="#f49648" strokeWidth=".8"/></>}
      </g>
    })}
    <g transform={`translate(-105 37) rotate(${-13+info.day%9})`}>
      <g transform="scale(.39)"><Paths glyph={stampSVG(info.date)}/></g>
      <circle cy="-21.5" r="3.2" fill={brass} stroke={ink} strokeWidth="1.4"/>
      <circle cx="-1" cy="-22" r="1.15" fill={paper}/>
    </g>
    {first?<Medal holiday={first} c={c} x={103} y={38}/>:<g transform="translate(111 34)">
      <path d="M0-36V0" stroke={ink} strokeWidth="2.3"/>
      <path d="M-6 14V28M0 15V33M6 14V26" stroke={c} strokeWidth="3" strokeLinecap="round"/>
      <circle r="17" fill={paper} stroke={ink} strokeWidth="2"/>
      <circle r="14.5" fill={shape==='ice'||shape==='pearl'?c:c2} stroke={c} strokeWidth="1.3"/>
      <g transform="scale(1.06)"><Bauble shape={shape} c={c} c2={c2} i={0}/></g>
    </g>}
    {second&&<Medal holiday={second} c={occasions[second][2]} x={46} y={42}/>}
  </>
}
