import {useId} from 'react'
import { BuddyG, scarfOf, type Pair } from './buddies'
import { Envelope, Glint, Stamp, brass, ink, paper, pen } from './stationery'

/* The 16 original slots fill bottom-up. Each idea keeps its own colour. */
const slots = [[160,162],[126,162],[194,162],[92,162],[228,162],[143,135],[177,135],[109,135],[211,135],[160,107.3],[126,107.3],[194,107.3],[92,107.3],[228,107.3],[143,79.5],[177,79.5]]
function Capsule({x,y,c,r=16.35,turn=0}:{x:number; y:number; c:string; r?:number;turn?:number}) {
  return <g transform={`translate(${x} ${y}) scale(${r/17})`}>
    <g transform={`rotate(${turn})`}>
      <circle r="17" fill="#fff4da"/>
      <path d="M-17 .2A17 17 0 0 1 17 .2Q0-3.9-17 .2Z" fill={c}/>
      <path d="M-16.8.2Q0-3.7 16.8.2" fill="none" stroke="#5f3d42" strokeWidth="1.5" strokeOpacity=".77"/>
      <path d="M-16 1.7Q0-1.8 16 1.7" fill="none" stroke="#fff" strokeWidth="1.25"/>
    </g>
    <path d="M12.4-11C20.7 9.4-3.1 19-14 9A16.9 16.9 0 0 0 12.4-11Z" fill="#8b4857" opacity=".19"/>
    <path d="M-12.2-5.6q1.6-4.4 6.4-6.5" fill="none" stroke="white" opacity=".81" strokeWidth="3.65" strokeLinecap="round"/>
    <circle cx="-.8" cy="-12.8" r="1.4" fill="#fff" opacity=".9"/>
    <circle r="16.8" fill="none" stroke="#694149" strokeWidth="1.55"/>
  </g>
}

function Crank() {
  return <g transform="translate(160 211)" {...pen}>
    <circle r="31" cy="3" fill="#754546" strokeWidth="2.3"/>
    <circle r="30" fill="#bf7144" strokeWidth="2.35"/>
    <g className="knob">
      <circle r="27" fill={brass} stroke="#8d4d2e" strokeWidth="1.6"/>
      <circle r="23.5" fill="#ffda78" stroke="#fff1ae" strokeWidth="1.8"/>
      <g fill="#d77b32" stroke="#a45a2c" strokeWidth="1.25">
        <path d="M-10.7 6C-6.5 1-5.9-3 0-3C5.9-3 6.5 1 10.7 6C16 13.2 7.9 17.4 3.8 15L0 14L-3.8 15C-7.9 17.4-16 13.2-10.7 6Z"/>
        {[-1,1].map(d=><g key={d} transform={'scale('+d+' 1)'}>
          <ellipse cx="6" cy="-10.2" rx="3.6" ry="5.1" transform="rotate(12 6 -10.2)"/>
          <ellipse cx="14.4" cy="-3.8" rx="3.1" ry="4.5" transform="rotate(26 14.4 -3.8)"/>
        </g>)}
      </g>
      <path d="M-18-15Q-15-19-8-21" fill="none" stroke="#ffefad" strokeWidth="2.2"/>
    </g>
    <path d="M32-16Q43 1 33 15M32.9 9L33 15L39 13.5M-32 16Q-43-1-33-15M-32.9-9L-33-15L-39-13.5" fill="none" stroke="#674549" strokeWidth="2.35"/>
  </g>
}

function Hardware({flip=false}:{flip?:boolean}) {
  return <g {...pen} transform={flip?'translate(320 0) scale(-1 1)':undefined}>
    <rect x="72" y="295" width="28" height="17" rx="6" fill="#925333" strokeWidth="2.4"/>
    <path d="M55 61V54Q55 29 80 29H87Q87 61 55 61ZM55 269Q88 269 88 303H80Q55 303 55 279Z" fill="#ffda94" strokeWidth="2.2"/>
    <path d="M60 53Q60 35 78 34M83 298Q80 276 59 274" fill="none" stroke="#fff6c7" strokeWidth="3"/>
    <circle cx="70" cy="44" r="3" fill="#eba14e" strokeWidth="1"/>
    <circle cx="70" cy="289" r="3" fill="#eba14e" strokeWidth="1"/>
    <rect x="95" y="24.5" width="22" height="32.5" rx="4.5" fill="#b46943" strokeWidth="1.9"/>
    <path d="M99 27V46M113 27V46" fill="none" stroke="#f6ba75" strokeDasharray="2 3" strokeWidth="1"/>
    <rect x="95" y="23" width="22" height="7.5" rx="3" fill={brass}/>
    <rect x="95" y="43" width="22" height="17" rx="4.5" fill="#e9a947"/>
    <rect x="99.4" y="46.8" width="13" height="9.6" rx="2.5" fill="#a65539" strokeWidth="1.35"/>
    <path d="M106 44V49.8" strokeWidth="3.5" stroke="#fff2a4"/>
  </g>
}

/** The cabinet reuses the app's knob, cap and drop keyframes and 1.8s turn. */
export function Machine({colors,out,pair,prizes}: {colors:string[];out:string|null;pair?:Pair;prizes?:boolean}) {
  const uid='box'+useId().replace(/[^A-Za-z0-9_-]/g,'')
  const body=prizes?'#c5afe9':'#9acfea', trim=prizes?'#9676bb':'#5795c5', dark=prizes?'#685282':'#396e98'
  const n=Math.min(colors.length,slots.length)
  const wide=pair?.wb?.some(k=>k.startsWith('umbrella-'))
  const gear=pair?.wb?.some(k=>k.startsWith('wand-')||k.startsWith('kite-')||k.startsWith('sparkler-'))
  const right=wide?'translate(249 248) scale(.975)':gear?'translate(251 244) scale(1.03)':'translate(255 243.5) scale(1.04)'
  return <svg className={'machine'+(out?' turning':'')} viewBox="0 0 320 322" width="320" height="322" aria-hidden="true">
    <defs>
      <linearGradient id={uid+'glass'} x2="0" y2="1">
        <stop stopColor={prizes?'#c1b2db':'#abd4e4'}/><stop offset=".46" stopColor={prizes?'#f1ecff':'#e3faff'}/><stop offset="1" stopColor="#fff4d8"/>
      </linearGradient>
      <clipPath id={uid+'window'}><rect x="69" y="64" width="182" height="117" rx="33"/></clipPath>
      <clipPath id={uid+'chute'}><path d="M124 295V277a36 32 0 0 1 72 0v18Z"/></clipPath>
    </defs>
    <ellipse cx="160" cy="311" rx="144" ry="7.7" fill="#644244" opacity=".13"/>
    <g {...pen} strokeWidth="2.6">
      <path d="M101 29Q101 2 129 2.8H191Q219 2.7 219 29H206Q206 14.5 191 14.5H129Q114 14.5 114 29Z" fill="#b3653d"/>
      <path d="M106 20Q110 6.7 129 6.7H191Q206 6.7 211 15" fill="none" stroke="#efab6b" strokeWidth="2.2"/>
      <rect x="55" y="28" width="210" height="275" rx="25" fill={trim}/>
      <rect x="55" y="28" width="210" height="269" rx="25" fill={body} stroke="none"/>
      <path d="M64 52Q64 33 86 33H234Q251 33 254 49M60 65V260" fill="none" stroke="#fffbdf" opacity=".63" strokeWidth="3.6"/>
      <rect x="63" y="36" width="194" height="258" rx="20" fill="none" stroke={dark} opacity=".79" strokeWidth="1.25" strokeDasharray="3.2 4.25"/>
      <rect x="55" y="28" width="210" height="275" rx="25" fill="none"/>
      <rect x="66" y="59.5" width="188" height="126.5" rx="36" fill={trim} stroke={dark} strokeWidth="1.45"/>
      <rect x="69" y="63" width="182" height="118" rx="33" fill={'url(#'+uid+'glass)'}/>
      <path d="M75.5 136V101Q75.5 69 107 69H213Q240 69 245 95" stroke="#724e62" opacity=".17" strokeWidth="9" fill="none"/>
    </g>
    <Hardware/><Hardware flip/>
    <g clipPath={'url(#'+uid+'window)'}>
      {!n&&<g opacity=".74"><path d="M76 144C104 159 151 153 145 137C140 124 123 149 153 143Q167 140 174 129" fill="none" stroke={dark} strokeDasharray="3 5" strokeLinecap="round" strokeWidth="1.9"/><g transform="translate(175 112) rotate(-8)" stroke={dark} strokeWidth="1.8" strokeLinejoin="round"><path d="M-21-2L23-16L10 16L-3 7L-10 14L-9 4Z" fill="#fffdf2"/><path d="M-9 4L23-16L-3 7L-10 14Z" fill={body}/></g><Glint x={106} y={129} r={4}/><Glint x={196} y={97} r={5}/><Glint x={191} y={145} r={3.5}/></g>}
      {slots.slice(0,n).map(([x,y],i)=><g key={i} className="cap" style={{animationDelay:(i*53)%160+'ms'}}>
        <Capsule x={x} y={y} c={colors[i]} turn={(i*73+17)%115-57}/>
      </g>)}
      <path d="M68 157Q126 170 251 147V180H68Z" fill="#874656" opacity=".075"/>
      <path d="M84 169L164 63H200L112 181H94ZM123 181L211 63H224L136 181Z" fill="white" opacity=".13"/>
    </g>
    <g {...pen} fill="none">
      <rect x="69" y="63" width="182" height="118" rx="33" strokeWidth="2.3"/>
      <path d="M78.2 115V98Q78.2 77 99 73.5M109 73H124" stroke="white" strokeWidth="6.4" opacity=".82"/>
      <path d="M241 122V140" stroke="white" strokeWidth="4.6" opacity=".6"/>
      <path d="M84 190H123M197 190H236" stroke={dark} opacity=".85" strokeWidth="1.3" strokeDasharray="3.2 3.9"/>
    </g>
    <Envelope x={160} y={46} s={.97}/>
    <Stamp x={91} y={213} s={1.22} turn={-10} kind="harbour"/>
    <Stamp x={97} y={254} s={1.16} turn={10} kind="mountain"/>
    <Stamp x={228} y={213} s={1.17} turn={13} kind={prizes?'star':'heart'}/>
    <Stamp x={223} y={253} s={1.1} turn={-13} kind="flower"/>
    <Crank/>
    <path d="M123 296Q119 296 119 290V277a41 35 0 0 1 82 0V290Q201 296 197 296Z" {...pen} fill={paper} strokeWidth="2"/>
    <path d="M124 294V277a36 32 0 0 1 72 0v17Z" fill="#593242" stroke={ink} strokeWidth="2"/>
    <g clipPath={'url(#'+uid+'chute)'}>
      <ellipse cx="160" cy="301" rx="42" ry="17" fill="#8d5c55"/>
      {out&&<g className="drop"><Capsule x={160} y={272.5} c={out} turn={-12} r={19.7}/></g>}
    </g>
    <rect {...pen} x="118" y="292" width="84" height="6.5" rx="3.25" fill={brass} strokeWidth="2"/>
    <path d="M124 294H184" stroke="#fff4b0" strokeWidth="1.6" strokeLinecap="round"/>
    <Glint x={40} y={132} r={6} c="#ffb657"/><Glint x={27} y={151} r={3} c={trim}/>
    <Glint x={282} y={54} r={7} c="#ffc354"/><Glint x={294} y={74} r={3.6} c="#ef9387"/>
    {pair&&pair.only!=='b'&&<g transform="translate(1 243.5) scale(1.04)"><BuddyG kind={pair.a} mood={pair.ma} scarf={scarfOf('a')} wear={pair.wa}/></g>}
    {pair&&pair.only!=='a'&&<g transform={right}><BuddyG kind={pair.b} mood={pair.mb} scarf={scarfOf('b')} wear={pair.wb}/></g>}
  </svg>
}

/** An opened capsule, for the panel that shows what came out: cream shell, coloured lid, brass rims. The prize sits over it. */
export function OpenCapsule({c}:{c:string}) {
  const rim=(x:number,w:number)=><><rect x={x} y="-6" width={w} height="12" rx="6" fill={brass}/><path d={`M${x+7} -2.2H${x+w*.62}`} fill="none" stroke="#fff1ae" strokeWidth="2.2"/></>
  return <svg className="open-cap" viewBox="0 0 300 170" aria-hidden="true" {...pen} strokeWidth="2.4">
    <ellipse cx="150" cy="162" rx="58" ry="5" fill="#644244" opacity=".15" stroke="none"/>
    <g className="lid"><g transform="translate(66 72) rotate(-30)">
      <path d="M-51 0A51 51 0 0 1 51 0Z" fill={c}/>
      <path d="M-51 0A51 51 0 0 1-44-26Q-30-12 51 0Z" fill="#7a3b3b" opacity=".1" stroke="none"/>
      <path d="M-37-17Q-28-36-8-41" fill="none" stroke="#fff" strokeWidth="7" opacity=".8"/><path d="M3-43h.1" stroke="#fff" strokeWidth="7" opacity=".8"/>
      {rim(-56,112)}
    </g></g>
    <g transform="translate(150 106)">
      <path d="M-53 0A53 53 0 0 0 53 0Z" fill={paper}/>
      <path d="M-46 27Q0 40 46 27A53 53 0 0 1-46 27Z" fill="#7a3b3b" opacity=".12" stroke="none"/>
      <path d="M-42 14Q-38 26-29 34" fill="none" stroke="#fffdf4" strokeWidth="6"/>
      {rim(-58,116)}
    </g>
    <g stroke="none"><Glint x={232} y={44} r={9} c="#ffd264"/><Glint x={256} y={76} r={5} c="#ef9387"/><Glint x={226} y={86} r={4} c="#74b6e5"/><Glint x={30} y={132} r={6} c="#ffd264"/></g>
  </svg>
}
