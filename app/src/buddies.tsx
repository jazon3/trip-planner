import { WearG, wearOf } from './prizes'

/** All clothing keeps its original 60 × 66 coordinates. The eyes and hat
 *  anchors can move by species. The baseline stays at y=66 in every scene. */
export type BuddyKind = 'cat' | 'shiba' | 'bunny' | 'bear' | 'panda' | 'penguin' | 'frog' | 'capy'
export type Mood = 'idle' | 'sleep' | 'dance' | 'worried'
export type Pair = { a: BuddyKind; b: BuddyKind; ma: Mood; mb: Mood; wa?: string[]; wb?: string[]; only?: 'a' | 'b' }
export const scarves = { swap: false }
export const scarfOf = (w: 'a' | 'b') => (w === 'a') !== scarves.swap ? '#74b6e5' : '#f58e94'
const ink = '#493032', milk = '#fff6df', pink = '#ffad99', fur = '#50454e'
const outline = { stroke: ink, strokeWidth: 1.47, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
type Palette = { name: string; c: string; shade: string; light: string; ex: number; ey: number }
export const BUDDIES: Record<BuddyKind, Palette> = {
  cat:     { name:'Cat',       c:'#a9bce0', shade:'#6a7da8', light:'#fff4e5', ex:8.6, ey:25.3 },
  shiba:   { name:'Shiba',     c:'#ffb05b', shade:'#e5884a', light:'#fff4d8', ex:8.5, ey:25.1 },
  bunny:   { name:'Bunny',     c:'#fff0db', shade:'#dfa591', light:'#fffbed', ex:8.6, ey:26.2 },
  bear:    { name:'Bear',      c:'#cf8b5f', shade:'#a55539', light:'#ffdfa8', ex:8.5, ey:24.7 },
  panda:   { name:'Panda',     c:'#fff6e6', shade:fur,       light:'#fffbf0', ex:9.3, ey:25.2 },
  penguin: { name:'Penguin',   c:'#596792', shade:'#3d476f', light:'#fff7e4', ex:8.8, ey:26.1 },
  frog:    { name:'Frog',      c:'#afd77e', shade:'#70ab76', light:'#f4f3b9', ex:12,  ey:14.2 },
  capy:    { name:'Capybara',  c:'#e5a46a', shade:'#ac6240', light:'#ffd699', ex:11.6,ey:22.8 },
}
const commonHead = 'M30 8C44 8 52 17 54 26C56.2 37 46 42 30 42S3.8 37 6 26C8 17 16 8 30 8Z'
const heads: Partial<Record<BuddyKind,string>> = {
  cat:'M8 19Q7 8 10.8 4.6Q13.7 2.1 21.5 9.4Q30 6.7 38.5 9.4Q46.3 2.1 49.2 4.6Q53 8 52 19Q56 26 54.3 32Q52 42 30 42T5.7 32Q4 26 8 19Z',
  shiba:'M8.4 18.7Q8.5 9.2 12.8 4.8Q15.3 2.1 22 9Q30 6.4 38 9Q44.7 2.1 47.2 4.8Q51.5 9.2 51.6 18.7C60.5 33.8 50.4 42 30 42S-.5 33.8 8.4 18.7Z',
  bunny:'M30 9.8C44.6 9.8 52.4 18 53.6 28.7C54.5 37.4 45.8 42.2 30 42.2S5.5 37.4 6.4 28.7C7.6 18 15.4 9.8 30 9.8Z',
  frog:'M9 20C4 5.5 21.2 1.5 25.5 11.4Q30 10.5 34.5 11.4C38.8 1.5 56 5.5 51 20Q55.4 24 54.5 30C53 39.3 43 42 30 42S7 39.3 5.5 30Q4.6 24 9 20Z',
  penguin:'M30 8C45 8 52 18 53 30Q53.5 42 30 42T7 30C8 18 15 8 30 8Z',
  capy:'M30 9Q47 9 51.4 21.3C60 37 48.7 42 30 42S0 37 8.6 21.3Q13 9 30 9Z',
}

function Ears({kind}: {kind: BuddyKind}) {
  const b = BUDDIES[kind]
  if (kind==='bunny') return <g {...outline} fill={b.c}>
    <path d="M15 17C11 9 7-6.6 14-7.4C21-8.6 23 3.5 24.1 13M35 13Q34-1 43.1.9L44 13V17"/>
    <path d="M17.3 13C13.1 3 12.8-3 15-3.2Q18.4-4 20.8 11.8ZM38.6 11.4L40.7 4L45.8 7L42.6 14Z" fill={pink} stroke="none"/>
  </g>
  if(!['bear','panda','capy'].includes(kind)) return null
  const dark=kind==='panda', small=kind==='capy'
  return <>{[-1,1].map(d=><g key={d} transform={'translate('+(30+d*(small?15.5:16.5))+' '+(small?13.4:12)+')'}>
    <circle {...outline} r={small?4.2:7.6} fill={dark?fur:b.c}/>
    <ellipse cx={-d*.55} cy=".8" rx={small?2.2:4.2} ry={small?2.2:4.5} fill={dark?'#362d34':b.shade}/>
    <path d={small?'M-2-1.7q.6-1 1.8-1':'M-4.6-2.8Q-3-5.6-.2-5.4'} stroke="#fff4d6" strokeWidth="1.4" strokeOpacity=".45" fill="none" strokeLinecap="round"/>
  </g>)}</>
}

function Markings({kind}: {kind: BuddyKind}) {
  const b=BUDDIES[kind]
  switch(kind){
    case 'cat': return <>
      <path fill="#ffb5ae" d="M11.4 16Q10 9.7 12.2 7.3Q14 6.7 18.6 11.3Z M48.6 16Q50 9.7 47.8 7.3Q46 6.7 41.4 11.3Z"/>
      <path fill={b.shade} d="M22.3 9Q22.4 16.8 25.7 16.1Q28.1 15.6 26.6 8.3ZM27.9 8Q27.6 17.8 30.1 17.8Q32.8 17.8 32.1 8ZM33.4 8.3Q31.9 15.6 34.3 16.1Q37.6 16.8 37.7 9Z"/>
      <path fill={b.light} d="M6.6 32C11 24 18.8 34 24 27.9Q30 22 36 27.9C41.2 34 49 24 53.4 32Q50.6 42 30 42T6.6 32Z"/>
      <path d="M10 21.5Q12 17.5 15 16" fill="none" stroke="#e5eeff" strokeWidth="1.5" strokeLinecap="round"/>
    </>
    case 'shiba': return <>
      <path d="M11.8 14.8Q12 10 14.2 7.8Q16 7.7 19.2 10.7Z M48.2 14.8Q48 10 45.8 7.8Q44 7.7 40.8 10.7Z" fill="#ffe1bc"/>
      <path d="M6.6 31C10.7 25 16.9 25.8 20.8 28Q30 19.4 39.2 28C43.1 25.8 49.3 25 53.4 31Q51.5 42.5 30 42T6.6 31Z" fill={b.light}/>
      {[-1,1].map(i=><ellipse key={i} fill={b.light} cx={30+8.45*i} cy="18.5" rx="2.7" ry="1.8" transform={'rotate('+(i*12)+' '+(30+8.45*i)+' 18.5)'}/>)}
    </>
    case 'panda': return <>{[-1,1].map(i=><ellipse key={i} cx={30+i*9.7} cy="25" rx="5.9" ry="7.3" fill={fur} transform={'rotate('+(-i*32)+' '+(30+i*9.7)+' 25)'}/>)}</>
    case 'penguin': return <path d="M30 21C23.5 11.9 11 19 10.3 29Q9 42 30 42T49.7 29C49 19 36.5 11.9 30 21Z" fill={b.light}/>
    case 'bear': return <ellipse cx="30" cy="29.1" rx="7.7" ry="6.2" fill="#ffe4bb"/>
    case 'frog': return <g fill="#dff1aa"><circle cx="18" cy="14.2" r="5.9"/><circle cx="42" cy="14.2" r="5.9"/><path d="M9.4 35Q30 31 50.6 35Q44 42 30 42T9.4 35Z"/></g>
    case 'capy': return <path d="M30 20.4C35.9 20.4 39.6 27.3 39 31.5Q38.5 36.8 30 36.8T21 31.5C20.4 27.3 24.1 20.4 30 20.4Z" fill="#b76c47"/>
    default: return null
  }
}

function Tail({kind}: {kind: BuddyKind}) {
  if(kind==='cat') return <g {...outline}>
    <path d="M17 63Q2 66 1 53C-.2 42.3 11.6 42 11 51.5Q10.4 56.5 18 55Z" fill="#a9bce0"/>
    <path d="M2 54Q6.4 51 10.5 54L10.7 50.3Q6.1 47.7 1.5 51Z" fill={milk} stroke="none"/>
    <path d="M3.9 59Q6.6 55.2 11 55.7M8.6 62Q9.7 58 13 57" stroke="#6a7da8" fill="none" strokeWidth="2.4"/>
    <path d="M3.5 48.8l1-.9" stroke="#fff" strokeWidth="1.6"/>
  </g>
  if(kind==='shiba') return <g {...outline}><path d="M43 61C55 65.8 62.4 53.5 57 46.9C52.4 41.3 42.1 43.9 42.8 51.8" fill="#ffb05b"/><path d="M43 56C48 59.7 56 56.9 55 51.3C54 46.2 47.9 47.9 48 51.1Q48.1 52.9 50 52" fill="none" stroke={milk} strokeWidth="3.2"/></g>
  if(kind==='bunny') return <circle {...outline} cx="46" cy="56.8" r="5.6" fill="#fffcf0"/>
  return null
}

function Body({kind, mood, holding}: {kind: BuddyKind; mood: Mood; holding: boolean}) {
  const b=BUDDIES[kind], penguin=kind==='penguin', dark=kind==='panda'
  const paw=dark?fur:b.c, foot=penguin?'#ffb84e':kind==='capy'?b.shade:dark?fur:['cat','shiba','bunny'].includes(kind)?b.light:b.c
  return <g {...outline}>
    <g transform={holding&&kind==='shiba'?'translate(60 0) scale(-1 1)':undefined}><Tail kind={kind}/></g>
    <path d="M16.5 39Q10 46 12 56.3Q14 65.7 30 65.1T48 56.3Q50 46 43.5 39Z" fill={paw}/>
    <path d="M30 43C18 43 17 54.8 18.8 58.7Q20.7 64.3 30 64.4T41.2 58.7C43 50.8 39 43 30 43Z" fill={b.light} stroke="none"/>
    <path d="M15 55Q21 64.6 45 55Q44 64.7 30 64.4T15 55Z" fill="#874230" opacity=".12" stroke="none"/>
    {[-1,1].map(d=>{
      const raised=mood==='dance'&&(!holding||d===-1)
      const pose=raised?'M42 43C48 39 53 45 50 49Q47 52 41 50':d===1&&holding?'M42 43Q53 46 49.4 52Q46.6 55.3 41 51.7':penguin?'M42 43Q54.4 53 48.4 55.4Q42.7 54.6 40.2 47.8':'M43 43.5C49 51.3 41.7 56.2 38.9 53.2Q36.9 51.1 37.3 48.3'
      return <g key={d} transform={d===-1?'translate(60 0) scale(-1 1)':undefined}>
        <path d={pose} strokeWidth="1.2" fill={paw}/>
        {raised && <ellipse cx="47.6" cy="46.2" rx="1.85" ry="1.6" fill={pink} stroke="none"/>}
        {!raised && !dark && !penguin && !holding && <path d="M40 52q2 .9 3.4-1.2" stroke="#fff5de" strokeOpacity=".63" strokeWidth="1.1" fill="none"/>}
        <g transform={'translate(40.3 '+(penguin?62:60.6)+') rotate(-13)'}>
          <ellipse fill={foot} rx={penguin?7.3:6.1} ry={penguin?3.6:5.2} strokeWidth="1.32"/>
          <path d="M-4.2 2Q.7 4 5-.7Q4 3.6.6 4Q-2.3 4-4.2 2" fill="#8a4638" stroke="none" opacity=".19"/>
          {kind==='capy'&&<path d="M-1 1v3M2 .8v2.7" strokeWidth="1" stroke="#804027"/>}
        </g>
      </g>
    })}
  </g>
}

function Eyes({kind,mood}: {kind:BuddyKind; mood:Mood}) {
  const b=BUDDIES[kind], panda=kind==='panda', capy=kind==='capy'
  const eyeInk=panda?'#fff3d9':'#382326'
  return <>{[-1,1].map(d=><g key={d} transform={'translate('+(30+d*b.ex)+' '+b.ey+')'} strokeLinecap="round">
    {mood==='sleep'||mood==='dance'?
      <path d={mood==='sleep'?'M-2.9 0Q0 2.8 2.9 0':'M-2.9 .7Q0-3.2 2.9 .7'} fill="none" stroke={eyeInk} strokeWidth="1.9"/>
      : mood==='worried'?<>
        <ellipse rx="3.42" ry="3.8" fill="#fffdf6" stroke="#41262a" strokeWidth="1.1"/>
        <ellipse cx={-d*.4} cy="-.5" rx="1.64" ry="2" fill="#382326"/>
        <path d={'M'+(-d*1.8)+'-5l'+(d*3.5)+' 1.6'} stroke={eyeInk} strokeWidth="1.35"/>
      </>:capy?<path d={'M-1.9 '+(-d*.4)+'l3.8 '+(d*.8)} stroke={eyeInk} strokeWidth="2.3"/>
      :<g className="blink">
        <ellipse rx={kind==='frog'?3.37:2.52} ry={kind==='frog'?3.63:2.98} fill="#392426" stroke={panda?'#c8a68f':'none'} strokeWidth=".55"/>
        <ellipse cy="1.45" rx="1.38" ry=".8" fill="#814e39" opacity=".52"/>
        <circle cx="-.72" cy="-1.2" r={panda?1.12:.87} fill="#fff7ea"/>
      </g>}
  </g>)}</>
}

function Mouth({kind,mood}: {kind:BuddyKind; mood:Mood}) {
  if (mood==='worried') return <g><ellipse cx={30} cy={kind==='frog'?27:31} rx="2.45" ry="3.2" fill={ink}/><path className="sweat" d="M52 10C54 14 58.9 18 54 19.4S48 16 52 10Z" fill="#94d9ff" stroke="#487399" strokeWidth=".95"/></g>
  if (kind==='penguin') return <g {...outline} strokeWidth="1.15">
    <ellipse cx="30" cy="29" rx="4.67" ry={mood==='dance'?3.7:2.52} fill="#ffb83f"/>
    <path d="M26.2 29q3.8 1 7.6 0" fill="none" stroke="#ad602d" strokeWidth=".9"/><path d="M28.1 28l1.6-.35" stroke="#fff1a4" strokeWidth="1"/>
  </g>
  if(kind==='capy') return <g {...outline} strokeWidth="1.42" fill="none">
    <path d="M26.6 25l1.7 1.4m5.1-1.4-1.7 1.4M30 27.3V32q-1.6 2-3.6.8M30 32q1.6 2 3.6.8"/>
    {mood==='dance'&&<path d="M27 32Q30 38 33 32" fill={pink}/>}
  </g>
  const smile=mood==='dance'||(mood==='idle'&&['bunny','shiba'].includes(kind))
  const nose=kind==='shiba'||kind==='bear'
  return <g transform={kind==='frog'?'translate(-7.5 -11) scale(1.25)':kind==='bunny'?'translate(0 .7)':undefined} {...outline} fill="none" strokeWidth="1.35">
    {smile&&<path d="M26.8 30.2Q27.3 35.3 30.1 35.3T33.2 30.2L30 29Z" fill="#ff8b7d"/>}
    {nose && <path d="M27.8 27.5Q26.4 25.8 30 25.8T32.2 27.5L30 29.4Z" fill={ink} strokeWidth=".85"/>}
    {kind==='bunny'&&<ellipse cx="30" cy="28.35" rx="1.43" ry="1" fill={ink} stroke="none"/>}
    <path d={nose?'M30 28.2v1.2q-1.6 2.6-3.5 1M30 29.4q1.6 2.6 3.5 1':'M26.5 29Q27.7 31.6 30 29Q32.3 31.6 33.5 29'}/>
  </g>
}

function Scarf({color}:{color:string}) {
  return <g {...outline} strokeWidth="1.17">
    <path d="M15.4 40Q30 43.5 44.5 40C52 48.3 12.8 50.4 14.2 43Z" fill={color}/>
    <path d="M35.8 43.5C39.8 39 48.7 39.6 47.1 43.3Q45.6 46.4 37.6 45.2Q44 45.6 45.2 51.3Q39.3 52.1 35.8 45Z" fill={color}/>
    <path d="M17 44Q24 45.8 32 44.2M37 44Q41 45 42 43M37 45q3 .3 5 3" stroke={ink} strokeWidth=".85" opacity=".45" fill="none"/>
    <path d="M17.5 42.2L22 43" stroke="white" strokeWidth="1" opacity=".56"/>
    <circle cx="34.6" cy="44.2" r="3.8" fill="#eda546"/>
    <circle cx="34.6" cy="44" r="2.4" fill="#ffda67" stroke="#b96a32" strokeWidth=".6"/>
    <path d="M33 43Q33.6 42.2 34.4 42.3" stroke="#fffad7" strokeWidth=".97"/>
  </g>
}

type BuddyProps = { kind:BuddyKind; mood?:Mood; scarf:string; headOnly?:boolean; wear?:string[] }
export function BuddyG({kind, mood='idle', scarf, headOnly, wear}:BuddyProps) {
  const b=BUDDIES[kind], {ex,ey}=b, head=heads[kind]??commonHead
  const outfit=(slot:string)=>wear?.find(k=>wearOf(k)?.slot===slot)
  const top=outfit('top'), face=outfit('face'), neck=outfit('neck'), hand=outfit('hand'), at={ex,ey}
  const frog=kind==='frog', cat=kind==='cat'
  const hat=top?.split('-')[0]
  const lift=frog&&hat ? (['beret','tart','dimsum','crown','pirate','tiara','tophat','party','cap'].includes(hat)?2:['wizard','bucket','garland','beanie','frog','cowboy','santa','straw','grad','propeller','chef','viking'].includes(hat)?5:0) : 0
  const cheeks=frog?16:kind==='panda'?16.5:14.75
  return <g className={'bud '+mood+(hand&&!headOnly?' holding':'')}>
    {!headOnly&&neck&&<WearG k={neck} {...at} back/>}
    {!headOnly&&<Body kind={kind} mood={mood} holding={!!hand}/>}
    <g className="bud-head">
      <Ears kind={kind}/>
      <path d={head} fill={b.c}/>
      <Markings kind={kind}/>
      <path d="M7 30Q10 37.1 30 38T53 30Q51 42 30 42T7 30Z" fill="#a25648" opacity=".13"/>
      <path d={head} fill="none" {...outline}/>
      {kind==='bunny'&&<path d="M40.1 4.8C41.5 9.7 45 13.4 49.5 12C55.2 9.9 49.7 2.1 44.7 1Q39-.6 36.9 4.1" {...outline} fill={b.c}/>}
      {[-1,1].map(d=><g key={d} transform={'translate('+(30+d*cheeks)+' '+(frog?24.2:kind==='capy'?28.7:30.1)+')'}>
        <ellipse rx="3.95" ry="2.67" fill="#ff9286" opacity=".73"/>
        <path d="M-1.2-.7l-.6 1.25M.55-.65L0 .55" stroke="#ffe2c7" strokeLinecap="round" strokeWidth=".65" opacity=".86"/>
      </g>)}
      {cat&&<path d="M4.75 28.8Q8 27.3 12 28.4M5.5 33.6Q9 31.6 12.7 31.9M55.25 28.8Q52 27.3 48 28.4M54.5 33.6Q51 31.6 47.3 31.9" fill="none" {...outline} strokeWidth="1.24"/>}
      <Eyes kind={kind} mood={mood}/>
      <Mouth kind={kind} mood={mood}/>
      {kind==='capy'&&!top&&<g {...outline} strokeWidth="1.2">
        <ellipse cx="30" cy="5.5" rx="6.72" ry="4.76" fill="#ffa62f"/>
        <path d="M26.1 4.45q.5-1.1 2-1.4" fill="none" stroke="#fff4aa"/>
        <path d="M30 1Q30-2 28.7-3.2M30.2.6Q33.1-5.5 38.5-2Q36 2.1 30.2.6Z" fill="#8bc575"/>
      </g>}
      {face&&<WearG k={face} {...at}/>}
      {top&&<g className="pp-wear" transform={hat==='phones'?'translate(-3 0) scale(1.1 1)':frog&&(hat==='flower'||hat==='bow')?'translate(6 -7)':'translate(0 '+(-lift+(kind==='bunny'?1:0))+')'}><WearG k={top} {...at}/></g>}
    </g>
    {!headOnly&&(neck?<g className="pp-wear"><WearG k={neck} {...at}/></g>:<Scarf color={scarf}/>)}
    {!headOnly&&hand&&<g className="pp-wear"><WearG k={hand} {...at}/></g>}
    {mood==='sleep'&&<g className="zzz" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {['#655378','#fff8de'].map((c,i)=><path key={i} d="M49 5H54L49 11H54M55-4h4l-4 5h4" stroke={c} strokeWidth={i?1.7:3.1}/>)}
    </g>}
  </g>
}

/** Allow extra room for the tallest accessories while keeping feet on the seat. */
export const tallGear = (wear?:string[])=>wear?.some(k=>/^(wizard|chef|horn|ufo|cloud|party|umbrella|halo|propeller|kite|tophat|beanie)-/.test(k))
export function Buddy({kind,mood,who,size=64,head,wear}: {kind:BuddyKind; mood?:Mood; who:'a'|'b'; size?:number; head?:boolean; wear?:string[]}) {
  const high=wear?.some(k=>wearOf(k)?.slot==='top')
  const box=head?(high?'0 -24 60 68':'3 -9 54 54'):tallGear(wear)?'-2 -23 64 90':'-2 -10 64 77'
  return <svg className="buddy" viewBox={box} preserveAspectRatio="xMidYMax meet" width={size} height={head?size:size*77/64} aria-hidden="true">
    <BuddyG kind={kind} mood={mood} scarf={scarfOf(who)} headOnly={head} wear={wear}/>
  </svg>
}
