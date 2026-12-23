import {memo, useId, useMemo} from 'react'
import {describe, type DayArt} from './seasonal/source/art.mjs'
import {Vista, vistaColors, TrainStamp} from './vista'
import type {Kind, Sky} from './art'
import {BuddyG,scarfOf,type Pair} from './buddies'
import {Case,Cloud,Flower,Glint,brass,coral,ink,paper,pen} from './stationery'
export {Nook} from './nook'

/* The planner crops the left edge on phones. Extend the world into the
 * negative x range for wide screens. Keep the subjects near x=320. */
const tones={
  dawn: {top:'#a4c9ec',middle:'#ffd5b2',base:'#ffeab5',sun:'#ffefbd',cloud:'#fff4df',far:'#ebb2a0',ridge:'#b58eab',rear:'#a282a0',tower:'#656384',trim:'#ffdeb9',bay:'#7fb2be',wave:'#fff5de',farm:'#b3bb75',leaf:'#688c62',grass:'#91aa69',shade:'#48766b',street:'#ffdfac'},
  day: {top:'#79c7ed',middle:'#c0eafb',base:'#fff2cd',sun:'#ffe692',cloud:'#fffff6',far:'#97c6c9',ridge:'#6b9ca7',rear:'#5b90a9',tower:'#3d678b',trim:'#bedfe5',bay:'#65bdca',wave:'#e6fff5',farm:'#b1ce77',leaf:'#699f55',grass:'#94bd66',shade:'#3d8066',street:'#efe1ac'},
  dusk:{top:'#9d86c1',middle:'#ff9c8d',base:'#ffda94',sun:'#fff1b7',cloud:'#ffd9b8',far:'#dd8095',ridge:'#9e6c95',rear:'#7b5f8c',tower:'#554a74',trim:'#f4b9a8',bay:'#5284a4',wave:'#ffc786',farm:'#d59172',leaf:'#76667c',grass:'#a6757c',shade:'#515070',street:'#ffd089'},
  night:{top:'#252451',middle:'#4d5491',base:'#937ea8',sun:'#fff5ce',cloud:'#b7add6',far:'#6a669d',ridge:'#4d5286',rear:'#3b416d',tower:'#252b53',trim:'#8a98c1',bay:'#334e79',wave:'#95c4de',farm:'#526586',leaf:'#344b71',grass:'#394e6d',shade:'#22335a',street:'#ffc580'},
}
type ColorSet=typeof tones.day
const nightAir=(sky:Sky)=>sky==='dusk'||sky==='night'
const round={strokeLinecap:'round',strokeLinejoin:'round'} as const
const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
const four=[-1200,-800,-400,0]
const flight='M0 3Q4-2 9 3Q13-2 18 3'

function Atmosphere({sky,id,land,p}:{sky:Sky;id:string;land:boolean;p:ColorSet}) {
  const night=sky==='night', late=nightAir(sky)
  const sx=land?100:224, sy=(land?{dawn:38,day:23,dusk:34,night:23}:{dawn:52,day:29,dusk:56,night:29})[sky]
  return <>
    <defs>
      <linearGradient id={id+'sky'} x2="0" y2="1"><stop stopColor={p.top}/><stop offset=".48" stopColor={p.middle}/><stop offset=".82" stopColor={p.base}/></linearGradient>
      <radialGradient id={id+'glow'}><stop stopColor={p.sun} stopOpacity={night?.23:.75}/><stop offset="1" stopColor={p.sun} stopOpacity="0"/></radialGradient>
    </defs>
    <rect x="-1600" y="-1" width="2020" height="132" fill={'url(#'+id+'sky)'}/>
    <circle cx={sx} cy={sy} r={night?42:79} fill={'url(#'+id+'glow)'}/>
    <circle cx={sx} cy={sy} r={late&&!night?16:12.5} fill={p.sun}/>
    {night&&<g fill="#dcc08d" opacity=".55"><circle cx={sx-5} cy={sy-2.6} r="2.4"/><circle cx={sx+1} cy={sy+7} r="1.5"/><circle cx={sx+5} cy={sy-6} r="1.5"/></g>}
    {four.map(o=><g key={o} transform={`translate(${o} 0)`}>
      {night&&<>
        {seq(36).map(i=><circle key={i} cx={i*73%392} cy={3+(i*47)%59} r={i%5?.64:1.06} fill="#fff5d3" opacity={.55+(i%4)*.13}/>)}
        <Glint x={52} y={25} r={3.2}/><Glint x={132} y={14} r={2.3}/><Glint x={194} y={42} r={2.5}/><Glint x={293} y={15} r={3.2}/><Glint x={366} y={32} r={2}/>
      </>}
      <g opacity={night?.1:late?.38:.85}>
        <Cloud x={24} y={32} s={.86} c={p.cloud}/><Cloud x={66} y={33} s={.5} c={p.cloud}/>
        <Cloud x={248} y={43} s={.53} c={p.cloud}/><Cloud x={334} y={23} s={1.16} c={p.cloud}/>
        <Cloud x={276} y={29} s={.42} c={p.cloud}/><Cloud x={161} y={56} s={.84} c={p.cloud}/>
        <path d="M80 42q21-3 50-.4q-15 1-50 .4M4 51q15-2 36 0H4M315 39q32-4 59-1q-23 2-59 1M79 23q12-2 17-.5l-17 .5" fill={p.cloud}/>
      </g>
      {!night&&<g fill="none" stroke={sky==='day'?p.tower:paper} strokeWidth="1.55" {...round}>
        <path transform="translate(175 19) scale(.8)" d={flight}/><path transform="translate(190 13) scale(.58)" d={flight}/>
      </g>}
      <path d="M-1 74V56Q14 51 27 53L44 48Q53 46 60 48Q79 51 87 43Q99 38 107 43Q125 48 142 43Q152 42 162 48L176 48Q198 61 227 63Q246 62 258 56Q278 42 297 51L308 46Q332 34 357 50Q378 49 401 56V105H-1Z" fill={p.far}/>
      <path d="M-1 100V71Q19 65 28 63Q44 65 75 55Q87 52 99 56Q123 62 137 55Q156 47 182 60Q195 60 217 68Q238 76 272 63Q286 53 306 59Q321 63 336 59Q354 57 373 66Q392 64 401 71V100Z" fill={p.ridge}/>
    </g>)}
  </>
}

/* One path for all lit windows on each facade keeps the number of SVG
 * elements small even when the art extends off the left of a tablet. */
function Windows({x,y,w,h,p,lights,seed=0}: {x:number;y:number;w:number;h:number;p:ColorSet;lights:boolean;seed?:number}) {
  let lines=''
  for(let i=0;i<Math.floor((h-2)/4.6);i++) for(let j=0;j<Math.floor((w-2)/4.1);j++){
    if((i*7+j*3+Math.floor(i*j*.5)+seed)%5<(lights?2:3)) continue
    lines+='M'+(x+2.4+j*4.1)+' '+(y+3.1+i*4.6)+'h1.8'
  }
  return <path d={lines} stroke={lights?p.street:p.trim} strokeWidth="1.55" opacity={lights?.92:.59} strokeLinecap="round"/>
}
function Blocks({o,p,lit}:{o:number;p:ColorSet;lit:boolean}) {
  return <g transform={`translate(${o} 0)`}>
    {seq(27).map(i=>{
      const x=i*15.5-2, h=i===14?17:16+(i*29+i*i*7)%20-((i%11===3)?-5:0), y=94-h
      return <g key={i}>
        <rect x={x} y={y} width={14+(i*3)%6} height={h} rx="1" fill={i%3?p.rear:p.tower} opacity={i%3?1:.68}/>
        <path d={`M${x+3} ${y}v-2h5v2M${x+12} ${y}v${h}`} fill={p.tower} stroke={p.tower} strokeWidth="1.3" opacity=".5"/>
        <Windows x={x} y={y} h={h} w={14} p={p} lights={lit} seed={i}/>
      </g>
    })}
    <path d={'M0 94V83'+seq(40).map(i=>'V'+(82-(i*47)%9)+'h10').join('')+'V94Z'} fill={p.tower}/>
    <path d="M1 85H400M0 90H399" fill="none" stroke={p.street} strokeWidth="1.25" strokeDasharray="3 7 2 2 1 5 1 3 6 1 1 10 3 5 2 1 5 6" opacity={lit?.9:.45}/>
  </g>
}

function Wheel({p,lit}:{p:ColorSet;lit:boolean}) {
  const color=lit?'#ffe0a3':'#fff5d4'
  return <g transform="translate(80 75)" {...round}>
    <path d="M-8 18L0 0L8 18" fill="none" stroke={p.tower} strokeWidth="4"/>
    <path d="M-8 18L0 0L8 18" fill="none" stroke={color} strokeWidth="1.7"/>
    <circle r="15.5" fill="none" stroke="#e68368" strokeWidth="2.2"/>
    <circle r="15" fill="none" stroke={color} strokeWidth=".9"/>
    {seq(12).map(i=><g key={i} transform={'rotate('+(i*30)+')'}>
      <path d="M0 0L0-15" stroke={color} strokeWidth=".72"/><circle cy="-15.5" r="1.82" fill={i%2?color:'#ff8a76'} stroke="#be6358" strokeWidth=".46"/>
    </g>)}
    <circle r="3.1" fill={color} stroke="#e68368" strokeWidth="1.15"/>
  </g>
}
function Landmarks({p,kind,lit}:{p:ColorSet;kind:Kind;lit:boolean}){
  const line=lit?'#ffe3b9':p.trim
  if(kind==='hk')return <>
    <g fill={p.tower} {...round}>
      <path d="M22 94V42L27 36H37L42 42V94Z"/>
      <path d="M28 38V92M32 38V92M36 38V92" stroke={line} strokeWidth="1.2" opacity=".7"/>
      <path d="M109 94V44L120 29L132 42V94ZM119 34V21M126 37V21" stroke={p.tower} strokeWidth="2"/>
      <path d="M110 42L120 29L131 42V92M110 43V92M110 43L131 64L110 85M131 43L110 64L131 85M119 29V21M126 36V21" fill="none" stroke={line} strokeWidth="1.17"/>
      <path d="M148 94V33Q148 20 153 17L155 19L157 16L160 19L162 16L165 18L167 17Q172 24 172 33V94Z" />
      <path d="M152 87V32Q152 22 155 20M168 89V32Q168 22 165 20M159 19V93M162.5 19V93" stroke={p.trim} strokeWidth="1.15" opacity=".69" fill="none"/>
      <path d="M150 30h20m-20 3h20m-20 14h20m-20 3h20m-20 13h20m-20 3h20" stroke={line} strokeWidth="1.35"/>
      <Windows x={149} y={23} w={23} h={67} p={p} lights={lit}/>
      <path d="M182 94V53L191 48L197 51V94ZM51 94V51H62V94Z"/>
      <Windows x={182} y={52} w={16} h={43} p={p} lights={lit}/>
      <Windows x={51} y={52} w={12} h={39} p={p} lights={lit}/>
    </g>
    <Wheel p={p} lit={lit}/>
  </>
  if(kind==='gz')return <g fill={p.tower} {...round}>
    <path d="M71 94V43Q79 33 87 43V94ZM92 94V31H108L111 38V94Z"/>
    <path d="M76 41V90M82 41V90M97 34V91M106 35V91" stroke={p.trim} strokeWidth="1.15"/>
    <Windows x={92} y={32} w={19} h={61} p={p} lights={lit}/>
    <path d="M135 94Q151 59 143 29L162 26Q155 60 169 94Z" stroke={p.tower} strokeWidth="1.9"/>
    <path d="M152.5 30V11M151 22H154V28" stroke={p.tower} strokeWidth="2.1"/>
    <circle cx="152.5" cy="10.7" r="1.7" fill={coral}/>
    <path d="M143 31L159 44L146 54L161 66L141 77L166 88M161 29L145 43L159 54L144 65L163 76L137 89M144 31L147 50L137 91M161 29L158 50L168 91" fill="none" stroke={lit?'#ffab99':p.trim} strokeWidth="1.25"/>
    <path d="M141 29L164 26" stroke={line} strokeWidth="2.4"/>
    <path d="M0 91Q51 48 113 91M83 91Q131 55 176 91" fill="none" stroke={line} strokeWidth="1.4"/>
  </g>
  if(kind==='sz') return <g fill={p.tower} {...round}>
    <path d="M91 92V48Q102 22 113 48V92ZM117 92V57H130V92ZM176 92V47H191V92Z"/>
    <path d="M97 44V90M106 44V90M180 50V92" stroke={line} strokeWidth="1.2" opacity=".8"/>
    <path d="M137 94L141 34L151 9L161 34L165 94Z" stroke={p.tower} strokeWidth="1.8"/>
    <path d="M151 12V92M148 22L143 92M154 22L159 92M141 34L151 22L161 34" fill="none" stroke={line} strokeWidth="1.05"/>
    <Windows x={141} y={35} w={20} h={57} p={p} lights={lit}/>
    <path d="M-36 91L57 56L135 92M-23 91L57 63L121 92M3 91L57 70L99 92M21 92L57 77L85 92" fill="none" stroke={line} strokeWidth="1.35"/>
    <path d="M57 94V52M-60 92H148" stroke={p.tower} strokeWidth="3.7"/>
  </g>
  return <g {...round}>
    <path d="M73 93L77 43H81L85 93ZM69 37H89L84 46H74Z" fill={p.tower} stroke={p.tower} strokeWidth="1.6"/>
    <path d="M79 36V13" stroke={p.tower} strokeWidth="2.2"/>
    <path d="M71 40H87M78 49L76 87" stroke={p.trim} strokeWidth="1.5"/>
    <g transform="translate(154 92)" fill={lit?'#b57166':'#c57a56'} stroke={p.tower} strokeWidth="1.25">
      <path d="M-34-2V-33H-27V-42H-18V-53H-10L0-62L10-53H18V-42H27V-33H34V-2ZM0-62V-71M-4-68H4"/>
      <path d="M-36-33H36M-29-42H29M-20-53H20M-35-19H35M-39-5H39M-41-1H41" stroke={line} strokeWidth="2.2"/>
      {[-1,0,1].map(i=><g key={i} transform={'translate('+(i*20)+' 0)'} fill={p.tower}>
        <path d="M-4.3-6V-13Q0-20 4.3-13V-6Z"/>
        <path d="M-2.6-24V-29Q0-33 2.6-29V-24Z"/>
        <path d="M-8-7V-16M8-7V-16" stroke={line} strokeWidth="1.8"/>
      </g>)}
      <circle cy="-47.7" r="3.2" fill={p.tower}/>
    </g>
  </g>
}

function Bay({p,id,lit}:{p:ColorSet;id:string;lit:boolean}) {
  return <>
    <defs>
      <linearGradient id={id+'water'} x2="0" y2="1">
        <stop stopColor={p.bay}/><stop offset="1" stopColor={p.tower} stopOpacity=".54"/>
      </linearGradient>
      <pattern id={id+'chop'} width="243" height="35" patternUnits="userSpaceOnUse" y="96">
        <path d="M8 5h34M63 10h18M149 14h42M124 20h11M15 26h23M208 26h19M39 17h13M103 3h6M172 31h11M66 28h24" stroke="#e3ffff" strokeWidth="1.4" strokeOpacity=".43" {...round}/>
        <path d="M34 8h11M84 31h15M190 8h7M13 19h12M118 11h16M213 13h20M60 19h36M156 24h13" stroke={p.tower} strokeWidth="1.9" strokeOpacity=".46" {...round}/>
        <path d="M5 11h6M112 7h8M144 14h17M56 22h9M40 26h6M154 5h26M130 28h17M195 20h6M91 16h11" stroke={p.wave} strokeWidth="1.45" {...round}/>
      </pattern>
    </defs>
    <path d="M-1600 94H420V135H-1600Z" fill={p.bay}/>
    <path d="M-1600 94H420V135H-1600Z" fill={'url(#'+id+'water)'}/>
    <path d="M-1600 92H420M-1600 95H420" stroke={p.street} opacity={lit?.97:.7} strokeWidth="1.45" strokeDasharray="18 2 7 3 6 1 1 4 22 1 14 1"/>
    {[18,42,78,115,148,168,222,334].map((x,i)=><path key={x} d={`M${x-5} 96h17m-13 3.9h9m-15 4.3h19m-13 4.7h7m-14 5.1h19m-7 4.6h7m-13 5.3h6`} stroke={i%3?p.wave:p.street} strokeWidth={i%3?1.2:1.85} opacity={lit?.71:.33} strokeLinecap="round"/>)}
    <path d="M-1600 94H420V135H-1600Z" opacity=".8" fill={'url(#'+id+'chop)'}/>
    <Glint x={88} y={102} r={2.6} c={p.sun}/><Glint x={199} y={118} r={2.6} c={p.sun}/><Glint x={26} y={124} r={2.1} c={p.sun}/>
  </>
}

type RidersProps={pair:Pair; x:number; feet:number;scale:number; gap?:number}
export function Riders({pair:p,x,feet,scale,gap=50}: RidersProps) {
  return <>{(p.only?[p.only]:['a','b'] as const).map((w,i)=>{
    const wear=w==='a'?p.wa:p.wb
    const extra=wear?.some(k=>k.startsWith('umbrella')||k.startsWith('kite'))?3:0
    return <g key={w} transform={`translate(${x+(p.only?0:i?gap/2:-gap/2)-30*scale-extra} ${feet-66*scale}) scale(${scale})`}>
      <BuddyG kind={p[w]} scarf={scarfOf(w)} mood={w==='a'?p.ma:p.mb} wear={wear}/>
    </g>
  })}</>
}

function Buoy({x,y,s=1}: {x:number;y:number;s?:number}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r="6" fill="none" stroke={ink} strokeWidth="5.7"/>
    <circle r="6" fill="none" stroke={paper} strokeWidth="3.5"/>
    <circle r="6" fill="none" stroke={coral} strokeWidth="3.5" strokeDasharray="4.71 4.71"/>
  </g>
}

function Ferry({pair}:{pair:Pair}){
  return <g>
    <g {...pen} strokeWidth="1.85">
      <path d="M254 100V94Q275 76 326 77H420V104Z" fill="#427c70"/>
      <rect x="358" y="24" width="22" height="37" rx="4" fill="#388373"/>
      <path d="M358 31H380V38H358Z" fill={paper} stroke="none"/>
      <path d="M277 86V52L419 44V99H274Z" fill="#a16844"/>
      <path d="M278 85V52L417 47V99L278 92Z" fill="#734b3e"/>
      {[281,307,333,359,385].map(x=><rect key={x} x={x} y="54" rx="3" width="21" height="29" fill="#ffde8f"/>)}
      <path d="M280 54V90H415M353 50V94M380 50V92" fill="none" stroke={paper} strokeWidth="4.5"/>
      <path d="M261 48Q313 25 421 36V49Q363 43 269 58Q262 60 261 48Z" fill={paper}/>
      <path d="M264 48Q308 31 419 38" fill="none" stroke="#588e78" strokeWidth="3.6"/>
      <path d="M248 100V90Q267 81 287 81M262 87V100M275 83V99" fill="none" stroke={ink} strokeWidth="4"/>
      <path d="M248 100V90Q267 81 287 81M262 87V100M275 83V99" fill="none" stroke={paper} strokeWidth="2"/>
    </g>
    <Riders pair={pair} x={316} feet={106} gap={53} scale={.94}/>
    <g {...pen} strokeWidth="1.8">
      <path d="M240 102Q283 85 428 95L407 124H266Q246 118 240 102Z" fill="#286b60"/>
      <path d="M240 102Q286 84 428 94V105Q320 96 246 111Z" fill="#fff1d3"/>
      <path d="M255 116Q298 106 410 113" stroke="#79a68a" strokeWidth="2.1" fill="none"/>
      <path d="M262 120Q304 115 417 119" stroke="#173f49" strokeWidth="2" fill="none"/>
      <g stroke="none" fill="#163f49">{seq(5).map(i=><circle key={i} cx={310+i*14} cy={109} r="2.46"/>)}</g>
    </g>
    <Buoy x={284} y={105} s={.94}/><Buoy x={383} y={102} s={.94}/>
  </g>
}
function Launch({kind,pair}:{kind:Kind;pair:Pair}){
  const lantern=kind==='gz', sail=kind==='sz', hull=lantern?'#b25343':sail?'#356386':'#814b3c'
  return <g transform="translate(322)">
    <g {...pen} strokeWidth="1.8">
      {lantern?<>
        <path d="M-54 99V36H54V99Z" fill="#edaa64"/>
        <path d="M-47 99V44H47V99Z" fill="#ffebb0"/>
        <path d="M-39 46V90M39 46V90M-7 45V91M7 45V91" stroke="#af6543" strokeWidth="3"/>
        <path d="M-69 33Q-53 35-41 27Q0 8 41 27Q53 35 69 33L60 43H-60Z" fill="#347a74"/>
        <path d="M-57 37L-37 30Q0 17 37 30L57 37M-63 40H63" stroke="#a0be88" fill="none" strokeWidth="1.35"/>
        {[-60,60].map(x=><g key={x} transform={`translate(${x} 56)`}>
          <path d="M0-14V16" fill="none"/><ellipse rx="6.4" ry="8.7" fill="#ed6749"/>
          <path d="M-1-5Q-3 1-1 5M-3-8H3M-3 8H3" fill="none" stroke={brass} strokeWidth="2.1"/>
        </g>)}
      </>:sail?<>
        <path d="M-7 103V13M-10 19L-26 25L-10 29Z" fill={coral} strokeWidth="2.4"/>
        <path d="M-2 18Q54 48 56 89H-2ZM-13 31Q-45 48-59 89H-13Z" fill="#fff0ce"/>
        <path d="M2 27Q25 45 35 66M-19 42L-45 73" stroke="#e5ac7b" strokeWidth="3" fill="none"/>
        <path d="M-1 54Q21 59 43 57L49 69H-1ZM-14 64H-47L-53 76H-14Z" fill={coral} stroke="none"/>
        <g stroke="none"><Glint x={10} y={44} r={6} c="#ffbb4d"/></g>
      </>:<>
        <path d="M-13 98V15M34 98V31" fill="none" strokeWidth="2.5"/>
        <path d="M-24 95C-49 72-48 33-20 19Q12 41 4 90ZM20 93Q10 52 32 35Q59 49 56 90Z" fill="#d94d43"/>
        <path d="M-35 36L-3 43M-42 52L3 57M-42 68L5 70M-35 82L4 84M23 49L46 52M18 62L52 63M18 75L54 76" stroke="#ff9b5d" strokeWidth="2.4"/>
        <path d="M-21 22L-15 94M32 38L36 92" stroke="#873432" strokeWidth="1.85"/>
      </>}
    </g>
    <Riders pair={pair} x={0} feet={107} gap={54} scale={.91}/>
    <g {...pen} strokeWidth="1.9">
      <path d="M-70 93Q-5 100 70 93Q60 122 48 124H-47Q-61 120-70 93Z" fill={hull}/>
      <path d="M-70 93Q-5 101 70 93L68 102Q-6 110-68 102Z" fill={paper}/>
      <path d="M-59 111Q0 118 58 111" stroke={brass} strokeWidth="2" fill="none"/>
    </g>
    <Buoy x={-41} y={107} s={.84}/><Buoy x={41} y={107} s={.84}/>
  </g>
}

function Wake({p}:{p:ColorSet}){
  return <g>
    <path d="M220 128q7-5 17-4q11-10 20-1q8-7 16-1q19 4 44 1q13-4 24 1q17-3 30 0q3-6 12-3q5-8 15 0l17 1v9H236Z" fill={p.sun===tones.night.sun?'#b9d5dd':'#fff7df'}/>
    <path d="M251 128Q292 125 327 128T423 126V139H207V130Z" fill={p.bay}/>
    <path d="M234 116q5-1 7 4M228 121l4 1M386 115l3-2M217 124h6M268 129h30M314 125h23" stroke="#fff7dc" strokeWidth="2" strokeLinecap="round" fill="none"/>
  </g>
}

/* The land and sea layers can be exported on their own as static art. */
const Scenery=memo(function Scenery({sky,kind,info,train}:{sky:Sky;kind:Kind;info?:DayArt;train:boolean}) {
  const id='sky'+kind+sky+(info?.date||'')+useId().replace(/[^a-z0-9_]/gi,''), p=vistaColors(tones[sky],sky,info), lit=nightAir(sky)
  const land=kind==='school'||kind==='hills'||kind==='travel'
  return <>
    <Atmosphere sky={sky} id={id} land={land} p={p}/>
    {land?<Ground kind={kind} p={p} sky={sky} info={info}/>:<>
      <defs><g id={id+'town'}><Blocks o={0} p={p} lit={lit}/></g></defs>
      {four.map(o=><use key={o} href={'#'+id+'town'} x={o}/>)}
      <Landmarks p={p} kind={kind} lit={lit}/>
      <Bay p={p} id={id} lit={lit}/>
    </>}
    {info&&<Vista info={info} kind={kind} sky={sky} train={train}/>}
  </>
})

export function Scene({kind,sky,pair,date}:{kind:Kind;sky:Sky;pair?:Pair;date?:string}) {
  const land=kind==='school'||kind==='hills'||kind==='travel'
  const info=useMemo(()=>date?describe(date):undefined,[date])
  return <svg className="scene" viewBox="0 0 400 130" width="400" height="130" aria-hidden="true">
    <Scenery sky={sky} kind={kind} info={info} train={!!pair&&kind==='travel'}/>
    {pair&&(land?<Outing kind={kind} pair={pair} sky={sky} info={info}/>:<g className="drift"><g className="bob">
      {kind==='hk'?<Ferry pair={pair}/>:<Launch kind={kind} pair={pair}/>}
      <Wake p={vistaColors(tones[sky],sky,info)}/>
    </g></g>)}
  </svg>
}

function Tree({x,y,s=1,p}:{x:number;y:number;s?:number;p:ColorSet}) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx="14" ry="2.3" fill={p.shade} opacity=".35"/>
    <path d="M-3-3Q-2-18-2-27H2L3 0H-3Z" fill={p.tower}/>
    <path d="M-11-15C-21-24-11-52 0-51S20-22 10-14Q0-5-11-15" fill={p.shade}/>
    <path d="M-12-20C-17-31-6-56 3-50S13-24 5-19Q-1-12-12-20" fill={p.leaf}/>
    <path d="M-7-33l4-6m7 8 2-3m-6 10l-2-4" stroke={p.farm} strokeWidth="2.7" opacity=".72" {...round}/>
  </g>
}
function Hamlet({x,y,s,p}:{x:number;y:number;s:number;p:ColorSet}) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-27,3,27].map((a,i)=><g key={i} transform={`translate(${a} ${i===1?-4:0})`}>
      <rect x="-13" y="-14" width="26" height="16" fill={i===1?p.trim:p.street}/>
      <path d="M-16-13L-8-23H8L16-13Z" fill={i===1?p.tower:'#c7684f'}/>
      <path d="M-8-8v5m6-5v5m7-5v10" stroke={p.rear} strokeWidth="3.4"/>
    </g>)}
    <path d="M-52 3Q-50-5-44-4Q-41-10-35-4Q-21-2-19 3M9 2Q14-6 17-3Q25-13 32-6Q39-6 42 2" fill={p.shade}/>
  </g>
}

function Campus({p,lit}:{p:ColorSet; lit:boolean}) {
  const glass=lit?p.sun:'#8dcedb', wall=lit?'#bd7862':'#eb9871', roof=lit?'#393756':'#487582'
  return <g transform="translate(164 103)" stroke={p.tower} strokeWidth="1.35" {...round}>
    <path d="M-77 0V-39H77V0Z" fill={wall}/>
    <path d="M-81-39L-71-51H71L81-39Z" fill={roof}/>
    <path d="M-77-19H77M-77-38H77" stroke={p.street} strokeWidth="3.45"/>
    {[-66,-51,-36,36,51,66].map(x=><g key={x} fill={glass}>
      <rect x={x-4.4} y="-33" width="8.8" height="10" rx=".8"/>
      <rect x={x-4.4} y="-15" width="8.8" height="10" rx=".8"/>
      <path d={`M${x}-33v10m0 8v10`} strokeWidth=".82"/>
    </g>)}
    <rect x="-13" y="-73" width="26" height="32" fill={wall}/>
    <path d="M-17-73L0-84L17-73Z" fill={roof}/>
    <path d="M0-83V-96L12-92L0-88" fill="#fb735f" strokeWidth="1.2"/>
    <circle cy="-62" r="8.3" fill={paper}/>
    <path d="M0-67V-62L4-60" fill="none" strokeWidth="2"/>
    <path d="M-23-36L0-49L23-36V0H-23Z" fill={p.street}/>
    <path d="M-26-36L0-52L26-36H21L0-48L-21-36Z" fill={roof}/>
    <path d="M-10 0V-17a10 10 0 0 1 20 0V0Z" fill={roof}/>
    <path d="M-10-15H10M0-15V0" stroke={p.trim}/>
    <path d="M-19-32H19M-18-29V-5M18-29V-5" stroke="#fff5d6" opacity=".84" strokeWidth="2.4"/>
    <path d="M-26-3H26V1H-26ZM-30 1H30V4H-30Z" fill={p.trim}/>
  </g>
}
function Windmill({p,lit}:{p:ColorSet;lit:boolean}) {
  return <g transform="translate(125 59)" {...round}>
    <path d="M-9 28L-6-1H6L9 28Z" fill={lit?'#e6b678':'#fff1cf'} stroke={p.rear} strokeWidth="1.15"/>
    <path d="M-8-2L0-11L8-2Z" fill="#db714b" stroke={p.rear} strokeWidth="1.2"/>
    <path d="M-3 28V21Q0 17 3 21V28" fill={p.tower}/>
    <circle cy="12.5" r="2.4" fill={p.rear}/>
    <g transform="rotate(24)">
      {seq(4).map(i=><g key={i} transform={`rotate(${i*90})`}>
        <path d="M0 0V-20H5.8L3.8-6H0Z" fill={paper} stroke={p.tower} strokeWidth=".98"/>
        <path d="M1-17h4M1-13h3.5M1-9h3" stroke="#d39359" strokeWidth=".8"/>
      </g>)}
      <circle r="2.7" fill={brass} stroke={p.tower} strokeWidth="1.35"/>
    </g>
  </g>
}
function Ground({kind,p,sky,info}:{kind:Kind;p:ColorSet;sky:Sky;info?:DayArt}){
  const lit=nightAir(sky), school=kind==='school', rail=kind==='travel'
  return <>
    {four.map(o=><g key={o} transform={`translate(${o} 0)`}>
      <path d="M-1 88Q61 51 162 78T401 88V136H-1Z" fill={p.farm}/>
      <path d="M-1 87Q80 56 158 85T401 87V128H-1Z" fill={p.leaf}/>
      <path d="M-1 91Q65 79 148 98Q195 103 251 90T401 91V135H-1Z" fill={p.grass}/>
      <Hamlet x={39} y={83} p={p} s={.57}/>
      <Tree x={9} y={91} p={p} s={.54}/><Tree x={75} y={89} p={p} s={.68}/>
      {o!==0&&<><Hamlet x={262} y={91} p={p} s={.78}/><Tree x={220} y={94} p={p} s={.6}/><Tree x={341} y={99} p={p} s={.96}/></>}
      <path d="M-1 106Q67 88 144 107T401 106V133H-1Z" fill={p.shade} opacity=".42"/>
      <path d="M-1 111Q42 99 97 110T225 106Q336 83 401 111V133H-1Z" fill={p.grass}/>
      <path d="M8 104l-2-3m3 3l1-4m77 20l-2-2m6 2l2-4m77-11l2-3m-2 3l-1-3m63 15l-1-3m3 4l2-4m59 14l3-4m62-9l-4-3" fill="none" stroke={p.shade} strokeWidth="1.7" {...round}/>
      {[[15,115],[42,109],[68,119],[98,99],[111,107],[137,118],[192,120],[216,103],[252,98],[355,115],[390,125]].map(([x,y],i)=><Flower key={i} x={x} y={y} s={.22+(i%3)*.125} c={i%3===0?'#fed89b':'#fff8e4'} middle="#e89d2d"/>)}
    </g>)}
    {school?<>
      <path d="M138 131Q161 112 154 102H174Q178 112 201 131Z" fill={p.street}/>
      <Campus p={p} lit={lit}/>
      <Tree x={79} y={106} s={1.22} p={p}/><Tree x={61} y={110} s={.83} p={p}/>
      <Tree x={233} y={107} s={1.22} p={p}/><Tree x={252} y={110} s={.79} p={p}/>
      <Tree x={398} y={108} s={1.37} p={p}/>
    </>:rail?<>
      <path d="M-1600 96H410V108H-1600Z" fill={p.tower}/>
      <path d="M-1600 100H410" stroke={p.trim} strokeWidth="3"/>
      <path d="M-1600 119H410" stroke={p.rear} strokeWidth="27" strokeDasharray="13 52"/>
      <g transform={info?'translate(106 17) rotate(-10)':'translate(165 15) rotate(-10)'} {...round}>
        <path d="M-14-2L-7 0L4-1L-5-11H0L13-2L22-2Q30 1 23 3H13L0 12H-5L4 3L-12 4L-18-5H-15Z" stroke={p.tower} strokeWidth="1" fill={paper}/>
        <path d="M-20 3Q-85-20-130-10" stroke={p.cloud} strokeWidth="1.9" strokeDasharray="3 5" fill="none"/>
      </g>
    </>:<>
      <Windmill p={p} lit={lit}/>
      <Hamlet x={174} y={87} p={p} s={.65}/>
      <path d="M165 87C111 95 189 102 169 110Q127 119 100 131H162C234 101 126 101 175 87Z" fill={p.street} opacity=".93"/>
      <Tree x={202} y={97} s={.78} p={p}/><Tree x={215} y={95} s={.6} p={p}/>
      <Tree x={28} y={107} s={.89} p={p}/><Tree x={97} y={97} s={.5} p={p}/>
      <g {...round}>
        <path d="M380 109Q376 64 390 20M384 70L349 28M383 57L406 36" stroke={p.tower} strokeWidth="8" fill="none"/>
        <path d="M303-4Q293 19 314 23Q320 36 340 31Q349 47 369 39Q391 56 406 35V-5Z" fill={p.shade}/>
        <path d="M298-5Q291 16 307 17Q320 28 339 22Q350 39 375 27Q393 48 414 17V-5Z" fill={p.leaf}/>
        <path d="M309 12l6-4m8 12 6-3m28 6 7-6m18-11 4 3m7 17 7-6m-48-5-3-4" stroke={p.farm} strokeWidth="4.1"/>
        {!info&&[[321,25],[370,33],[392,12],[343,8]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`}>
          <circle r="4.5" fill="#ffa93f" stroke="#b66031" strokeWidth=".8"/>
          <path d="M0-4Q2-8 5-6Q4-2 0-4" fill="#a5c05e"/><circle cx="-1.5" cy="-1.6" r="1.2" fill="#ffe99f"/>
        </g>)}
      </g>
    </>}
    {!rail&&<g>{[0,1,2,3,4].map(i=><g key={i}>
      <path d={`M${10+i*8} 135q-1-10 -5 -15`} stroke={p.shade} strokeWidth="1.8" fill="none"/>
      <Flower x={6+i*8} y={118+(i*3)%9} s={i%2?.64:.81} c={i%2===0?paper:'#ff9982'}/>
    </g>)}</g>}
  </>
}

function Outing({kind,pair,sky,info}:{kind:Kind;pair:Pair;sky:Sky;info?:DayArt}){
  const school=kind==='school'
  const id='rail'+useId().replace(/[^a-z0-9_]/gi,'')
  if(kind==='travel') return <g className="drift far">
    <g {...pen} strokeWidth="1.8" stroke="#3e4354">
      <path d="M-1600 96V35H181C198 35 199 11 222 11H316Q347 11 372 61L402 86Q409 96 394 96Z" fill={paper}/>
      <path d="M-1600 82H397L404 90Q407 95 393 95H-1600Z" fill="#417b7e"/>
      <path d="M-1600 78H392M-1600 39H181C198 39 201 15 222 15H316Q335 15 349 36" fill="none" stroke={coral} strokeWidth="2.3"/>
      <path d="M351 47Q366 52 384 74H354Q351 74 351 71Z" fill="#405470"/>
      <path d="M355 53L370 70M363 59L373 70" stroke="#759cb4" strokeWidth="2.35"/>
      {seq(39).map(i=><g key={i} transform={'translate('+(172-i*46)+' 48)'}><rect width="30" height="23" rx="4.5" fill="#537a88"/><path d="M6 18L17 6M13 18L24 6" stroke="#82a6ad" strokeWidth="3"/></g>)}
      <rect x="217" y="20" width="121" height="58" rx="9.4" fill={sky==='night'?'#ec9662':'#eca874'} strokeWidth="2.8"/>
      <rect x="222" y="25" width="111" height="47" rx="5" fill="#ffd998" stroke="none"/>
      <rect x="378" y="85" width="14" height="5" rx="2" fill="#ffd577"/>
    </g>
    {info&&<TrainStamp info={info}/>}
    <defs><clipPath id={id}><rect x="196" y="1" width="159" height="75.8"/></clipPath></defs>
    <g clipPath={'url(#'+id+')'}><Riders pair={pair} x={277} feet={88.5} gap={49} scale={(pair.wa?.length || pair.wb?.length) ? .74 : .85}/></g>
    <path d="M214 76H341V84H214Z" fill={paper}/>
    <path d="M216 77H338" stroke="#3e4354" strokeWidth="2.3"/>
    <path d="M210 82H343V95H210Z" fill="#417b7e"/>
    <path d="M196 78H356" stroke={coral} strokeWidth="2.3"/>
    <path d="M209 91H344" stroke="#93cbb0" strokeWidth="1.5"/>
    <path d="M140 92h24m-99-7h51m47 0h36" stroke="#c0e6da" strokeWidth="2.2" strokeLinecap="round"/>
  </g>
  return <>
    {school?<g stroke={ink} strokeWidth="1.6" {...round}>
      <path d="M257 120H372M263 120L260 131M366 120L369 131" strokeWidth="4"/>
      <rect x="256" y="89" width="117" height="22" rx="3" fill="#d38959"/>
      <path d="M258 100H371" stroke="#93513e" strokeWidth="2"/>
      <rect x="252" y="113" width="124" height="8" rx="2.5" fill="#edb16f"/>
      <path d="M254 116H373" stroke={paper} strokeWidth="1.4"/>
    </g>:<g strokeLinejoin="round">
      <path d="M243 110L367 106L390 128H215Z" fill="#fff1d2" stroke="#97534b" strokeWidth="1.25"/>
      <path d="M239 115L371 111M230 122L381 120M248 111L231 127M266 110L253 127M284 109L278 127M302 109V127M320 109L327 127M338 108L351 127M356 108L375 127" fill="none" stroke={coral} strokeWidth="3.75" opacity=".59"/>
      <Case x={237} y={119} s={.52} body="#d38555"/>
      <Flower x={200} y={123} s={.77} c="#ffffed"/>
      <Flower x={394} y={116} s={.7} c="#ffb783"/>
    </g>}
    <ellipse cx="311" cy={school?114:120} rx={pair.only?32:59} ry="4" fill="#684237" opacity=".23"/>
    <Riders pair={pair} x={school?315:309} feet={school?116:121} scale={pair.only?1.03:.98} gap={58}/>
    {school?<g {...pen} strokeWidth="1.12">
      <rect x="226" y="114" width="30" height="7" rx="2" fill="#e67655"/>
      <rect x="231" y="107" width="28" height="7" rx="2" fill="#7abeb8"/>
      <rect x="229" y="100" width="27" height="7" rx="2" fill="#ffbd5b"/>
      <path d="M232 103H253M235 110H256M229 117H253" stroke={paper} strokeWidth="2.2"/>
      <path d="M243 88q8-5 8 3T243 99Q236 99 236 92T243 88Z" fill="#ed6254"/>
      <path d="M243 90l-1-6M243 88q8-1 6-5q-5 0-6 5" fill="#72af61"/>
    </g>:<g {...pen} strokeWidth="1.18">
      <path d="M363 110H387L385 121Q375 124 365 121Z" fill="#c87a43"/>
      <path d="M365 114H386M366 118H385M370 112L371 121M375 112V121M380 112L379 121" stroke={brass} strokeWidth="1.1"/>
      <path d="M366 109Q375 89 384 109" fill="none" strokeWidth="2.2"/>
      <ellipse cx="375" cy="110" rx="13" ry="2.5" fill="#f7c26d"/>
      <circle cx="372" cy="107" r="4" fill="#ff7959"/><circle cx="379" cy="107" r="4" fill="#ffa434"/>
      <path d="M375 104q-3-5-8-3q.5 5 8 3" fill="#628e48"/>
    </g>}
  </>
}
