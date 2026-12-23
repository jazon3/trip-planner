import type { Sky, Kind } from './art'
import type { DayArt, Holiday } from './seasonal/source/art.mjs'
import { dailyArt } from './seasonal/source/daily.mjs'
import { festivalArt } from './seasonal/source/festivals.mjs'
import { Flower, Glint, brass, coral, ink, paper, pen } from './stationery'

// Seasonal light washes over the original time-of-day palette. The city,
// routes, vehicles, people and wardrobe stay separate from these layers.
const paints = [
  // Zenith, haze, distant hill, water, field, tree, grass, shadow
  ['#8dbbe4','#e9f7ff','#aec6d9','#88bdd9','#c6dceb','#76a9ae','#edf6fa','#48778c'],
  ['#f79d99','#ffe5c2','#cc93a2','#7ca9ba','#f6b39b','#d44f69','#a9b86b','#8d4859'],
  ['#ffbecd','#ffe3dc','#d5a7bc','#84c5cd','#ffd2cf','#fc8da9','#b9d17e','#bd647d'],
  ['#71b6c0','#cff1e4','#7cb3b3','#589eb3','#8cd1a6','#55ae77','#93c781','#2b7764'],
  ['#b3a7ed','#f0ddff','#a5a6c8','#72adc6','#d8bbf9','#9681cd','#aacd70','#725293'],
  ['#88d8cb','#faf6c5','#8ebea1','#51b6a8','#dbec88','#8acb57','#80c064','#357755'],
  ['#32bde7','#8aebfb','#78b7b5','#19b8c8','#bbdf76','#409961','#9ad163','#237366'],
  ['#ff9880','#ffdc99','#d48f80','#6bafbc','#ffcf77','#6daa62','#debd6f','#467969'],
  ['#575cad','#c4b6e6','#9880b2','#6a86bb','#f3cb72','#a8a348','#e1a952','#68544d'],
  ['#ff965c','#ffe3a1','#d28869','#6595b6','#ffb354','#e35b35','#e6a354','#9c383e'],
  ['#77b6bc','#ffdfad','#bba07c','#71a1ae','#ffd965','#ec9f31','#daa248','#a16535'],
  ['#526daf','#c4dafc','#909cc7','#587db1','#adceda','#509088','#f4f7f7','#2c546e'],
]
const gold='#ffc64a', white='#fffae9', jade='#5caa72'
const mix=(a:string,b:string,v:number)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-v)+parseInt(b.slice(i,i+2),16)*v).toString(16).padStart(2,'0')).join('')
const row=(n:number)=>Array.from({length:n},(_,i)=>i)
const evening:Holiday[]=['lantern','qixi','midautumn','halloween','countdown','newyear','eve']
type Hues=Record<'top'|'middle'|'base'|'sun'|'far'|'bay'|'farm'|'leaf'|'grass'|'shade',string>
export function vistaColors<T extends Hues>(original:T,sky:Sky,info?:DayArt):T {
  if(!info) return original
  const p={...original}, event=info.holidays[0], blue=evening.includes(event)
  const [top,middle,far,bay,farm,leaf,grass,shade]=paints[info.month-1]
  const weight={day:.94,dawn:.49,dusk:.44,night:.19}[sky]
  const t={day:1,dawn:.88,dusk:.66,night:.39}[sky]
  p.top=mix(p.top,blue?'#40306c':top,weight)
  p.middle=mix(p.middle,blue?'#9471a2':middle,weight)
  p.far=mix(p.far,far,weight)
  p.bay=mix(p.bay,blue?'#4d5586':bay,weight)
  p.farm=mix(p.farm,farm,t)
  p.leaf=mix(p.leaf,leaf,t)
  p.grass=mix(p.grass,grass,t)
  p.shade=mix(p.shade,shade,t)
  if(blue) {
    p.base=mix(p.base,'#fbb692',weight*.60)
    p.sun='#ffefb4'
  }
  return p
}
type Props={kind:Kind;sky:Sky;info:DayArt;train:boolean}
const twig='#704235',line={strokeLinecap:'round',strokeLinejoin:'round'} as const
function Foliage({m,i}:{m:number;i:number}) {
  const light=i%2===0
  switch(m) {
    case 1:case 12:return <>
      <path d="M-17-2Q-5-4 11 1" stroke={twig} strokeWidth="2.1"/>
      <path d="M-16-5l5 6M-15 3l7-2M-11-7l5 7M-10 5l8-5M-5-8l4 8M-4 7l8-7M0-7l6 8M4 7l8-6M7-5l4 6M10 6l6-5M14-2l4 3" stroke={light?'#376a5c':'#42837a'} strokeWidth="3.5"/>
      <path d="M-12-5Q-9-10-6-6Q-3-10 0-6Q3-8 7-3" stroke="#fbfaff" strokeWidth="4.6" fill="none"/>
      {(i%3===0||m===12)&&<g stroke="#973349" strokeWidth=".55" fill="#ef644a"><circle r="3" cy="2"/><circle cx="5" cy="5" r="3"/><circle cx="-1" cy="7" r="3"/><path d="M-1.5 1h.6M4 4h.6M-2 6h.6" stroke={white} strokeWidth="1.6"/></g>}
    </>
    case 2:case 3:return <>
      <path d="M0 0Q-14-2-14-9Q-1-11 0 0" fill="#619465"/>
      <Flower x={8} y={-4} s={1.3} c={m===2?'#d92d50':'#ef6c97'}/>
      <Flower x={7} y={-5.3} s={1.24} c={m===2?'#ff6380':'#ff9fb7'}/>
      <Flower x={-4} y={2.5} s={1.48} c="#d65374"/>
      <Flower x={-4.5} y={1} s={1.44} c={light?'#ffd4cc':m===2?'#ff8ca1':'#fff2e7'}/>
      <circle cx="7" cy="6" r="3.3" fill="#ff9b9b" stroke="#c14b60" strokeWidth=".7"/>
    </>
    case 5:return <>
      <path d="M0 0Q2 13 0 24" stroke="#667247" strokeWidth="1.8"/>
      {row(5).map(n=><g key={n} transform={`translate(${n%2?1:-1} ${n*5}) scale(${1-n*.12})`}>
        <ellipse rx="4" ry="6.3" transform="translate(-2 0) rotate(30)" fill="#7150a1"/>
        <ellipse rx="4" ry="6.3" transform="translate(2 0) rotate(-25)" fill="#af86e6"/>
        <ellipse cy="-2" rx="5.4" ry="3" fill={n%2?'#d3a8fc':'#f0d4ff'}/>
      </g>)}
    </>
    case 6:return <g>
      <path d="M0-6Q5 10 0 32" fill="none" stroke="#55784c" strokeWidth="1.3"/>
      {row(4).map(n=><path key={n} transform={`translate(${n===0?1:2} ${n*6}) scale(${n%2?-1:1} 1)`} d="M0 0Q-11 4-7 18Q-5 13 0 0" fill={light?'#619f49':'#a4c833'} stroke="#467642" strokeWidth=".65"/>)}
    </g>
    case 7:case 8:return <>
      <path d="M-21 2Q-3-12 20-2L29 5L18 2L20 6L12 3L13 8L5 3L6 9L-3 5L-1 10L-9 6L-10 10Z" fill={light?'#328466':'#6cb85e'} stroke="#2d7254" strokeWidth=".8"/>
      <path d="M-20 2Q-3-3 19 1" fill="none" stroke="#b0d866" strokeWidth="1.55"/>
      {i%3===1&&<g><Flower x={-3} y={5.5} s={1.64} c={m===7?'#fff4d2':'#ff6a65'} middle={m===7?'#ffb75b':'#e33b41'}/><path d="M-3 6l-6 8" stroke={gold} strokeWidth="2.1"/><circle cx="-9" cy="14" r="2" fill={gold}/></g>}
    </>
    case 10:return <g transform="rotate(170)">
      <path d="M0 8L-10 9L-8 5L-15-1L-8-2L-9-6L-4-3L-6-12L-3-10L0-17L4-10L7-12L5-3L11-7L10-2L15-2L9 6L11 9Z" fill={light?'#ff8c29':'#ec4b2b'} stroke="#b13829" strokeWidth="1.15"/>
      <path d="M0 13V-8M-9 1L0 6L8 0" stroke="#b6422b" fill="none" strokeWidth="1.1"/>
    </g>
    case 11:return <g>
      <path d="M0 13V-3" stroke="#af6122" strokeWidth="1.9"/>
      <path d="M0 6L-14 14Q-11 25-2 22L0 16L2 22Q12 24 14 14Z" fill={light?'#ffe255':'#ffb328'} stroke="#ce7a24" strokeWidth="1.1"/>
      <path d="M-8 16L0 7L7 17" stroke="#e59325" fill="none" strokeWidth="1"/>
    </g>
    default:return <>
      <path d="M0 0Q-12-3-17 9Q-5 14 0 0M0 0Q7-8 16 0Q12 11 0 0" fill={light?'#6ebb5c':'#398564'} stroke="#397557" strokeWidth=".8"/>
      <path d="M-11 7L0 0L11 2" stroke="#bada7f" strokeWidth="1.2" fill="none"/>
      {m===9?<>{[[-4,2],[4,9],[8,2]].map(([x,y],n)=><Flower key={n} x={x} y={y} s={.85} c={n?'#ffad30':'#ffda49'} middle="#f07424"/>)}</>:<><Flower x={-1} y={3} s={1} c={white}/><path d="M-12 11q-6 9 0 9t0-9" fill="#b7e7f2" stroke="#558ab4" strokeWidth=".85"/></>}
    </>
  }
}
function Branch({m}:{m:number}){
  const hanging=m===5||m===6||m===11
  return <g {...line}>
    <path d="M14 4Q-36 18-67-12M-16 8Q-27 20-60 23M-40 5L-80 3L-93-2" stroke={twig} fill="none" strokeWidth="5.7"/>
    <path d="M4 3Q-30 13-65-12M-17 7Q-33 19-59 21" stroke="#ba8455" fill="none" strokeWidth="1.7"/>
    {[[-86,1,.74],[-69,8,.90],[-50,0,.91],[-47,21,.68],[-25,14,1.08],[-8,20,.92],[-22,-1,.9],[1,0,.92]].map(([x,y,s],i)=>
      <g key={i} transform={`translate(${x} ${y}) rotate(${hanging?8+i*3:(i*67)%112-54}) scale(${s})`}><Foliage m={m} i={i}/></g>)}
    {hanging&&<g fill={m===11?'#dfa033':jade}><path d="M-91-3Q-79 13-58 2Q-47 17-29 7Q-10 23 5 10V-6Z"/></g>}
  </g>
}
function Lantern({x,y,s=1,sun=false}:{x:number;y:number;s?:number;sun?:boolean}){
  return <g transform={`translate(${x} ${y}) scale(${s})`} {...pen}>
    <path d="M0-94V12" strokeWidth="1.4"/>
    <circle cy="1" r="16" fill="#ffce49" opacity=".2" stroke="none"/>
    <path d="M-5-10Q-18 0-5 10H5Q18 0 5-10Z" fill={sun?gold:'#e84033'}/>
    <ellipse rx="6" ry="10" fill={sun?'#ffe683':'#ff7243'} stroke="#ffbf52" strokeWidth="1"/>
    <path d="M-4-6L-5-3" stroke={paper} strokeWidth="2.4"/>
    <path d="M-6-12H6V-9H-6ZM-6 9H6V12H-6Z" fill={brass} strokeWidth="1.1"/>
    <path d="M0 12L2 21H-2Z" fill="#f74939" stroke="#ce3637"/>
  </g>
}
function Burst({x,y,c,s=1}:{x:number;y:number;c:string;s?:number}){
  return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
    <circle r="19" fill={c} opacity=".2"/>
    {row(14).map(i=><g key={i} transform={`rotate(${i*360/14})`}>
      <path d={i%2?'M0-5V-12':'M0-9Q-1-16 0-20'} stroke={i%2?paper:c} strokeWidth="2.4"/>
      <circle cy={i%2?-16:-25} r="1.42" fill={i%2?gold:white}/>
    </g>)}
    <Glint x={0} y={0} r={5}/>
  </g>
}
function Ribbon({mode}:{mode:'lamp'|'flags'|'baubles'|'hearts'}){
  return <g {...line}>
    <path d="M173-6Q229 30 288-6" stroke={ink} strokeWidth="1.6" fill="none"/>
    {[192,208,224,240,256,272].map((x,i)=>{
      const y=12-(x-230)**2*.0055
      const fill=[coral,gold,'#40a589','#ff7798'][i%4]
      return <g key={x} transform={`translate(${x} ${y}) rotate(${(230-x)*.50})`}>
        {mode==='flags'?<path d="M-7 0H7L0 13Z" fill={fill} stroke={ink} strokeWidth="1"/>:
         mode==='hearts'?<path d="M0 13Q-12 5-5 1Q-2-1 0 3Q4-2 7 3Q9 7 0 13Z" fill={i%2?'#ffacc1':'#ff5164'} stroke="#9b343f" strokeWidth="1"/>:
         <><path d="M0 0V5" stroke={ink} strokeWidth="1.4"/><circle cy="8" r={mode==='lamp'?3:5.7} fill={mode==='lamp'?paper:fill} stroke={ink} strokeWidth="1.3"/><circle cy="7" cx="-1" r="1.5" fill={white}/></>}
      </g>
    })}
  </g>
}
function FestiveSky({event,month,day,land,sky}:{event?:Holiday;month:number;day:number;land:boolean;sky:Sky}) {
  const diffuse=event==='midautumn'||event==='qixi'||month===9
  const offset=land?0:27
  if(event==='newyear'||event==='national'||event==='handover'||event==='countdown')
    return <><Burst x={216} y={32} c={event==='national'?'#ff5636':'#f9af5e'}/><Burst x={255} y={19} c={event==='handover'?'#fca4c8':'#ff8170'} s={.61}/><Burst x={57} y={30} c={gold} s={.78}/></>
  if(event==='lantern'||event==='lunar')return <><Lantern x={205} y={16} s={.87}/><Lantern x={245} y={26} sun={event==='lantern'}/><Lantern x={274} y={12} s={.59}/><Lantern x={82} y={32} s={.75}/><Lantern x={58} y={24}/></>
  if(event==='halloween')return <g fill="#3a2850">
    {[[222,30,1],[258,17,.69],[196,12,.52],[348,19,.82]].map(([x,y,s],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${i%2?12:-12}) scale(${s})`}>
      <path d="M-20-8Q-9-10-3-3L-4-8L0-5L4-8L3-3Q9-10 20-8Q15-5 15 2Q8-2 8 5Q2 2 0 8Q-2 2-8 5Q-8-2-15 2Q-15-5-20-8"/>
      <path d="M-2 0h1m2 0h1" stroke={gold} strokeWidth="1.8"/>
    </g>)}
  </g>
  if(event==='valentines'||event==='mother')return <Ribbon mode="hearts"/>
  if(event==='dragon'||event==='father'||event==='easter')return <Ribbon mode="flags"/>
  if(event==='christmas'||event==='eve'||event==='boxing')return <><Ribbon mode="baubles"/><Lantern x={359} y={27} s={.7}/></>
  if(diffuse) return <>
    {!land&&<g transform={`translate(224 ${sky==='dusk'?56:sky==='dawn'?52:29})`}>
      <circle r="25" fill="#fed783" opacity=".23"/><circle r="18" fill="#fff0af"/>
      <path d="M-28 11q2-5 8-3q4-7 10 0q6-2 9 3Z" fill={paper}/>
    </g>}
    {event==='midautumn'?<><Lantern x={187} y={23} s={.69}/><Lantern x={260} y={21} s={.8} sun/></>:
     <g transform={`translate(${land?224:275} 27)`}><path d="M-82 -24Q-47-2-22-5T31-24" stroke="#fffcc0" opacity=".7" strokeWidth="2.4" fill="none"/><Glint x={-49} y={-10} r={7}/><Glint x={-18} y={-4} r={5}/><Glint x={12} y={-12} r={8}/></g>}
  </>
  if(month===4||event==='leap')return <g fill="none" strokeWidth="4">
    {['#ff7f78','#ffcb63','#ffed99','#6ec58d','#63b5e3','#b095da'].map((fill,i)=>
      <path key={fill} d={`M${178+i*4} 52a${47-i*4} ${47-i*4} 0 0 1 ${94-i*8} 0`} stroke={fill}/>)}
  </g>
  if(month===5||month===6)return <g transform={`translate(${187+day%19} ${24+day%9}) rotate(-15)`} {...line}>
    {[-1,1].map(d=><g key={d} transform={`scale(${d} 1)`} stroke="#633d54" strokeWidth="1.15">
      {month===5?<><path d="M1 0Q6-14 14-10Q17 3 1 4Q10 1 10 9Q5 15 1 4" fill="#fc8fa2"/><circle cx="10" cy="-5" r="2" fill={white} stroke="none"/><path d="M0 0L4-8"/></>:
       <path d="M1 0Q16-14 19-7T1 1Q20 2 14 7Q8 9 1 1" fill="#dbfff0"/>}
    </g>)}
    <path d={month===5?"M0-2V6":"M0-3V14"} stroke="#6d4851" strokeWidth="3"/>
  </g>
  if(month===7)return <Ribbon mode="flags"/>
  if(month===8)return <g transform={`translate(${177+offset} 20) rotate(-17)`} {...line}>
    <path d="M0 8Q-9 22 7 21T15 36" fill="none" stroke={ink} strokeWidth="1.1"/>
    <path d="M-14-2L0-13L14-2L0 15Z" fill="#ffe576" stroke={ink} strokeWidth="1.4"/>
    <path d="M-13-2L0-12V14L13-2Z" fill="#ee6049"/><path d="M-6 17h9l-7 6h9" fill="none" stroke={coral} strokeWidth="2.3"/>
  </g>
  if(month===12)return <Ribbon mode="lamp"/>
  if(month===2)return <Lantern x={267} y={21} s={.84}/>
  return null
}

function Weather({info}:{info:DayArt}){
  const m=info.month, winter=m===1||m===12, rain=m===4
  return <g {...line}>
    {row(winter?63:rain?53:17).map(i=>{
      const n=(i*137+info.seed*23+i*i*17)%997
      const x=(n*41)%551-151,y=(n*67)%125
      const pos=`translate(${x} ${y}) rotate(${n%115-50}) scale(${.35+n%4*.11})`
      if(winter) return i%7===0?<path key={i} d="M-6 0H6M-3-5L3 5M-3 5L3-5" transform={pos} stroke={white} strokeWidth="2.15"/>:<circle key={i} cx={x} cy={y} r={.75+i%4*.35} fill={white}/>
      if(rain)return <path key={i} d={`M${x} ${y}l-1.3 5`} stroke={white} strokeWidth="1.15" opacity=".7"/>
      if(m===2||m===3) return <path key={i} d="M0 6Q-9-1-5-7L-1-5L3-8Q9-1 0 6Z" transform={pos} fill={i%2?white:'#ffa7ae'} stroke="#da6f81" strokeWidth="1.1"/>
      if(m===10||m===11)return <g key={i} transform={pos}><g transform="scale(.54)"><Foliage m={m} i={i}/></g></g>
      return <Glint key={i} x={x} y={y} r={1.4+n%3} c={i%2?white:'#ffe580'}/>
    })}
  </g>
}

// The screen crops the left edge on phones. A small seasonal keepsake
// travels next to the pals, made from the same private, fixed SVG paths as
// the daily stamp and holiday layers. No user-supplied markup is inserted.
function Souvenir({info}:{info:DayArt}) {
  const {holidays,object,theme}=info
  return holidays.length?holidays.map((key,i)=><g key={key} transform={`translate(${holidays.length===1?-25:i?-2:-36} ${holidays.length===1?-39:-30}) scale(${holidays.length===1?.25:.19})`} dangerouslySetInnerHTML={{__html:festivalArt(key)}}/>):
    <g transform="translate(-18 -33) scale(.36)" dangerouslySetInnerHTML={{__html:dailyArt(object,theme.accent,theme.light)}}/>
}

export function TrainStamp({info}:{info:DayArt}){
  return <g transform="translate(183 59) rotate(-4)" {...line}>
    <rect x="-23" y="-19" width="46" height="38" rx="7" fill={paper} stroke={ink} strokeWidth="1.6"/>
    <rect x="-20" y="-16" width="40" height="32" rx="5" fill={info.theme.light} stroke={info.theme.accent} strokeWidth="1.45" strokeDasharray="2.6 2.8"/>
    <g transform={`translate(0 ${info.holidays.length>1?8:14}) scale(${info.holidays.length>1?.54:.74})`}><Souvenir info={info}/></g>
  </g>
}
function Cargo({info,land}:{info:DayArt;land:boolean}) {
  const {theme}=info
  return <g transform={`translate(${land?187:203} ${land?119:111})`}>
    <ellipse cy={land?2:10} rx="31" ry="3.4" fill="#432e4a" opacity=".21"/>
    {land&&<path d="M-28-2Q-10-8 29-3L32 2Q-1 8-31 3Z" fill="#fff0c0" stroke="#935435" strokeWidth="1.1"/>}
    <Souvenir info={info}/>
    {!land&&<g {...pen} strokeWidth="1.3">
      <path d="M-28-1Q0 3 28-1Q24 10 13 10H-13Q-23 10-28-1Z" fill={theme.accent}/>
      <path d="M-27-1Q0 2 27-1L24 4Q0 6-24 4Z" fill={paper}/>
      <path d="M-32 8q3-3 8 0t8 0M16 10q3-3 8 0t8 0" stroke={white} strokeWidth="2.5" fill="none"/>
    </g>}
  </g>
}
export function Vista({info,kind,sky,train}:Props){
  const land=kind==='hills'||kind==='school'||kind==='travel'
  const event=info.holidays[0]
  return <>
    <g opacity={sky==='night'?.85:1}>
      <g transform="translate(403 0)"><Branch m={info.month}/></g>
      <g transform="translate(-4 0) scale(-1.2 1.04)"><Branch m={info.month}/></g>
      <Weather info={info}/>
      <g transform={train?'translate(2 -1) scale(.75 .65)':undefined}>
        <FestiveSky event={event} month={info.month} day={info.day} land={land} sky={sky}/>
      </g>
    </g>
    {!train&&<Cargo info={info} land={land}/>}
  </>
}
