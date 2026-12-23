/**
 * Little holiday still lifes for the corner of a travel postcard.
 * Each group is self-contained, with a 200 × 160 design area and floor at y = 150.
 */
const ink='#55373a', milk='#fff2cf', cream='#fffaf0', coral='#f17563', red='#d84f48',
  gold='#ffbe50', lemon='#ffe28a', pink='#ffafa3', rose='#ed8390', plum='#926baa',
  sky='#95d3ef', blue='#547ba8', jade='#78b695', pine='#3e846f', lime='#bcdd7a',
  toast='#cf8051', honey='#f4b56d', mocha='#9d5d43', none='none'
const g=(x,y,s,a,body)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${body}</g>`
const p=(d,f,b=ink,w=2.9)=>`<path d="${d}" fill="${f}" stroke="${b}" stroke-width="${w}"/>`
const paint=(d,f)=>p(d,f,none)
const line=(d,col=ink,w=2.5)=>p(d,none,col,w)
const e=(x,y,u,v,f,b=none,w=2.8)=>`<ellipse cx="${x}" cy="${y}" rx="${u}" ry="${v}" fill="${f}" stroke="${b}" stroke-width="${w}"/>`
const c=(x,y,r,...colors)=>e(x,y,r,r,...colors)
const box=(x,y,u,v,r,f,b=ink,w=2.8)=>`<rect x="${x}" y="${y}" width="${u}" height="${v}" rx="${r}" fill="${f}" stroke="${b}" stroke-width="${w}"/>`
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const mirror=(x,body)=>`<g transform="translate(${x} 0)">${body}<g transform="scale(-1 1)">${body}</g></g>`
const gleam=(x,y,s=1,f=gold)=>g(x,y,s,0,paint('M0-11Q1-1 9 0Q1 1 0 11Q-1 1-9 0Q-1-1 0-11',f))
const star=(x,y,s=1,a=0,f=lemon)=>g(x,y,s,a,p('M-3-14Q0-21 3-14L6-7 14-6Q20-5 15 0L10 5 11 13Q12 19 6 16L0 12-6 16Q-12 19-11 13L-10 5-15 0Q-20-5-14-6L-6-7Z',f,ink,2.4))
const heart=(x,y,s=1,a=0,f=coral)=>g(x,y,s,a,p('M0 16C-8 11-19 3-16-7Q-12-18 0-10Q12-18 16-7C19 3 8 11 0 16Z',f,ink,2.5)+line('M-11-4q1-4 5-4',cream,2.6))
const face=(x,y,s=1,happy=false)=>g(x,y,s,0,mirror(0,e(19,6,5,2.9,'#fa948a')+(happy?line('M8 1Q11-6 15 1',ink,3):e(12,0,3,3.9,ink)+c(11, -1.4,1.1,cream)))+line('M-4 3Q0 9 4 3',ink,2.3))
const sprig=(x,y,s=1,a=0,f=jade)=>g(x,y,s,a,p('M0 0Q-14-25 4-41Q21-20 0 0Z',f,ink,2.3)+line('M0 0 3-28',pine,2))
const daisy=(x,y,s=1,f=cream,m=gold)=>g(x,y,s,0,repeat(6,i=>g(0,0,1,i*60,e(0,-10,6.8,9.1,f,ink,1.9)))+c(0,0,7,m,ink,2))
const bow=(x,y,s=1,a=0,f=coral)=>g(x,y,s,a,mirror(0,p('M2 4Q11 8 21 20L12 19 8 25 0 4Z',f,ink,2.4)+p('M3-3C19-18 27-14 25 1S13 13 3 5Z',f,ink,2.5)+line('M5 1 14-2',ink,1.9))+box(-6,-6,12,13,4,f,ink,2.3)+line('M-2-3H1',cream,1.7))
const ring=(x,y,s=1)=>g(x,y,s,0,c(0,0,11,none,ink,9)+c(0,0,11,none,cream,5)+line('M-11-2v4M11-2v4M-2-11h4M-2 11h4',coral,5))
const sparks=(x,y,s=1,a=0,f=coral)=>g(x,y,s,a,repeat(10,i=>g(0,0,1,i*36,line('M0-16Q-2-26 1-33',i%2?gold:f,4.8)+c(1,-42,2.9,i%2?f:gold)))+gleam(0,0,1.25,gold))

function party(){
  return sparks(51,50,.94,8,rose)+sparks(149,72,1,-9,blue)+
    g(96,86,1,-31,p('M-23-4Q-27-14 0-14T23-4L6 65Q0 75-6 65Z',coral)+
      paint('M-20 4 21 0 18 12-17 19ZM-14 30 16 23 13 34-11 42ZM-8 53 10 45 7 57-6 63Z',lemon)+
      p('M-23-4L-6 65Q0 75 6 65L23-4',none)+e(0,-4,23,9,'#ac4d45',ink)+
      line('M-13 0C-46-26-8-39-15-22S-59-29-47-49',pine,5)+
      line('M13 0C43-15 9-39 15-20S58-31 49-44',rose,5))+
    star(96,49,1.78,11,lemon)+face(96,51,.78,true)+gleam(22,109,1.2)+star(162,28,.58,18,coral)+
    line('M27 136q5-16 21-8t4-4-4 14 31-3',blue,5)+line('M144 141l10-13m24 2-3-12',gold,5)
}
function letters(){
  return heart(45,40,.82,-18,rose)+heart(139,36,1.33,9,coral)+heart(177,45,.52,23,rose)+
    gleam(96,18,.8)+gleam(38,74,1.1)+gleam(164,128,1.2)+
    g(97,102,1,-9,
      mirror(0,p('M45-18C59-21 81-38 87-33Q94-26 80-16C94-15 81-2 73 1Q84 3 70 12Q60 18 47 12',cream)+
       line('M48-6Q68-12 80-23M49 4Q61 3 71-3',honey,2.6))+
      box(-56,-37,112,74,8,milk)+p('M-54 32L-11-3Q0-9 11-3L54 32Q52 37 47 37H-47Q-53 37-54 32Z','#ffdaae',mocha,2)+
      p('M-54-33Q-53-37-47-37H47Q53-37 54-33L5 6Q0 10-5 6Z',cream)+
      heart(0,6,1.42,0,coral)+face(0,7,.7,true)+line('M-40 28h9m53 0h15',cream,3))
}
function lion(){
  const eyes=mirror(100,
    p('M35 45C43 15 79 19 72 47Q70 60 48 61',coral)+p('M47 44Q59 29 64 41Q66 49 54 52Z',gold)+
    p('M40 67C17 57 10 81 17 92Q10 113 31 115Q33 131 58 122',coral)+
    p('M49 94q-24 5-20-9t14 0',none,lemon,5)+
    c(34,68,30,cream,ink,3.4)+c(34,70,21,pine,ink)+c(32,71,15,ink)+c(28,64,5.5,cream)+c(40,75,3.5,milk)+
    p('M5 54Q28 24 61 50C72 49 73 37 63 35Q62 25 51 26Q42 14 33 24Q20 15 14 30Q-1 28-2 41Z',cream)+
    line('M18 35Q30 26 43 34','#edbb82',3))
  return gleam(18,44,1)+gleam(185,115,.83)+
    p('M65 116L64 139Q64 152 78 144Q85 155 94 146Q100 154 106 146Q116 156 123 144Q137 152 136 139L135 116',cream)+
    box(47,87,106,49,22,red)+box(55,91,90,37,18,'#753a41')+
    p('M61 119Q100 129 139 119L145 130Q100 146 55 130Z',gold)+
    box(48,30,104,70,26,coral)+eyes+
    c(100,35,20,gold,ink)+c(100,35,13,red,ink,2.2)+gleam(100,35,.96,lemon)+
    p('M86 86Q100 77 114 86Q128 81 136 92Q158 92 155 106Q149 120 133 113Q125 124 112 114Q100 122 88 114Q75 124 67 113Q51 120 45 106Q42 92 64 92Q72 81 86 86Z',cream)+
    p('M86 79Q100 65 114 79Q132 77 131 92Q129 104 115 98Q101 106 85 98Q71 104 69 92Q68 77 86 79Z',coral)+
    mirror(100,c(17,90,4.3,ink)+line('M5 67l6-5',gold,3))+line('M94 80q6-4 12 0',cream,3)
}
function lantern(x,y,s,angle,f,rib){
  return g(x,y,s,angle,
    line('M-12-36v-8a12 12 0 0 1 24 0v8')+
    p('M-5 34L-9 68Q0 73 9 68L5 34',red)+line('M-2 48v18m5-18v18',coral,2.4)+
    box(-13,-43,26,13,3,gold)+box(-13,28,26,13,3,gold)+
    box(-35,-34,70,67,25,f)+e(0,-1,21,33,none,rib,2.3)+line('M0-33V32',rib,2.3)+
    line('M-27-14Q-26-22-20-25',cream,3.8)+c(0,0,15,lemon,ink,2.3)+
    daisy(0,0,.59,coral,milk)+c(0,43,5.5,lemon,ink,2))
}
function lanterns(){
  return gleam(56,11,.81)+gleam(154,28,.9)+gleam(176,120,.93)+
    lantern(61,80,.96,-8,'#ffac61','#df694f')+
    lantern(127,73,1.08,8,'#ee6252',red)+gleam(18,80,.8,cream)+
    gleam(148,137,.58)+gleam(108,121,.75,cream)
}
function swallow(x,y,s,a){
  return g(x,y,s,a,p('M-31 6C-16 3-21-8-6-5Q-14-26 1-35Q0-22 12-12L26-22 20-9 34-8 14 0Q0 15-15 9Z','#536887')+
    paint('M-20 6Q-9 0-3 3Q3 8 10 2Q-5 15-20 6Z',milk)+c(-11,-1,1.8,cream))
}
function spring(){
  return p('M15 8Q54 9 89 49Q61 28 15 20Z',mocha)+
    paint('M15 15Q19 25 43 15L22 11M43 15Q58 5 79 17L58 20Z',jade)+repeat(3,i=>g(28+21*i,16+8*i,1,i*1.5,line('M0 0Q2 29-9 62','#498d68',2.4)+
      paint('M0 9Q-12 12-13 29L0 15M0 16Q10 17 7 37L-1 23M-3 36Q-18 43-20 60L-4 44M-6 49Q1 59-4 74L-10 58','#7db878')))+
    swallow(139,49,1.15,9)+swallow(168,75,.57,-7)+
    p('M25 120Q96 68 185 118Q154 171 25 120Z',jade)+
    e(94,132,69,15,pine,ink)+
    [ [94,106],[58,124],[119,124] ].map(([x,y])=>g(x,y,1,0,p('M-27-2Q-26-31 0-31Q27-30 27-2C27 16-27 16-27-2Z','#91c66f')+line('M-17-14q3-8 11-9',milk,3.5)+line('M6 6Q17 6 22-1','#679f64',2.6))).join('')+
    daisy(42,133,.79)+daisy(151,129,.93)+sprig(152,120,.72,26,lime)
}
function bun(x,y,s,a){
  return g(x,y,s,a,
    p('M-27-13C-54-82-16-78-9-24L7-24C15-79 50-73 27-14',cream)+
    mirror(0,g(19,-37,1,14,e(0,0,6,20,pink)))+
    p('M-34 0Q-31-25 0-25T34 0C40 32-40 32-34 0Z',cream)+
    face(0,1,1.1)+line('M-2 1h4',mocha,2)+
    mirror(0,e(25,21,8,7,cream,ink,2.4)))
}
function egg(x,y,s,a,f,mode){
  return g(x,y,s,a,
    p('M0-31C18-31 36 25 0 25S-18-31 0-31Z',f)+
    (mode?line('M-18-5L-10 0L-4-6L3 0L10-6L18-2M-18 8L-10 13L-4 7L3 13L10 7L18 11',cream,4):daisy(0,2,.6,cream,gold))+
    line('M-10-13Q-7-20-3-21',cream,3.2))
}
function easter(){
 return line('M30 110C20-13 180-13 170 110',ink,14)+line('M30 110C20-13 180-13 170 110',honey,8)+
   bun(98,70,1,-4)+egg(49,98,.9,-25,rose,true)+egg(149,96,.98,18,jade,false)+egg(80,108,1,-16,lemon,false)+egg(116,105,1,13,'#b6a4de',true)+
   p('M29 106Q39 147 58 147H143Q163 147 171 106',honey)+
   line('M46 129H154M50 139H150M58 109L69 145M81 109L85 145M141 109L130 145M118 109L114 145',toast,2.6)+
   box(22,102,156,16,8,'#ffd589')+line('M35 108H61',cream,3)+
   daisy(32,116,.81,milk)+daisy(167,115,.82,pink)+bow(100,117,1.19,0,coral)+
   gleam(47,18,.87)+gleam(173,32,1.07)
}
function earth(){
  return sprig(100,43,1.08,-52,lime)+sprig(100,43,1.12,40,jade)+
    c(100,92,57,sky,ink,3.1)+
    paint('M47 73Q59 43 88 38Q78 50 92 54C102 65 72 58 82 71Q86 81 62 79Q51 96 45 83ZM112 38Q142 46 154 78Q146 82 135 75Q107 82 109 68Q127 60 110 59Q104 46 112 38Z',jade)+
    paint('M49 114Q54 94 68 106Q80 107 80 120Q90 128 78 141Q57 132 49 114ZM104 144Q91 125 112 119Q134 121 132 107Q132 97 154 100Q147 140 104 144Z','#a4ce70')+
    line('M64 63Q69 54 83 50',cream,5.2)+face(100,93,1.53,true)+
    sprig(54,138,.98,-67)+sprig(47,141,.83,-19,lime)+sprig(145,138,1.1,63,lime)+
    daisy(150,129,1,cream)+daisy(46,132,.86,milk)+gleam(27,72,1.15)+gleam(162,52,.88)+gleam(178,85,.76,cream)
}
function rosebud(x,y,s,a,f){
  return g(x,y,s,a,p('M-20-10Q-21-21-9-20Q-6-28 3-22Q16-26 17-15Q29-11 22-1Q27 9 15 13Q12 23 1 18Q-9 26-15 14Q-28 14-23 2Q-31-8-20-10Z',f)+
    line('M-14 4Q-21-6-9-10Q-4-18 3-12Q12-16 13-5Q22 3 10 7Q6 16-3 9Q-14 12-14 4M-8 0Q-7-8 1-6Q9-7 7 1T-2 4Q-5 0 0-1',red,2.7)+
    line('M-16-11l4-3',cream,2.4))
}
function bouquet(){
  return sprig(52,85,1.09,-59)+sprig(65,66,1.04,-20,lime)+sprig(123,48,1.06,20)+sprig(149,79,1,-1,lime)+sprig(141,87,1.08,63)+
    p('M27 65L97 13L177 71L121 131H82Z',milk)+rosebud(75,45,1,-6,pink)+
    rosebud(122,51,1.26,7,rose)+daisy(135,75,1)+rosebud(48,76,.94,-28,coral)+
    rosebud(89,74,1.11,17,'#f8878d')+daisy(117,92,.95,milk)+daisy(75,93,.77,cream)+
    p('M30 81Q83 74 131 141L76 147Z',milk)+p('M64 139Q94 86 171 82L130 149Z','#ffe0ab')+
    line('M84 136L136 100',honey,2.9)+bow(99,116,1.2,7,'#ed7089')+
    heart(33,25,.7,-18)+heart(172,37,.6,22,rose)
}
function dragon(){
  return g(130,78,1,-5,line('M0-44V49',ink,10)+line('M0-44V49',toast,5)+
    p('M-4-36Q-16-41-11-64L11-64Q16-41 4-36Z',honey)+line('M-4-58H3',milk,2.7))+
    p('M147 113Q171 104 166 75L183 89L190 81Q193 116 160 123Z',jade)+
    p('M67 96L90 50Q97 37 106 50L133 95Z',lime)+
    p('M68 93L113 62L132 96Z',jade)+line('M95 51L106 95M79 76L122 80',milk,4)+bow(101,77,.47,6,lemon)+
    p('M48 97Q92 105 173 92L157 125Q90 144 47 124Z','#f4b044')+
    repeat(4,i=>g(80+21*i,111-i*.8,1,0,p('M-11-5Q0 17 11-5',coral,ink,2.3)))+
    line('M49 96Q91 105 171 93',ink,10)+line('M49 96Q91 105 171 93',red,5)+
    p('M29 58L21 28Q38 34 45 44L47 20Q67 31 69 47L88 34Q90 53 74 63Q84 58 94 65L76 80L86 91L67 95L77 109L54 122L35 98Z',coral)+
    p('M35 98Q16 99 13 87C9 67 30 68 35 65Q35 45 57 47Q84 50 65 84Q52 99 71 120L43 117Z',jade)+
    p('M14 88Q38 97 53 81Q51 110 23 106Q10 102 14 88Z',milk)+c(48,63,13.5,cream,ink)+c(44,63,8,ink)+c(41,60,2.5,cream)+
    line('M36 51Q46 39 59 52',ink,10)+line('M36 51Q46 39 59 52',lemon,5)+
    c(22,78,3.3,ink)+line('M26 87Q38 92 53 80Q78 65 88 78',gold,3.5)+
    p('M9 127Q19 105 34 118Q46 132 60 121Q74 110 89 121Q109 137 125 121Q142 108 156 120Q171 131 187 119L178 134Q113 159 24 137Z',sky,blue,2.7)+
    line('M32 131Q48 140 62 131M96 133Q113 141 126 132M140 126L147 126',cream,4)+
    gleam(153,52,.84)+gleam(10,48,.66)
}
function bear(x,y,s,a,coat,fur){
  return g(x,y,s,a,
    p('M-44 56Q-44 11 0 10Q44 11 44 56L35 60H-35Z',coat)+
    mirror(0,c(31,-26,16,fur,ink)+c(31,-26,9,mocha))+
    p('M-41-3Q-37-37 0-37Q37-37 41-3C47 36-47 36-41-3Z',fur)+
    e(0,10,15,10,milk)+face(0,1,1.3)+e(0,6,5,3,ink)+line('M0 7V9Q-4 15-7 10M0 9Q4 15 7 10',ink,2)+
    bow(0,32,.88,0,coral)+line('M-27-20Q-23-25-17-26',milk,3))
}
function dad(){
 return heart(127,23,.89,10)+heart(170,45,.55,15,rose)+gleam(26,17,.77)+
   bear(75,73,1.12,-6,blue,'#b97950')+bear(137,97,.82,5,sky,honey)+
   e(37,137,17,11,honey,ink)+e(87,138,17,11,honey,ink)+e(122,141,12,8,milk,ink)+e(157,141,12,8,milk,ink)+
   g(171,117,1,23,e(0,0,10,15,'#b97950',ink))+g(30,110,1,21,e(0,0,12,17,'#b97950',ink))
}
function ferry(){
  const petals=repeat(5,i=>g(0,0,1,72*i,p('M-3 4Q-17-5-13-19Q-10-30 0-25Q12-34 14-20Q17-9 3 3Z',i%2?'#ec7292':'#fa8ca1',ink,2)+line('M0-2L-4-16',red,2.3)))
  return gleam(21,72,1.1)+gleam(175,37,.99)+
    box(98,19,15,34,3,pine)+box(88,37,62,32,9,milk)+
    box(83,33,72,9,4,pine)+box(41,60,124,47,7,milk)+
    repeat(6,i=>box(61+17*i,72,11,15,3,'#76bbd0',ink,2))+
    box(37,56,132,10,5,pine)+
    p('M14 96Q109 90 184 98L159 133H45Z',milk)+
    p('M24 108Q110 104 176 109L158 134H47Z','#3a8576')+
    line('M39 119L166 119',jade,3)+ring(63,104,.93)+ring(145,104,.93)+
    g(56,46,1.19,-8,petals+c(0,0,7,lemon,ink,2)+line('M2 2Q11-5 22 1M3 6Q11 3 20 9',milk,2)+c(22,1,2.8,gold)+c(20,9,2.9,gold))+
    line('M15 136Q33 125 50 136T86 136T122 136T158 136T190 136','#65a9bc',8)+line('M44 146H87M99 146H125M138 146H157',sky,4)
}
function qixi(){
  const magpie=
   p('M80 57Q97 68 83 93Q65 119 40 105L6 125 26 93 42 64Q52 45 64 46Q75 46 80 57Z','#4a5479')+
   p('M80 78Q71 74 67 84Q62 100 42 102Q68 116 82 92Q88 83 85 76Z',cream,none)+
   p('M52 75Q48 93 19 93Q35 65 52 75Z','#82adc7',ink,2.2)+
   line('M24 91L45 77',milk,2.5)+p('M83 60L97 68L83 73Z',gold,ink,2.4)+
   c(70,61,5.5,ink)+c(71,60,2.4,cream)+e(71,71,5.5,3.1,rose)+
   line('M54 104v5h6M65 102v4l5-2',ink,3)
  return line('M20 138Q97 52 180 138',plum,19)+line('M20 138Q97 52 180 138','#c4b7f2',13)+
    mirror(100,g(-100,0,1,0,magpie))+heart(100,35,1.39,0,rose)+
    star(100,98,.98,0,lemon)+star(47,117,.71,12,lemon)+star(153,117,.71,-12,lemon)+
    gleam(33,27,1.09)+gleam(167,27,.98)+gleam(80,132,.69,plum)+gleam(119,134,.9,plum)+
    line('M20 58Q27 48 35 46M180 58Q173 48 165 46',gold,3)
}
function mooncake(x,y,s,a){
 return g(x,y,s,a,
  p('M-37-9H37V10Q37 19 27 18Q24 24 13 22Q2 29-9 23Q-22 25-27 19Q-38 20-37 11Z',toast)+
  line('M-27 4V16M-14 7V19M2 8V21M16 5V19M28 3v11',mocha,2.3)+
  p('M-36-11Q-40-19-28-20Q-23-26-13-24Q-5-31 6-25Q20-28 25-21Q37-21 36-13Q42-7 34-3Q35 5 24 6Q20 12 8 10Q1 16-11 10Q-23 11-26 6Q-37 7-36-2Q-42-7-36-11Z',honey)+
  e(0,-7,28,12,lemon,toast,2.4)+
  g(0,-7,'1.43 .67',13,daisy(0,0,.91,gold,toast)))
}
function moon(){
  return c(108,73,63,lemon,'#bd7140',3)+
    c(145,58,13,'#ffd06a')+c(115,29,7.3,'#ffd06a')+c(76,92,14,'#ffd06a')+
    line('M129 23Q149 29 157 49',milk,4)+gleam(176,36,1.2)+gleam(22,32,1)+gleam(132,72,.73,cream)+
    box(27,102,54,43,13,cream)+c(32,129,12,cream,ink)+
    bun(70,90,1.19,-6)+e(58,140,14,8.5,cream,ink)+
    mooncake(131,119,1.22,0)+daisy(95,131,.88,cream,gold)+gleam(176,95,1)
}
function nationalDay(){
 return sparks(49,58,1.08,-6,coral)+sparks(153,52,.99,17,red)+
   star(100,25,.96,0,gold)+star(18,84,.53,-16,lemon)+star(182,80,.58,13,lemon)+
   box(36,102,128,35,3,red)+box(55,70,90,38,4,coral)+
   repeat(5,i=>box(65+15*i,74,9,18,3,pine,ink,2.4))+
   p('M41 92H159Q163 101 179 92Q178 112 151 112H49Q22 112 21 92Q37 101 41 92Z',gold)+
   p('M69 51Q100 34 131 51Q142 67 165 61Q162 79 145 79H55Q38 79 35 61Q58 67 69 51Z',gold)+
   line('M43 69H157M36 103H164','#da8543',3)+line('M76 57 70 65M91 54 89 65M109 54 111 65M124 57 130 65M98 97h5',milk,3)+
   p('M22 148V118H178V148Z',red)+box(16,111,168,10,3,milk)+
   [39,69,100,131,161].map((x,i)=>g(x,148,i===2?1:.75,0,p('M-11 0V-11A11 11 0 0 1 11-11V0Z','#783f3f',ink,3))).join('')+gleam(100,62,.85,cream)
}
function climb(){
 return p('M13 127L54 61L65 72Q99 27 105 29L183 132L175 143H20Z','#9bb9bb')+
   p('M75 59L100 26Q105 20 111 27L138 62L117 55 112 65 101 53 96 61 89 54Z',cream,ink,2.3)+
   line('M104 25V6',ink,4)+p('M105 6L128 13 105 22Z',coral,ink,2.2)+gleam(154,46,1.1)+gleam(22,53,1)+
   p('M12 122Q58 87 113 110Q166 94 189 128L173 143H21Z','#a3c46b')+
   g(62,103,1,-7,box(-14,-61,28,23,7,toast)+box(-39,-40,78,81,20,'#478e82')+
    box(-43,3,86,32,8,jade)+box(-30,-26,60,69,13,jade)+
    box(-34,-37,68,35,10,'#82c9a3')+
    box(-9,-25,18,30,4,toast)+box(-8,-15,16,11,3,gold)+
    box(-24,13,48,23,5,'#f9c071')+line('M-17 20H17',toast,2.7)+
    box(-45,-49,90,18,9,coral)+mirror(0,box(19,-51,9,22,3,gold,ink,2.2)))+
   g(141,114,1,10,box(-19,-24,38,58,9,milk)+box(-17,-40,34,19,5,red)+
    box(-19,-23,38,11,4,coral)+line('M-10-3V21','#efc690',3)+heart(3,8,.52,-9,coral))+
   daisy(101,136,.8,milk)+daisy(167,135,.8,gold,toast)
}
function october(){
 return gleam(17,60,.9,gold)+gleam(136,23,.83,plum)+
   p('M136 82Q133 57 153 57T171 82Q171 102 190 106Q181 133 161 121Q149 132 136 119Q127 122 117 110Z',cream)+
   e(148,77,3.5,5,ink)+e(163,77,3.5,5,ink)+e(155,86,3,4,ink)+
   p('M137 36Q153 27 157 38L159 28 166 34 172 27 174 38Q180 31 192 35Q185 37 184 45Q176 41 175 49Q165 58 153 47Q149 41 143 46Q143 38 137 36Z','#594467')+
   c(162,42,1.7,lemon)+c(170,42,1.7,lemon)+
   e(82,104,65,42,'#f59349',ink,3)+e(83,104,41,44,'#ffa342',ink,2.3)+e(83,106,21,43,'#ffb24b','#cc602b',2.1)+
   p('M39 96L55 79 66 99ZM99 99L110 79 126 96ZM45 112L61 116 66 124 72 118 91 118 95 125 102 117 120 111Q89 156 45 112Z','#623844',ink,2.3)+
   g(80,65,1,-11,p('M-42-2L-19-41Q-12-68 23-43L37-32Q11-38 25-15L36 0Z','#665683')+
    p('M-35-13Q-3-8 26-15L34 1H-41Z',plum)+
    box(-58,-4,116,13,6,'#665683')+box(-12,-17,25,18,3,gold)+box(-5,-11,11,6,1,'#744f6c',none)+
    gleam(-10,-31,.88,lemon))+
   g(158,132,1,-14,p('M-15 7L-3-16Q0-20 4-16L16 7Q20 16 9 16H-9Q-20 16-15 7Z',cream)+
    paint('M-6-6H7L14 7H-13Z','#ff9947')+line('M-13 10H14',gold,6))
}
function riceBall(x,y,s,f){
  return g(x,y,s,0,c(0,0,21,f,ink,2.5)+line('M-15-7Q-13-14-5-16',cream,3.2)+face(0,0,.77,true))
}
function tangyuan(){
  return gleam(20,44,1.1)+gleam(177,60,.87)+
   line('M54 40Q42 30 54 22Q63 15 55 8M88 36Q76 26 82 19Q91 10 83 6','#e1ac81',4.1)+
   box(70,131,60,17,5,red)+
   p('M20 78C24 161 176 161 180 78Z',coral)+
   line('M30 96Q100 135 170 96',red,5)+
   e(100,78,80,27,milk,ink)+e(100,78,72,21,'#f4ca97','#c58656',2)+
   g(105,80,1,-32,p('M0-12H57Q80-15 83-8Q86 1 72 1L37 5Q12 29-9 12Q-22-2 0-12Z',cream)+
    line('M46-5 75-7',sky,3))+
   riceBall(68,69,1.1,milk)+riceBall(126,42,1.06,pink)+riceBall(134,75,.86,'#ccdd9d')+
   line('M70 90Q84 98 99 97M112 95h7',cream,2)+
   e(100,108,9,8,gold,ink,2)+c(100,108,3,red)+
   mirror(100,paint('M15 107Q25 103 42 101Q37 107 40 113L17 112Z',gold))+
   line('M39 105l7 7',cream,3.4)
}
function holly(x,y,s=1,a=0){
  return g(x,y,s,a,mirror(0,p('M0 0Q12 0 13-10Q22-7 28-16Q28-6 36-4Q27 3 30 10Q18 5 13 13Q8 7 0 7Z',jade,ink,2.4)+line('M2 3L26-2',pine,2.3))+
   c(-6,0,7,red,ink,2)+c(5,-4,7,coral,ink,2)+c(3,7,7,red,ink,2)+c(-8,-2,1.7,milk))
}
function stocking(){
 return gleam(34,42,.94)+gleam(164,105,1.15)+gleam(169,132,.8,cream)+
   g(109,55,1,13,
    line('M-20 6V-24A11 11 0 0 0-42-24V-19',ink,19)+
    line('M-20 6V-24A11 11 0 0 0-42-24V-19',cream,14)+
    line('M-27-9L-13-13M-27-21L-14-26M-34-28L-25-41M-40-27L-46-35',red,5.5)+
    g(18,1,1,8,box(-22,-32,44,38,5,lemon)+box(-25,-33,50,10,3,gold)+box(-5,-33,10,36,0,pine,ink,2.2)+bow(0,-34,.67,0,jade))+
    p('M-37 12H38L34 57Q37 92-9 95L-55 93C-90 90-88 46-56 45L-35 44Z',coral)+
    p('M-50 45Q-67 65-53 93C-89 93-91 43-50 45Z',milk)+
    p('M35 52Q11 52 7 93Q40 88 35 52Z',milk)+
    box(-45,-3,89,26,9,cream)+
    line('M-35 14H35',milk,4)+line('M-45 85H-12Q3 85 6 79',red,2.6)+
    star(-13,53,1.1,-8,lemon)+face(-13,54,.58)+holly(27,10,.87,15))
}
function gift(x,y,s,a,f=coral,ribbon=lemon){
 return g(x,y,s,a,box(-24,-17,48,37,4,f)+box(-27,-20,54,12,3,f)+
   box(-6,-20,12,40,1,ribbon,ink,2)+bow(0,-21,.75,0,ribbon))
}
function tree(){
  const bough=(x,y,s)=>g(x,y,s,0,
    p('M-60 5Q-41 0-7-54Q0-62 7-54Q38-2 60 5Q69 18 42 16Q36 27 19 19Q4 29-10 21Q-31 26-38 18Q-70 24-60 5Z',pine)+
    p('M-45-5Q-36-8-29-21Q-27-12-13-20Q-4-10 11-21Q23-9 31-19Q34-11 46-6Q46 2 31 4Q17 10 8 2Q-8 15-19 5Q-32 11-45-5Z',jade,none)+
    line('M-40-11Q14 21 44-12',lemon,3.7)+
    [[-29,-1,coral],[1,8,lemon],[28,0,'#94d5ee']].map(([x,y,f])=>c(x,y,6.7,f,ink,2.1)+c(x-2,y-1.7,1.8,cream)).join(''))
  return sparks(43,56,.48,15,gold)+gleam(151,35,1.01,lemon)+gleam(172,62,.8)+
    box(85,105,31,44,4,mocha)+bough(100,112,1.04)+bough(100,83,.83)+bough(100,56,.64)+
    star(100,24,1.12,0,gold)+face(100,24,.53,true)+
    gift(45,126,1,-7,coral,lemon)+gift(153,127,.91,7,'#95d3ef',cream)+
    g(77,141,.72,0,c(0,0,9,coral,ink)+mirror(0,p('M7 0L27-10L24 8Z',gold,ink,2.4)))
}
function boxCat(){
 return gleam(16,67,1.3)+gleam(174,45,1.2)+gleam(53,18,.8)+
   g(54,79,1,-24,box(-29,-30,85,43,5,coral)+box(1,-28,20,38,2,lemon)+
   box(-34,-34,94,12,3,red)+bow(15,-37,1.19,0,lemon))+
   g(116,85,1,-4,p('M-43-7Q-48-68-14-42Q0-46 16-42Q49-66 43-6C63 44-66 43-43-7Z','#a9bce0')+
    mirror(0,paint('M22-38Q42-58 38-23Z',pink))+
    paint('M-39 6Q-24 3-12-8Q0-18 12-8Q24 3 39 6Q30 27 0 27Q-29 27-39 6Z',cream)+
    line('M-12-40V-30M0-42V-28M12-40V-30','#6a7da8',6)+
    face(0,-7,1.47)+line('M-49-5L-31-4M-47 3L-31 1M49-5L31-4M47 3L31 1',ink,2.7))+
   box(52,93,116,55,4,coral)+box(51,92,118,13,3,red)+box(101,92,20,56,2,lemon)+
   mirror(110,e(34,95,12,10,cream,ink))+bow(110,118,1.08,-5,gold)
}
function clock(){
 return sparks(48,54,.79,6,rose)+sparks(154,50,.95,-11,blue)+
    g(100,87,1,0,mirror(0,line('M31 38L44 58',ink,13)+line('M31 38L44 58',mocha,8)+
    line('M24-36L47-57',ink,6)+g(48,-48,1,34,p('M-22 5Q-21-16 0-16Q19-16 22 5Z',gold)+box(-24,1,48,7,3,honey)))+
    box(-11,-69,22,19,5,gold)+
    c(0,0,57,'#729cd3',ink,3)+c(0,0,49,milk,ink)+
    repeat(12,i=>g(0,0,1,i*30,line(i%3?'M0-43L0-39':'M0-43L0-35',i%3?toast:ink,i%3?2.5:4)))+
    line('M0-29L0 0L-9-35',ink,4.4)+c(0,0,5.6,gold,ink,2.2)+face(0,16,1.27,true))+
    star(27,119,.86,-13,lemon)+star(174,102,.78,14,gold)+gleam(159,142,1)+gleam(18,84,.7,cream)
}
function extraDay(){
 return line('M22 143H55M131 143H179',sky,4)+
   p('M17 135C27 108 154 106 181 128L143 133L171 139Q41 161 17 135Z',jade)+
   line('M39 137L87 131M58 125L94 127M119 136L106 131',pine,2.5)+
   g(88,55,1,-13,
     p('M-26 33Q-62 27-67 10Q-74 15-74 23Q-62 49-32 46ZM26 33Q62 28 67 10Q74 15 74 23Q62 49 32 46Z','#9dce76')+
     mirror(0,p('M12 52Q26 55 42 64L55 69Q59 62 52 58L62 55Q64 50 55 48L36 38Z','#9dce76'))+
     e(0,34,35,29,'#9dce76',ink)+e(0,41,23,19,'#eff2b4')+
     p('M-42-3Q-51-30-31-37Q-13-44-7-25H7Q13-44 31-37Q51-30 42-3C74 42-74 42-42-3Z','#aeda7b')+
     mirror(0,c(26,-18,14,'#fff4dc',ink,2.4)+c(26,-19,8.5,ink)+c(24,-22,3.5,cream)+e(27,3,7,4,pink))+
     p('M-11 3Q0 6 11 3Q10 17 0 17Q-10 17-11 3Z',rose,ink,2.4)+bow(0,31,.65,0,coral))+
    daisy(157,122,1.07,pink,lemon)+gleam(158,25,1.14)+gleam(15,40,.82)+
    line('M34 119l-13-4M143 97l13-4',gold,3.1)
}
const vignettes={
  newyear:party, valentines:letters, lunar:lion, lantern:lanterns, qingming:spring,
  easter, earth, mother:bouquet, dragon, father:dad, handover:ferry, qixi, midautumn:moon,
  national:nationalDay, chungyeung:climb, halloween:october, solstice:tangyuan, eve:stocking,
  christmas:tree, boxing:boxCat, countdown:clock, leap:extraDay
}
export function festivalArt(key){
  if(!Object.prototype.hasOwnProperty.call(vignettes,key))return ''
  return '<g stroke-linejoin="round" stroke-linecap="round">'+vignettes[key]()+'</g>'
}
