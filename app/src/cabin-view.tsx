/* The changing view through the train window, drawn in the cabin's coordinate system.
   The top 65 units can be seen even when two travellers are wearing hats. */
import type { Sky } from './art'
import type { DayArt } from './seasonal/source/art.mjs'
import { Cloud, Flower, Glint, paper } from './stationery'

const count = (length:number) => Array.from({length}, (_,i)=>i)
const snow = '#fffbee'
const brown = '#874936'
const fern = '#30786c'
const glow = '#ffdb70'
const light = '#fff2b8'
const coral = '#ed6847'
const navy = '#3d536a'
const peach = '#ffb4b4'

const skies = {
  dawn: ['#79b8e8','#ffdbb5','#9f93ab','#758fa7','#548385','#81b8bc'],
  day: ['#60bfe9','#fff3cb','#a2c5c6','#5aa596','#377a6e','#65bfcc'],
  dusk: ['#8672c6','#ffbd80','#a583a3','#825c89','#553d70','#aa83ac'],
  night: ['#17204e','#7466b8','#63578c','#484275','#2b315c','#425195']
}
const midday = ['#71b9ee','#ffb593','#ffbdd0','#67c4be','#ad95e8','#7dcba9',
  '#46bfe1','#ff9564','#b8aff8','#ffad69','#f6c064','#6ca9e3']
export function skyColors(sky:Sky,info:DayArt){
  const occasion=info.holidays[0]
  // Festival effects in daylight get coloured skies, with ordinary twilight retained.
  const festive:Partial<Record<typeof occasion,string>>={
    lunar:'#ff9e7c', lantern:'#7863a9', valentines:'#fd9cac', halloween:'#9451aa',
    midautumn:'#5258af', christmas:'#5b99b6', qixi:'#8666c6', newyear:'#7865ab', countdown:'#7363ad'
  }
  const [hi,lo,...land]=skies[sky]
  return [sky==='day'?(festive[occasion] || midday[info.month-1]):hi,lo,...land]
}
function Pine({x,y,s=1,frost=false}:{x:number;y:number;s?:number;frost?:boolean}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0V-11" stroke={brown} strokeWidth="4"/>
    <path d="M0-44L-11-27L-6-28L-15-16L-10-17L-18-5Q0 0 18-5L10-17L15-16L6-28L11-27Z" fill={fern}/>
    <path d="M0-44L-11-27Q0-30 11-27L3-33Z" fill="#559872"/>
    {frost&&<path d="M0-44L-11-27L-3-31L1-29L4-32L11-27ZM-6-28L-15-16L-5-19L0-16L8-18L15-16L7-26L9-21L0-22L-6-21ZM-10-17L-18-5Q1 0 18-5L13-12L8-8L2-10L-7-7L-12-9Z" fill={snow}/>}
  </g>
}

function RoundTree({x,y,s=1,a,b}:{x:number;y:number;s?:number;a:string;b:string}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-2 0L-1-25L0-44L2 0Z" fill={brown}/>
    <path d="M-19-16Q-30-21-22-31Q-25-47-12-45Q-7-58 7-52Q24-54 21-39Q32-27 22-18Q15-11 0-15Q-13-8-19-16" fill={a}/>
    <path d="M-23-30Q-25-47-12-45Q-7-58 7-52Q20-52 21-39Q15-44 9-38Q2-41-1-34Q-10-36-16-29Z" fill={b}/>
    <path d="M-9-27L0-16L10-30M0-16V-36" fill="none" stroke={brown} strokeWidth="1.6" opacity=".65" strokeLinecap="round"/>
  </g>
}

function Cottage({x,y,s=1,frost,lit}:{x:number;y:number;s?:number;frost:boolean;lit:boolean}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M7-23V-31H12V-19" fill={brown}/>
    <path d="M-15 0V-16L-5-26H13V0Z" fill={paper}/>
    <path d="M-18-15L-9-30H13L19-15Z" fill="#bf5037"/>
    {frost&&<path d="M-18-15L-9-30H13L19-15Q9-20-7-18Z" fill={snow}/>}
    <path d="M-11-12H-4V-6H-11ZM5-12H11V-6H5Z" fill={lit?glow:navy}/>
    <path d="M-2 0V-9Q1-13 4-9V0Z" fill="#b46037"/>
  </g>
}

function Carriage({x,y,s=1,c=coral}:{x:number;y:number;s?:number;c?:string}){
  return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={navy} strokeWidth="1.2">
    <rect x="-21" y="-23" width="42" height="22" rx="5" fill={c}/>
    <rect x="-21" y="-24" width="42" height="4" rx="2" fill={paper}/>
    <path d="M-18-17H18V-8H-18Z" fill={light}/>
    <path d="M-9-17V-8M0-17V-8M9-17V-8" strokeWidth="1.7"/>
    <path d="M-16-5H16" fill="none" stroke={paper} strokeWidth="1.8"/>
    <circle cx="-11" r="2.7" fill={navy}/><circle cx="11" r="2.7" fill={navy}/>
  </g>
}

function Ferry({x,y,s=1}:{x:number;y:number;s?:number}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-35-10H35L25 1H-26Z" fill={fern}/>
    <path d="M-28-10V-23H24V-10Z" fill={paper}/>
    <path d="M-30-24H26" stroke={coral} strokeWidth="3" strokeLinecap="round"/>
    <path d="M-9-25V-33H-2V-25Z" fill={navy}/>
    <path d="M-24-16H22" stroke={navy} strokeDasharray="4 3" strokeWidth="6"/>
    <path d="M-35 2H25M29 2H34M39 2H44M-11 6H10" stroke={snow} strokeWidth="2"/>
  </g>
}

function Firework({x,y,color,s=1}:{x:number;y:number;color:string;s?:number}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {count(12).map(i=><g key={i} transform={'rotate('+i*30+')'}>
      <path d="M0-4L0-13" stroke={i%2?light:color} strokeWidth="2.2" strokeLinecap="round"/>
      <circle cy="-18" r="1.7" fill={i%2?color:light}/>
    </g>)}
  </g>
}

function PinkBranch({x,y,s=1,c=peach}:{x:number;y:number;s?:number;c?:string}){
  return <g transform={`translate(${x} ${y}) scale(${s} ${Math.abs(s)})`}>
    <path d="M0 42Q25 15 58 20L94 3M41 19L76 32M20 27L33 2" stroke="#864043" strokeWidth="4.5" strokeLinecap="round" fill="none"/>
    {[[23,27],[32,7],[41,20],[59,14],[81,8],[71,28],[52,26]].map(([u,v],i)=><Flower key={i} x={u} y={v} s={i%2?1.7:1.25} c={i%2?c:'#ffe3e6'}/>)}
  </g>
}

function Water({y,sea}:{y:number;sea:string}){
  return <>
    <path d={`M-140 ${y}H140V140H-140Z`} fill={sea}/>
    <g stroke={light} strokeOpacity=".69" strokeLinecap="round" strokeWidth="1.5">
      {count(22).map(i=><path key={i} d={`M${-127+(i*73)%248} ${y+3+(i*13)%36}h${3+i%7}`}/>)}
    </g>
  </>
}

function Destination({m,lit,sea}:{m:number;lit:boolean;sea:string}){
  switch(m){
    case 1: return <>
      <path d="M-140 66Q-108 58-42 88Q-15 100 31 88Q108 60 140 79V140H-140Z" fill="#c1e2f1"/>
      <path d="M-125 44L107 98L140 81V125H-140Z" fill="#89a1b6"/>
      <path d="M-130 42L120 100" stroke={snow} strokeWidth="5"/>
      <g transform="rotate(13 -36 62)"><Carriage x={-36} y={62} s={1.04} c="#d95644"/></g>
      <Pine x={-88} y={80} s={1.52} frost/><Pine x={91} y={88} s={1.4} frost/>
      <path d="M-140 71Q-37 105 32 95T140 72V135H-140Z" fill="#fffaf2"/>
      <Pine x={73} y={94} s={.8} frost/>
    </>
    case 2: return <>
      <Water y={73} sea={sea}/>
      <path d="M-86 90Q0-5 86 90H63Q0 22-63 90Z" fill="#bd4635"/>
      <path d="M-81 81Q0-9 81 81M-75 63V81M-50 45V62M-25 35V51M0 30V47M25 35V51M50 45V62M75 63V81" stroke="#c83e36" strokeWidth="3.6" fill="none"/>
      <path d="M-81 80Q0-10 81 80" stroke={glow} strokeWidth="1.7" fill="none"/>
      <PinkBranch x={-119} y={7} s={1.1} c="#ff6588"/><PinkBranch x={114} y={13} s={-.72}/>
    </>
    case 3: return <>
      <RoundTree x={-86} y={95} s={1.45} a="#ed8292" b="#ffccd0"/>
      <RoundTree x={83} y={74} s={1.15} a="#c85479" b="#ff9fc2"/>
      <path d="M-123 81H124" stroke="#663944" strokeWidth="5"/>
      <g transform="translate(3 79)">
        <Carriage x={0} y={0} s={1.24} c={fern}/>
        <Carriage x={0} y={-21} s={1.24} c={fern}/>
        <path d="M-8-52L-19-71M-60-71H49" stroke={navy} strokeWidth="1.5" fill="none"/>
      </g>
      <PinkBranch x={-112} y={9} s={.93}/><PinkBranch x={110} y={15} s={-.87}/>
    </>
    case 4: return <>
      {['#f37976','#ffcb62','#91d080','#62b9d8','#9276cc'].map((color,i)=>
        <path key={i} d={`M-40 72A${52-i*3} ${52-i*3} 0 0 1 ${64-i*6} 72`} fill="none" stroke={color} strokeWidth="3.7" transform={`translate(${3*i} 0)`}/>)}
      <Cloud x={-44} y={67} s={1.1}/><Cloud x={62} y={68} s={1.2}/>
      {[-83,-21,52].map((x,i)=><g key={x} transform={`translate(${x} ${66+i*5})`}>
        <path d="M-31 45V0H31V45Z" fill={['#ffcca5','#f6e19b','#97d7ce'][i]}/>
        <path d="M-25 17H25V45H-25Z" fill={lit?glow:navy}/>
        {count(7).map(j=><path key={j} transform={'translate('+(-31+j*9)+' 0)'} d="M0 0H9V11Q4 17 0 11Z" fill={j%2?paper:coral}/>)}
      </g>)}
    </>
    case 5:return <>
      <path d="M-132 84Q-62 41 15 77T132 65V135H-132Z" fill="#baca62"/>
      <path d="M-6 81L2 48H16L21 81Z" fill={paper}/>
      <path d="M-3 52L9 39L21 52Z" fill="#c35b3c"/>
      <g transform="translate(9 48) rotate(-18)" stroke="#6e3e45" strokeWidth="1.4">
        {count(4).map(i=><path key={i} d="M0 0V-27H6V-7H0" fill={snow} transform={`rotate(${i*90})`}/>)}
        <circle r="4" fill={glow}/>
      </g>
      {[-1,1].map(d=><g key={d} transform={`scale(${d} 1)`}>
        <path d="M99 0Q74 16 25 9" stroke={fern} strokeWidth="7" fill="none"/>
        {count(7).map(i=><g key={i} transform={`translate(${31+i*10} 13)`}>
          {count(3+(i*3)%7).map(j=><ellipse key={j} cx={j%2?1.8:-1.8} cy={j*5} rx={6-j*.42} ry="4.8" fill={['#7750ad','#9b6cc9','#c091ef','#e6adff'][Math.min(3,Math.floor(j*.51))]}/>)}
        </g>)}
      </g>)}
    </>
    case 6:return <>
      <Water y={63} sea={sea}/>
      <path d="M-119 6Q-90 23-33 20M-95 10Q-73 25-80 69M-47 20Q-27 49-31 60M-71 18Q-49 25-60 54" fill="none" stroke="#558c5b" strokeWidth="2.3"/>
      {count(6).map(i=><g key={i} transform={`translate(${-82+i*10} ${29+i%2*8})`}>
        <path d="M0 0Q-10 10-2 24Q2 15 0 0" fill="#8db635"/>
      </g>)}
      <g transform="translate(12 70)">
        <path d="M-23-7Q-24-31-6-32Q9-32 12-6Z" fill="#d48b40"/>
        <path d="M-15-6Q-17-30-3-30T13-6Z" fill="#874c29"/>
        <path d="M-34-10Q5-5 35-10L24 1H-23Z" fill="#a45134"/>
        <path d="M-32-10Q5-6 32-10" fill="none" stroke={glow} strokeWidth="2"/>
      </g>
      {[-99,-37,31,81].map((x,i)=><g key={x} transform={`translate(${x} ${83+i%2*14})`}>
        <ellipse rx="25" ry="6" fill="#598f46"/>
        <path d="M0-2Q-13-9 0-27Q13-9 0-2" fill="#f988aa"/>
        <path d="M0-2Q-18-1-19-15Q-6-15 0-2Q6-15 19-15Q18-1 0-2" fill="#ffcadf"/>
      </g>)}
    </>
    case 7:return <>
      {count(14).map(i=><g key={i} transform={`translate(${-108+i*16} ${50+(i*17)%22})`}>
        <rect width="14" height="33" fill={i%2?'#5886a5':'#839fb5'}/>
        <path d="M4 5V20M9 5V20" stroke={lit?glow:paper} strokeDasharray="2 4" strokeWidth="2.6"/>
      </g>)}
      <Water y={74} sea={sea}/>
      <Ferry x={-8} y={75} s={1.12}/>
      <path d="M-67 35q7-5 11 2q4-7 10-2M30 30q7-5 11 2q4-7 10-2" stroke={snow} fill="none" strokeWidth="2.7" strokeLinecap="round"/>
    </>
    case 8:return <>
      <Water y={59} sea={sea}/>
      <path d="M-11 67H16L11 25H-6Z" fill={snow}/>
      <path d="M-8 38H13L14 48H-9ZM-14 27L2 15L19 27Z" fill="#cf5634"/>
      <path d="M-4 27H10V36H-4Z" fill={glow} stroke={brown}/>
      <path d="M-141 83Q4 95 30 63Q68 58 132 88V121H-141Z" fill="#ffe196"/>
      {[-81,74].map((x,i)=><g key={x} transform={`translate(${x} ${84-i*11}) rotate(-10)`}>
        <path d="M0-35V13" stroke={brown} strokeWidth="3"/>
        <path d="M-34-26Q-1-57 34-26Z" fill={i?coral:'#4abbab'}/>
        <path d="M-17-26Q-1-57 17-26Z" fill={snow}/>
      </g>)}
    </>
    case 9:return <>
      <Water y={69} sea={sea}/>
      <g transform="translate(-7 73)">
        <path d="M0-49V-6M18-38V-6" stroke={brown} strokeWidth="1.7"/>
        <path d="M-2-47Q-19-39-23-14L-2-12ZM16-36Q5-28 3-12L16-11Z" fill="#dc4c35"/>
        <path d="M-36-9Q0-4 34-9L24 0H-24Z" fill="#794142"/>
        <path d="M-12 5H12M-7 10H10M-3 15H4" stroke={light} strokeWidth="2"/>
      </g>
      <RoundTree x={91} y={77} s={1.08} a="#e19442" b={glow}/>
    </>
    case 10:return <>
      <RoundTree x={-68} y={92} s={1.48} a="#c74b34" b="#ff7938"/>
      <RoundTree x={68} y={91} s={1.38} a="#cf542d" b="#ffb83f"/>
      <Cottage x={-5} y={79} s={1.51} frost={false} lit={lit}/>
      <Cottage x={29} y={83} s={.85} frost={false} lit={lit}/>
      <path d="M-130 89Q-70 65 0 91Q81 64 130 87V129H-130Z" fill="#ec9039"/>
      <path d="M-7 78Q-28 91-2 98T3 129H22Q45 107 7 98T0 78" fill="#ffdf8c"/>
    </>
    case 11:return <>
      <path d="M-117 80L-96 45H96L117 80V120H-117Z" fill="#d68e3c"/>
      <path d="M-140 76H140" stroke="#995550" strokeWidth="9"/>
      <Carriage x={-60} y={69} s={1.12} c="#bd3e33"/><Carriage x={-10} y={69} s={1.12} c="#317b68"/><Carriage x={40} y={69} s={1.12} c="#bd3e33"/>
      <RoundTree x={-87} y={88} s={1.48} a="#f7aa21" b="#ffe65f"/>
      <RoundTree x={85} y={88} s={1.28} a="#ef951d" b="#ffde39"/>
    </>
    case 12:return <>
      <path d="M-132 90Q-69 39 35 78T135 62V140H-132Z" fill="#d3e5ff"/>
      <Cottage x={68} y={84} s={1.15} frost lit/>
      <Pine x={-76} y={86} s={1.22} frost/><Pine x={-54} y={103} s={1.26} frost/>
      <Pine x={42} y={94} frost/><Pine x={94} y={72} s={1.2} frost/>
      <path d="M-130 62L130 2M9 31V44" stroke={navy} strokeWidth="2.6" fill="none"/>
      <Carriage x={9} y={62} s={.85} c="#d34b4a"/>
      <path d="M-130 85Q-76 71 0 97T130 78V141H-130Z" fill={snow}/>
    </>
  }
}

function HolidayView({info}:{info:DayArt}){
  const key=info.holidays[0]
  if(info.holidays.includes('easter'))return <g>
    <path d="M-140 48Q0 70 140 47V133H-140Z" fill="#94cf70"/>
    {[-65,-39,-12,14,37,60].map((x,i)=><g key={i} transform={`translate(${x} ${62+i%2*9})`}>
      <path d="M0-17C-10-17-17 10 0 10C17 10 10-17 0-17" fill={['#ff87ac','#ffc354','#9b7bdb'][i%3]}/>
      <path d="M-9-4L-4-8L0-4L4-8L9-4M-10 2H10" fill="none" stroke={snow} strokeWidth="2.6"/>
      <Flower x={-8} y={11} c={snow}/>
    </g>)}
  </g>
  switch(key){
    case 'lantern':return <>
      <rect x="-140" y="7" width="280" height="126" fill="#1a1754" opacity=".42"/>
      {[-67,-37,-7,25,58].map((x,i)=><g key={i} transform={`translate(${x} ${47+i%2*18}) scale(${i%2?.8:.6})`}>
        <circle r="23" fill={glow} opacity=".16"/>
        <path d="M-8 10L-14-8Q-13-16 0-15Q13-16 14-8L8 10Z" fill="#ff6d34"/>
        <path d="M-6 10L-8-5Q0-17 8-5L6 10Z" fill={glow}/>
        <ellipse rx="8" ry="2" cy="10" fill={light}/>
      </g>)}
    </>
    case 'dragon':return <>
      <Water y={41} sea="#34989e"/>
      <g transform="translate(0 72)">
        <path d="M-76-24Q-64-9-44-12H45Q54-11 56-30H66Q67 1 47 2H-45Q-66 3-76-24Z" fill="#dc5036" stroke={brown} strokeWidth="1.7"/>
        <path d="M-75-24Q-64-9-44-12H45Q54-11 56-30" stroke={glow} strokeWidth="3.4" fill="none"/>
        <path d="M51-18L43-26L51-31L39-42L58-39L66-36L77-33V-27L59-26Z" fill="#62bd66" stroke={brown} strokeWidth="1.6"/>
        <circle cx="61" cy="-33" r="3.5" fill={snow}/><circle cx="62" cy="-33" r="2" fill={navy}/>
        {[-45,-23,-1,21].map(x=><g key={x} transform={`translate(${x} -20)`}>
          <circle r="7" fill={snow}/><ellipse rx="2.1" ry="6.7" cx="-2" cy="-8" fill={snow}/><ellipse rx="1.9" ry="6" cx="2" cy="-8" fill={snow}/>
          <circle r="1.1" cx="3" cy="-1" fill={navy}/>
          <path d="M-5 3L10 26" stroke={glow} strokeWidth="2.8"/>
        </g>)}
      </g>
      <path d="M-80 76H-42M-14 77H18M37 74H63" stroke={snow} strokeWidth="2"/>
    </>
    case 'midautumn':return <>
      <path d="M-140 8H140V131H-140Z" fill="#15104a" opacity=".40"/>
      <circle cy="54" r="29" fill="#ffe883" opacity=".42"/><circle cy="54" r="24" fill="#fff2a8"/>
      <path d="M-10 67Q-16 64-11 55Q-17 42-13 42Q-10 41-6 53Q-8 36-3 38Q1 39 0 53Q4 52 5 58Q13 58 13 67Z" fill="#f8bb60"/>
      <path d="M-59 72Q-43 70-36 65Q-31 59-20 65Q-14 71 4 72ZM14 48Q23 38 30 43T46 48Z" fill={snow}/>
    </>
    case 'christmas':case 'eve':case 'boxing':return <g>
      <Pine x={0} y={89} s={1.33} frost/>
      <path d="M0 20L3 26L10 27L5 32L6 39L0 35L-6 39L-5 32L-10 27L-3 26Z" fill="#fff27b" stroke="#e57d31"/>
      {[[-4,45],[3,48],[-9,57],[4,60],[12,64],[-14,71],[0,72],[15,74]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="3.1" fill={i%2?glow:coral}/>)}
    </g>
    case 'halloween':return <g>
      <path d="M-140 8H140V131H-140Z" fill="#34114d" opacity=".35"/>
      <circle cx="-34" cy="39" r="15" fill="#ffe08a"/>
      {[-34,-5,28].map((x,i)=><path key={x} transform={`translate(${x} ${39+i%2*10}) scale(${1-i*.16})`} d="M0 5Q-4 1-7 5Q-8-1-15 1Q-10-10-4-5L-3-8L0-5L3-8L4-5Q10-10 15 1Q8-1 7 5Q4 1 0 5Z" fill="#241739"/>)}
      {[-60,39,57].map((x,i)=><g key={x} transform={`translate(${x} ${66+i*3})`}>
        <ellipse rx="11" ry="9" fill="#ff8b36" stroke="#973d36"/>
        <path d="M0-9L2-14" stroke={fern} strokeWidth="3"/>
        <path d="M-7 0L-4-5L-2 0ZM7 0L4-5L2 0ZM-5 2Q0 8 5 2Z" fill="#40204e"/>
      </g>)}
    </g>
    case 'valentines':return <g>
      {[-37,-18,0,18,37].map((x,i)=><g key={x} transform={`translate(${x} ${54+i%2*16})`}>
        <path d="M0 7Q2 16 7 18" stroke={light} strokeWidth="1" fill="none"/>
        <path d="M0 9Q-17-2-7-8Q-3-10 0-5Q3-10 7-8Q17-2 0 9Z" fill={i%2?peach:'#f02d68'} stroke={snow} strokeWidth="1.1"/>
      </g>)}
    </g>
    default:return null
  }
}

export function CabinView({info,sky,id}:{info:DayArt;sky:Sky;id:string}){
  const [hi,lo,back,mid,near,sea]=skyColors(sky,info)
  const {month:m,seed,holidays:[key]}=info
  const lit=sky==='night'||sky==='dusk'
  const moon=sky==='night'||m===9||key==='midautumn'||key==='halloween'||key==='qixi'
  const moonRadius=key==='midautumn'?19:13
  const snowy=m===12||m===1
  const autumn=m===10||m===11
  const blossoms=m===2||m===3||m===5
  return <g>
    <defs><linearGradient id={id+'sky'} x2="0" y2="1">
      <stop stopColor={hi}/><stop offset=".76" stopColor={lo}/>
    </linearGradient></defs>
    <rect x="-138" y="6" width="276" height="126" fill={'url(#'+id+'sky)'}/>
    {key!=='midautumn'&&key!=='halloween'&&<circle cx={m===4||m===10?-34:48} cy={lit||sky==='dawn'?43:37} r={moonRadius+7} fill={light} opacity=".21"/>}
    {key!=='midautumn'&&key!=='halloween'&&<circle cx={m===4||m===10?-34:48} cy={lit||sky==='dawn'?43:37} r={moonRadius} fill={moon?snow:'#ffe379'}/>}
    {(moon||lit)?count(12).map(i=><Glint key={i} x={(seed+i*31)%191-95} y={15+(seed+i*7)%36} r={i%2?1.4:2.4}/>)
      :<><Cloud x={-53} y={40} s={.65}/><Cloud x={55} y={51} s={.55}/></>}
    <path d="M-140 48Q-114 27-91 44Q-76 39-43 60L-10 48L9 58L38 49L55 52Q68 34 92 47Q124 57 138 42V130H-140Z" fill={back}/>
    <path d="M-135 68Q-81 40-25 71T135 58V130H-135Z" fill={autumn?'#d87c49':mid}/>
    <path d="M-135 83Q-75 60-2 81Q67 97 135 64V130H-135Z" fill={autumn?'#cc692d':near}/>
    <Destination m={m} sea={sea} lit={lit}/>
    <HolidayView info={info}/>
    {sky!=='day'&&<path d="M-140 34H140V140H-140Z" fill={{dawn:'#ffe2ad',dusk:'#6b2859',night:'#1f1845'}[sky]} opacity={sky==='night'?.31:.13}/>}
    {(key==='newyear'||key==='countdown'||key==='national'||key==='handover'||key==='lunar')&&<>
      <Firework x={-73} y={44} color="#ff5953"/><Firework x={23} y={33} color={glow} s={.77}/></>}
    {key==='qixi'&&<><path d="M-82 14Q-30 74 73 20" stroke={light} strokeDasharray="3 5" strokeWidth="2" fill="none"/><Glint x={-39} y={40} r={7}/><Glint x={30} y={39} r={9}/></>}
    {m===4?<g stroke={snow} strokeLinecap="round" strokeWidth="1.5" opacity=".6">
      {count(24).map(i=><path key={i} d={`M${(i*77+seed)%228-114} ${15+(i*17+seed)%74}l-2 7`}/>)}
    </g>:<g className="window-flake">
      {count(snowy?27:blossoms||autumn?15:9).map(i=>{
        const x=(seed*7+37*i)%228-114, y=14+(seed*11+i*17)%95
        return snowy?<circle key={i} cx={x} cy={y} r={i%3*.75+.86} fill={snow}/>:
          blossoms||autumn?<ellipse key={i} cx={x} cy={y} rx="3.4" ry="1.9" transform={`rotate(${i*49} ${x} ${y})`} fill={autumn?i%2?glow:coral:m===5?'#f6dcff':i%2?peach:'#fff0f5'}/>:
            <Glint key={i} x={x} y={y} r={2}/>
      })}
    </g>}
    <path d="M-133 8H-104L-43 123H-65ZM10 8H17L74 123H69Z" fill="white" opacity=".12"/>
  </g>
}
