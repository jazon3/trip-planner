import { useId, memo } from 'react'
import type { Sky } from './art'
import { Case, Cloud, Envelope, Glint, Stamp, brass, coral, ink, paper, pen } from './stationery'
const a = (n:number) => Array.from({length:n},(_,i)=>i)
function Lamp({x,y,s=1,glow}:{x:number;y:number;s?:number;glow:string}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r="79" fill={glow}/>
    <g {...pen} strokeWidth="2">
      <path d="M0-68V-19" fill="none" strokeWidth="3.6"/>
      <rect x="-5" y="-23.5" width="10" height="11" rx="3.8" fill="#dd9751"/>
      <circle r="10.5" cy="4" fill="#fff5a8"/>
      <path d="M-22 3C-17 0-21-19 0-19C21-19 17 0 22 3Q18 9 12 5Q6 10 0 5Q-6 10-12 5Q-18 9-22 3Z" fill={brass}/>
      <path d="M-11 3Q-11-13 0-16Q11-13 11 3Q5 7 0 3Q-5 7-11 3Z" fill="#ffe68a" stroke="#e79736" strokeWidth="1.1"/>
      <path d="M-15-3l2-5M-6-6l3-5" stroke={paper} strokeWidth="2.05"/>
    </g>
  </g>
}
function Vine({x,y,s=1}:{x:number;y:number;s?:number}) {
  return <g transform={`translate(${x} ${y}) scale(${s})`} {...pen}>
    <path d="M-2-20Q10-6-4 25T-7 63" fill="none" strokeWidth="2.2"/>
    {[[-1,49,20],[-5,32,-15],[1,19,25],[6,6,10],[5,-6,22]].map(([dx,dy,rot],i)=>
      <g key={i} transform={`translate(${dx} ${dy}) rotate(${rot}) scale(${i%2?-1:1} 1)`}>
        <path d="M-2 1Q17-7 18 19C15 13-5 16-2 1Z" fill={i%2?'#89a451':'#bdd366'}/>
        <path d="M-.6 1Q8 3 12 10" stroke="#4d7136" strokeWidth="1.35" fill="none"/>
      </g>)}
  </g>
}
function Snap({x,y,turn=0,kind='mountain'}:{x:number;y:number;turn?:number;kind?:'mountain'|'harbour'|'heart'}) {
  return <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <rect x="-19.5" y="-18" width="39" height="43" rx="1.45" fill="#774235" opacity=".65" transform="translate(2 2)"/>
    <rect x="-19.5" y="-18" width="39" height="43" rx="1.45" fill={paper} stroke={ink} strokeWidth="1.45"/>
    <g transform="scale(1.35)"><Stamp x={0} y={-.78} s={1} kind={kind}/></g>
    <path d="M-9 20l6 .5 2-2 4 2 6-.5" fill="none" stroke="#bc774f" strokeWidth="1.2" strokeLinecap="round"/>
    <circle cy="-17" r="3.6" fill={coral} stroke={ink} strokeWidth="1.1"/>
  </g>
}
function Curtain({d}: {d:number}) {
  return <g transform={`scale(${d} 1)`} {...pen}>
    <path d="M98-3H157L143 48L155 93L113 95L128 50Q110 35 98-3Z" fill="#e8a765"/>
    <path d="M98-3H149L140 49L146 93H121L128 50Q110 35 98-3Z" fill="#ffdfad" stroke="none"/>
    <path d="M112-1L132 46M130 2L135 47M145-2L139 48M133 54L123 92M137 53L139 90" stroke="#d49260" fill="none" strokeWidth="2.65"/>
    <path d="M124 46Q132 50 146 44L147 51Q138 57 125 53Z" fill="#cc7955"/>
    <path d="M116 92H154M104-2L109 17L118 32" fill="none" stroke="#fff0ce" strokeWidth="2.1"/>
  </g>
}
function Table() {
  return <g transform="translate(186 132)" {...pen} strokeWidth="1.9">
    <rect x="-8" width="16" height="50" fill="#a05b39"/>
    <rect x="-45" y="-4" width="90" height="10" rx="4.5" fill="#a45d39"/>
    <ellipse cy="-5" rx="45" ry="6.55" fill="#f7b965"/>
    <g transform="translate(-19 -6)">
      <path d="M10-18Q21-21 20-12Q19-5 10-6" fill="#ffdbaf"/>
      <path d="M-12-22H13V-5Q12 0 0 0T-12-5Z" fill="#fff1cd"/>
      <ellipse cy="-22" rx="12.5" ry="3.2" fill="#a05332" stroke="#e57759" strokeWidth="2.15"/>
      <path d="M-4-13Q-4-16-1-13T3-13Q7-13 6-10Q4-7 0-6Q-6-10-4-13" fill={coral} stroke="none"/>
      <path className="pp-steam" d="M-4-28C1-35-10-35-5-42M3-30Q7-33 3-37" stroke={paper} strokeWidth="2.8" strokeOpacity=".8" fill="none"/>
    </g>
    <g transform="translate(14 -35)">
      <path d="M-6 26H12M3 25V21Q25 16 16-9" fill="none" strokeWidth="3.8"/>
      <circle r="16.4" fill="#70b7bf"/>
      <path d="M-15-3Q-13-12-7-12L-4-9L0-11L2-7L-4-1L-6 6L-9 5L-8 0L-13-1ZM5 1L13-1Q17 9 5 14L3 7L0 5Z" fill="#f2d087" stroke="none"/>
      <path d="M-9 16L9-16" strokeWidth="1.6" fill="none" opacity=".42"/>
    </g>
  </g>
}

const outdoor={
  day:['#86ceeb','#fff2cf','#7dafa2','#9fc762','#58936a'],
  dawn:['#a9cee8','#ffe3bc','#b7a2b4','#e3bd85','#97a369'],
  dusk:['#b688bc','#ffbf88','#a66880','#846187','#684d72'],
  night:['#272653','#8179b1','#434c79','#313f69','#272d53']
}
export const Nook=memo(function Nook({sky='day'}:{sky?:Sky}) {
  const id='cabin'+useId().replace(/[^a-z0-9_]/gi,'')
  const [hi,lo,back,mid,near]=outdoor[sky], night=sky==='night'
  const upholstery=night?'#69849a':'#85b5a2', seam=night?'#475878':'#547d6c'
  return <svg className="pp-nook" width="810" height="170" viewBox="-405 0 810 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id={id+'sky'} x2="0" y2="1"><stop stopColor={hi}/><stop offset="1" stopColor={lo}/></linearGradient>
      <linearGradient id={id+'wall'} x2="0" y2="1"><stop stopColor={night?'#694044':'#b76a43'}/><stop offset="1" stopColor={night?'#a45943':'#d99356'}/></linearGradient>
      <radialGradient id={id+'glow'}><stop stopColor="#ffed8c" stopOpacity=".84"/><stop offset="1" stopColor="#ffe7a6" stopOpacity="0"/></radialGradient>
      <pattern id={id+'gingham'} width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
        <rect width="20" height="20" fill="#fff0d4"/><path d="M0 5H20" stroke={coral} strokeWidth="10" opacity=".61"/><path d="M5 0V20" stroke={coral} strokeWidth="10" opacity=".61"/>
      </pattern>
      <clipPath id={id+'view'}><rect x="-135" y="10" rx="23" width="270" height="84"/></clipPath>
    </defs>
    <rect x="-406" y="-1" width="812" height="172" fill={'url(#'+id+'wall)'}/>
    <g opacity=".58">
      {a(29).map(i=><g key={i} transform={'translate('+(-401+i*29)+' 0)'}>
        <path d="M0 0V172" stroke="#723c34" strokeWidth="2"/>
        <path d="M2.5 0V172" stroke="#ffe298" strokeWidth="1.8" opacity=".65"/>
        <path d={`M15 ${(i*37)%94}q-3 13 0 30m7-6v34`} stroke="#935237" strokeWidth="1.25" fill="none"/>
      </g>)}
    </g>
    <rect x="-144" y=".5" rx="29" width="288" height="104" fill="#f0af69" stroke={ink} strokeWidth="2.7"/>
    <g clipPath={'url(#'+id+'view)'}>
      <rect x="-136" y="8" width="272" height="90" fill={'url(#'+id+'sky)'}/>
      {night?<><circle cx="-78" cy="32" r="12" fill={paper}/><Glint x={89} y={27}/><Glint x={68} y={41} r={2.1}/><Glint x={-47} y={30} r={2.8}/>
        {a(20).map(i=><circle key={i} cx={(i*57+i*i*4)%228-113} cy={(i*23+i*i*5)%33+14} r=".8" fill={paper}/>)}
      </>:<><circle cx="-77" cy={sky==='day'?34:47} r="15" fill="#ffe686"/><Cloud x={60} y={38} s={.8}/><Cloud x={-53} y={46} s={.56}/></>}
      <path d="M-140 48Q-101 37-91 48Q-76 39-43 60Q-17 63 16 45Q34 31 55 52Q68 41 92 47Q124 57 138 42V96H-140Z" fill={back}/>
      <path d="M-135 64Q-81 44-25 67T135 58V96H-135Z" fill={mid}/>
      <path d="M-135 74Q-75 56-2 74Q67 87 135 64V96H-135Z" fill={near}/>
      {[-94,-78,76,89].map((x,i)=><g key={i} transform={'translate('+x+' '+(64+(i*5)%7)+')'}>
        <path d="M-7 0H7V9H-7Z" fill={paper}/><path d="M-9 0L-6-6H5L9 0Z" fill="#bf5d4c"/><path d="M-4 2v3m5-3v7" stroke={night?'#ffb955':'#638490'} strokeWidth="2.95"/>
      </g>)}
      <path d="M-89 73Q-64 76-87 84T-74 96H-55Q-84 88-74 83T-83 73Z" fill={lo}/>
      <path d="M-134 5H-97L-27 92H-56ZM46 3H65L135 89V97H117Z" fill="white" opacity=".15"/>
    </g>
    <rect x="-135" y="10" rx="23" width="270" height="84" fill="none" stroke={ink} strokeWidth="2.7"/>
    <path d="M-110 5H110" stroke="#ffeabd" strokeWidth="2.6" strokeLinecap="round"/>
    <Curtain d={-1}/><Curtain d={1}/>
    <Lamp x={-165} y={39} s={.91} glow={'url(#'+id+'glow)'}/>
    <Vine x={-221} y={4} s={1.16}/><Vine x={-263} y={-11} s={1.44}/>
    <Snap x={172} y={31} turn={-6} kind="harbour"/><Snap x={203} y={51} turn={11} kind="mountain"/>
    <Snap x={250} y={25} kind="heart" turn={-9}/>
    <Vine x={287} y={11} s={1.3}/>
    <path d="M-405 114H406V121H-405Z" fill="#75473c"/>
    <g {...pen} strokeWidth="2.2">
      <rect x="-258" y="89" width="394" height="67" rx="14" fill={upholstery}/>
      <path d="M-242 94H118" stroke="#d4e7ba" opacity=".8" strokeWidth="3.3"/>
      <path d="M-255 136H129" stroke={seam} strokeWidth="4"/>
      <rect x="-261" y="135" width="404" height="51" rx="12" fill={upholstery}/>
      <path d="M-249 139H127" stroke="#d0e2b5" strokeWidth="2.3"/>
      <path d="M-257 159H137" stroke={seam} strokeWidth="1.8"/>
      <g stroke={seam} strokeWidth="1.5" fill="none">
        {a(13).map(i=><path key={i} d={`M${-236+i*30} 91v43m0 2l-5 22v15`}/>)}
      </g>
      <path d="M82 91Q81 86 90 86H127Q139 87 137 105L132 132Q147 137 145 152V170H86L88 151L73 139L81 93Z" fill={'url(#'+id+'gingham)'} strokeWidth="1.45"/>
      <path d="M74 139Q111 127 132 132M88 151Q117 142 144 144M90 165H143" stroke="#9e4935" strokeWidth="1.4" fill="none" opacity=".57"/>
    </g>
    <ellipse cx="-144" cy="148" rx="57" ry="5.8" fill="#523034" opacity=".27"/>
    <Case x={-145} y={147} s={1.24}/>
    <Table/>
    <g transform="translate(-216 132) rotate(-16)"><Envelope s={1.18} winged={false}/></g>
    <g transform="translate(267 129) scale(.86)">
      <rect {...pen} x="-30" y="26" width="71" height="30" rx="3" fill="#c8804f"/><path d="M-27 32H38" stroke="#ffd289" strokeWidth="2.5"/>
      <path d="M-16 0H16L12 27H-12Z" {...pen} fill="#f1ab73"/>
      {[-2,-1,0,1,2].map(i=><path {...pen} key={i} transform={'rotate('+i*27+')'} d="M0-1Q-22-34 0-49Q18-40 0-1Z" fill={i%2?'#72a672':'#b1cb7b'}/>)}
      <rect {...pen} x="-19" y="-6" width="38" height="10" rx="3" fill="#fdcc88"/>
    </g>
  </svg>
})
