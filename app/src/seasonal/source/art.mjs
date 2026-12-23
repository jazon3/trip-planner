// The twelve paintings and the calendar layers are independent. All artwork is local.
import { dailyArt, dailyNames } from './daily.mjs'
import { festivalArt } from './festivals.mjs'
import { holidaysFor, holidayNames } from './calendar.mjs'
export { holidaysFor, holidayNames, dailyNames }
export const holidayPaintings = Object.freeze({
 lunar:'lunar', lantern:'lantern', dragon:'dragon', midautumn:'midautumn', halloween:'halloween',
 newyear:'sparks', countdown:'sparks', christmas:'christmas', eve:'christmas', boxing:'christmas',
 valentines:'valentines', qixi:'qixi', easter:'easter'
})
const pad=n=>String(n).padStart(2,'0')
export const months=[
 ['January','First light on the Peak','#6287b2','#e3f4ff','#8ac3e2','frost'],
 ['February','Plum blossom bridge','#d55258','#ffe4d9','#f38e83','plum'],
 ['March','Blossom tram','#d16a87','#ffe8ec','#fcaba9','petal'],
 ['April','Rain on Bakery Lane','#428f8c','#ddf4ea','#8dcaca','shower'],
 ['May','Wisteria hill','#896bbc','#ede3ff','#af9ddf','lilac'],
 ['June','Lotus crossing','#337e74','#def6e6','#86cbad','lily'],
 ['July','Harbour holiday','#24859e','#ddf8fb','#76cbd8','wave'],
 ['August','Last scoop at sunset','#d66757','#ffe1c8','#ff9876','shell'],
 ['September','Moonlit river','#666ab0','#eae8ff','#9e9fe2','star'],
 ['October','Tangerine trail','#b34e37','#ffe5c2','#ed9556','maple'],
 ['November','Ginkgo railway','#b16c22','#fff0c5','#e8b951','fan'],
 ['December','Snowlight express','#556ba9','#e5eaff','#94a2df','snow']
].map(([month,title,accent,light,color,motif],i)=>({month,title,accent,light,color,motif,id:pad(i+1)}))

const ink='#55373a', gold='#ffbd51', cream='#fffae6', vermilion='#e05147',aqua='#63aaac'
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const d=(x,y,s,rot,art)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${art}</g>`
const p=(desc,f,l='none',w=1)=>`<path d="${desc}" fill="${f}" stroke="${l}" stroke-width="${w}"/>`
const l=(desc,col,w)=>p(desc,'none',col,w)
const c=(x,y,r,fill,edge='none',width=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${edge}" stroke-width="${width}"/>`
const sparkle=(v)=>p('M0 -10Q1 -1 7 0Q1 1 0 10Q-1 1 -7 0Q-1 -1 0 -10',v)
const sig=(n)=>Math.round(n*100)/100
const rng=number=>()=>{number=(Math.imul(1664525,number)+1013904223)>>>0;return number/4294967296}
const star=(a,b,color,stroke='none',n=5)=>p('M'+Array.from({length:n*2},(_,i)=>{
 const r=i%2?b:a,t=Math.PI*(i/n-.5)
 return sig(r*Math.cos(t))+' '+sig(r*Math.sin(t))
}).join('L')+'Z',color,stroke,1)
const heart=(v)=>p('M0 9C-3 5-13-1-8-7Q-4-11 0-6Q4-11 8-7C13-1 3 5 0 9Z',v,'#b54e56',.9)+l('M-6-4Q-5-6-4-6',cream,1.4)
const flower=(v,w='#d16a70')=>times(5,i=>d(0,0,1,i*72,p('M0 1Q-9-6-3-10L0-8L3-10Q9-6 0 1',v,w,.8)))+c(0,0,3,gold,w,.7)
function fleck(key,i){
 switch(key){
  case 'frost':case 'snow':return times(6,j=>d(0,0,1,60*j,l('M0 0V-10M-3-7L0-4L3-7',cream,1.75)))+c(0,0,2.3,cream)
  case 'plum':return flower(i%2?'#ff8fa0':'#ffe2c0')
  case 'petal':return p('M-5 9Q-11-2-1-9L2-5L7-7Q8 6-5 9Z',i%2?'#fff5e3':'#ffe5ec','#e2818f',1.1)+l('M-4 7L0 1','#ffc9c6',1)
  case 'shower':return p('M0-10Q-13 7 0 8Q13 7 0-10Z','#b4e6f6','#519fa9',1.05)+l('M-3 2q-.7 2 1 3','#fff',2)
  case 'lilac':return flower(i%2?'#d5bdf0':'#f6e3ff','#9677ba')
  case 'lily':return p('M-8-4Q-3-15 7-6Q14 4 3 9Q-10 11-10 0L0 0Z','#84bf71','#47896d')+l('M0 0L3 5M0 0L5-3','#e0ed9f',1.2)
  case 'wave':return l('M-11 2Q-6 7 0 1Q5 7 10 1M-5-5Q0 0 4-5','#fffde4',2)
  case 'shell':return p('M0 9Q-15-2-8-5Q-7-10-3-7Q0-12 3-7Q8-9 8-5Q15-2 0 9Z','#ffceaa','#c57664',1.2)+l('M-6-3L0 7L6-3M0-6V7',cream,1.8)
  case 'star':return star(10,5.7,'#ffe798','#da9849')
  case 'maple':return p('M0 7L-10 5L-6 3L-12-3L-5-1L-7-9L-2-4L0-13L3-5L8-8L6-1L12-3L6 4L10 5Z',i%2?'#ee7a43':'#ed543b','#af462e',.9)+l('M0-6V12M-4 0L0 5L5 0','#a94732',.9)
  case 'fan':return p('M0 7Q-3 0-11-4Q-9-11-2-9L0-5L1-9Q9-11 11-4Q3 0 0 7Z','#ffcf4c','#c3883a',.8)+l('M-6-5L0 6L5-5M0 5V11','#bc8136',1)
 }
}
function stampPath(){
 return 'M-48 -56'+times(8,()=> 'q6 -7 12 0')+times(9,()=> 'q7 6.2 0 12.45')+
 times(8,()=> 'q-6 7 -12 0')+times(9,()=> 'q-7 -6.2 0 -12.45')+'Z'
}
const shape=stampPath()
function stampFace(info){
 const {theme:t,day,accent}=info
 return d(1,4,1,0,'<g opacity=".18">'+p(shape,'#6a4034')+'</g>')+
 p(shape,'#fffae9','#89563f',1.6)+
 `<rect x="-43" y="-51" width="86" height="102" rx="2.5" fill="${accent}"/>
 <rect x="-39.5" y="-47.5" width="79" height="95" rx="1.8" fill="${t.light}"/>`+
 c(0,-5,34,'#fffbed')+d(-38,-42,.76,0,dailyArt(info.object,accent,t.light))+
 times(2,i=>d(i?28:-28,38,.66,i?9:-9,fleck(t.motif,day)))+
 l('M-15 38H-6M6 38H15',accent,1.4)+d(0,38,.67,0,sparkle(accent))
}
const header=box=>{
 const [,,w,h]=box.split(' ').map(Number)
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${2*w}" height="${2*h}" viewBox="${box}" stroke-linecap="round" stroke-linejoin="round" fill="none">`
}
export function stampSVG(date){return header('-58 -66 116 134')+stampFace(describe(date))+'</svg>'}
export function holidaySVG(key){
 if(!Object.hasOwn(holidayNames,key))throw new RangeError('Unknown occasion')
 return header('0 0 200 160')+festivalArt(key)+'</svg>'
}
export function describe(date){
 if(typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date))throw new RangeError('Use YYYY-MM-DD')
 const value=new Date(date+'T12:00:00Z')
 if(!Number.isFinite(+value)||value.toISOString().slice(0,10)!==date)throw new RangeError('Invalid calendar day')
 const [year,month,day]=date.split('-').map(Number),theme=months[month-1]
 const holidays=holidaysFor(date)
 // Each month has its own route through all 31 objects.
 const index=(day-1+(month-1)*11)%31+1
 const painting=holidayPaintings[holidays[0]] || theme.id
 return {date,year,month,day,theme,painting,holidays,names:holidays.map(k=>holidayNames[k]),
  souvenir:dailyNames[index-1],object:index,accent:theme.accent,seed:year*10000+month*100+day}
}

function lamp(a,b){
 return l('M0-17V20',ink,2)+p('M-7-12C-23-6-17 12-7 12H7C17 12 23-6 7-12Z',a,ink,1.6)+
 l('M-4-11C-11-6-11 6-4 11M4-11C11-6 11 6 4 11',b,1.6)+
 times(2,i=>d(0,i?12:-12,1,0,p('M-8-2H8V2H-8Z',gold,ink,1.3)))+
 c(0,18,2.4,b,ink,1)+l('M0 21V29M-2 22L-3 28M2 22L3 28',a,2)
}
function bow(a,b){
 return p('M0 2L-6 14L-9 10L-14 11L-5-2ZM0 2L6 14L9 10L14 11L5-2Z',b,ink,1.2)+
 p('M0-2Q-16-15-14-3L-13 4Q-12 10 0 2Q14 11 14 4L14-5Q14-13 0-2Z',a,ink,1.5)+
 c(0,0,3.8,b,ink,1.3)
}
function ornament(mode,i,a,b){
 const v=i%2?b:a,t=i%2?a:b
 switch(mode){
 case 'lamp':return d(0,4,.91,0,lamp(v,gold))
 case 'love':return d(0,0,1.4,0,heart(v))
 case 'blossom':return d(0,0,1.28,8*i,flower(v,'#a65d42'))
 case 'egg':return p('M0-12C10-12 18 14 0 14C-18 14-10-12 0-12',v,ink,1.3)+l('M-9-1L-5-4L0-1L5-4L9-1M-9 5L-5 2L0 5L5 2L9 5',cream,2.4)
 case 'bauble':return p('M-4-15H4V-9H-4Z',gold,ink,1.4)+c(0,1,12,v,ink,1.4)+l('M-10-3Q0 5 10-3',cream,2.4)+c(-5,-6,2.1,cream)
 case 'bat':return p('M0 4Q-3 10-7 2Q-13 1-14-4L-21-2Q-17-12-5-5L-4-9L0-6L4-9L5-5Q16-13 21-2L14-4Q12 2 7 2Q2 10 0 4','#574164','#3d2d4a',1)+c(2,-2,1.1,gold)+c(-2,-2,1.1,gold)
 case 'bow':return bow(v,t)
 case 'flag':return p('M-13-8H13L1 17Z',v,ink,1.2)+d(0,-1,.47,0,star(10,5,cream))
 case 'leaf':return p('M0 13Q-21 1-4-13Q12-4 0 13Z',v,'#426e61',1.4)+l('M-4-10L0 10M-6-2L-1 1L4-5',cream,1.1)
 default:return star(14,7.7,v,'#ae6838')
 }
}
const occasions={
 newyear:['stars','#eda252','#fff7d5','burst'],valentines:['love','#ed647e','#ffaaa6','love'],
 lunar:['lamp','#df473b','#f88838','burst'],lantern:['lamp','#e64548','#ffb442','lanterns'],
 qingming:['leaf','#70af97','#b5d582','breeze'],easter:['egg','#93cea8','#d8adf1','flowers'],
 earth:['leaf','#56b49b','#80cae5','breeze'],mother:['blossom','#f98894','#ffe1ad','love'],
 dragon:['flag','#3fb28d','#ff9258','race'],father:['bow','#5297be','#ffbd5d','flags'],
 handover:['blossom','#fc9787','#fae5de','burst'],qixi:['stars','#ffd171','#fff7d5','galaxy'],
 midautumn:['lamp','#eda248','#f97656','moon'],national:['flag','#dc4736','#efb136','burst'],
 chungyeung:['blossom','#f3bc5f','#fff4b4','flowers'],halloween:['bat','#663b60','#ffad51','bats'],
 solstice:['blossom','#fff6e2','#f89791','snow'],eve:['bauble','#f09263','#72ae96','snow'],
 christmas:['bauble','#db4846','#3f9f81','snow'],boxing:['bow','#e4635e','#f2b44f','snow'],
 countdown:['stars','#ffdf78','#ffe7c1','burst'],leap:['leaf','#97ce64','#62baa1','breeze']
}
function fireworks(a,b){
 return times(14,i=>d(0,0,i%2?.74:1,sig(i*360/14),l('M0-17Q-5-36 0-47',cream,5)+
 l('M0-17Q-5-36 0-47',i%3?a:b,3.4)+c(0,-58,2.6,cream)+c(-2,-60,1.7,a)))+sparkle(gold)
}
function festiveSky(key,random,painted,month){
 const [mode,a,b,event]=occasions[key]
 let out=''
 if(!painted){
 if(['moon','galaxy','bats','countdown'].includes(event)||key==='countdown'){
  out+='<defs><linearGradient id="twilight" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#272455" stop-opacity=".71"/><stop offset="1" stop-color="#744679" stop-opacity="0"/></linearGradient></defs><path d="M0 0H450V744H0Z" fill="url(#twilight)"/>'
 }
 if(mode!=='leaf'||key==='earth'||key==='leap'){
  // Corner garland. The arch is deliberately higher than the day stamp.
  let wire='M-28 3Q124 95 239 25Q366 95 481 0'
  out+=l(wire,ink,3.4)+l(wire,'#efb96b',1.2)
  const list=[[21,28],[69,45],[120,55],[171,52],[218,36],[268,39],[316,51],[363,48],[414,38]]
  out+=list.map(([x,y],i)=>{
    const drop=i%2?23:13
    const element=i%2?c(0,0,4.8,gold,ink,1.2)+c(-1,-1,2,cream):ornament(mode,i/2,a,b)
    return d(x,y+drop,1,(i%3-1)*3,l('M0 0V-'+(drop+7),ink,1.45)+element)
  }).join('')
 }
 if(event==='burst')out+=d(86,164,1.04,19,fireworks(a,gold))+d(189,207,.61,-8,fireworks(gold,b))
 if((event==='moon'&&month!==9)||event==='bats'){
  out+=d(92,169,1,0,c(0,0,67,'#fff2af33')+c(0,0,58,'#ffe8ad55')+c(0,0,49,'#fff2b7','#ffcf6a',1.5)+
   c(-18,-11,11,'#ffe4a0')+c(5,15,6,'#ffe4a0')+c(-12,2,5,'#ffe4a0')+
   (event==='bats'?d(26,14,1.2,-14,ornament('bat',0,a,b))+d(-14,-13,.9,10,ornament('bat',0,a,b)):
    p('M-72 32Q-72 26-57 26H-43Q-41 11-29 18Q-20 4-9 23Q1 19 5 29H31Q39 31 31 34H-71','#fff8ea','#e8b975',1.2)))
 }
 if(event==='lanterns')out+=times(5,i=>d(27+i*46,170+(i*71)%109,.46+i*.082,i*4-13,lamp(i%2?a:b,gold)))
 if(event==='race')out+=times(3,i=>d(48+43*i,172+i*16,1.3-i*.17,0,l('M-24 8Q-2-4 7 6Q24 9 18-3Q8-13 6-3',cream,4.1)+c(12,-12,2.4,cream)))
 if(event==='galaxy')out+=d(105,178,1,-10,l('M-115 25Q-34-15 13 0T125-22','#fff5c3',2)+d(-25,-2,1.8,-16,star(13,6,gold,'#b5756e'))+d(46,4,1.5,14,star(13,6,cream,'#b5756e')))
 }
 const repeat=event==='snow'?34:event==='bats'?5:14
 out+=times(repeat,j=>{
  const side=j%2
  const x=12+Math.floor(random()*56),y=212+Math.floor(random()*499)
  const obj=event==='love'?heart(j%3?a:b):event==='bats'?ornament('bat',j,a,b):
    event==='snow'?fleck('snow',j):event==='flowers'?flower(j%2?a:b):event==='breeze'?ornament('leaf',j,a,b):sparkle(j%2?cream:gold)
  return d(side?450-x:x,y,sig(.34+random()*.48),Math.round(random()*50)-25,obj)
 })
 return out
}
function festivalSticker(key,second=false){
 const id=second?'kiss2':'kiss'
 // A small paper edge lets the festival illustration read over painted foliage.
 return `<defs><filter id="${id}" x="-20%" y="-20%" width="145%" height="155%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="4" result="edge"/><feFlood flood-color="#fffae9" result="white"/><feComposite in="white" in2="edge" operator="in" result="back"/><feOffset in="edge" dx="1" dy="4" result="low"/><feFlood flood-color="#522939" flood-opacity=".28" result="brown"/><feComposite in="brown" in2="low" operator="in" result="shadow"/><feMerge><feMergeNode in="shadow"/><feMergeNode in="back"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#${id})">`+festivalArt(key)+'</g>'
}
export function overlaySVG(iso,{stamp=true,celebrate=true,drift=true,painted=true}={}){
 const info=describe(iso),{theme,seed,holidays}=info
 const random=rng(seed)
 const event=celebrate&&holidays.length>0
 let out=header('0 0 450 1000')
 if(event)out+=festiveSky(holidays[0],rng(seed+687),painted&&info.painting!==theme.id,info.month)
 // The selected local day sets the path, size and arrangement of all small marks.
 if(drift){
  out+='<g opacity=".85">'
  out+=times(event?5:12,j=>{
   let x=Math.floor(12+random()*55)
   const y=Math.floor(198+j*39+random()*34)
   return d(j%2?450-x:x,y,sig(.38+random()*.55),Math.floor(random()*72)-36,fleck(theme.motif,j))
  })
  out+=times(14,j=>{
   const x=12+Math.round(random()*114),y=Math.floor(108+random()*515)
   return d(j%2?450-x:x,y,sig(.26+random()*.53),0,j%3?sparkle(cream):c(0,0,3,cream))
  })
  out+='</g>'
 }
 if(stamp){
  // Keep the picture's sun, moon, little rainbow and hanging lanterns visible.
  const anchors=[[80,123],[372,128],[94,108],[75,103],[370,119],[84,108],
   [82,112],[371,110],[89,131],[82,101],[371,133],[375,152]]
  const special={
   lunar:[306,145], lantern:[368,191], dragon:[367,164], midautumn:[368,134],
   halloween:[368,134], christmas:[365,163], sparks:[362,139], valentines:[354,152],
   qixi:[309,151], easter:[362,149]
  }
  const [ax,ay]=event?(painted&&special[info.painting]||[368,195]):anchors[info.month-1]
  const x=ax+Math.floor(random()*11)-5
  const y=ay+Math.floor(random()*16)-8
  out+=d(x,y,.86,(ax<220?-1:1)*(5+Math.floor(random()*8)),stampFace(info)).replace('<g','<g data-stamp="'+y+'"') // how low it sits, so a short strip of sky can lift it into view
 }
 if(event){
  out+=d(19,851,.76,-5,festivalSticker(holidays[0]))
  if(holidays[1])out+=d(287,829,.71,5,festivalSticker(holidays[1],true))
 }
 return out+'</svg>'
}
