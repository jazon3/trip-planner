// Postcard Pals · one find for each day number. All paths use a 100 × 100 grid.
// The date's surrounding scalloped frame is drawn separately by the background.
export const dailyNames = [
  'Pocket camera', 'Siu mai basket', 'Red sail junk', 'Pearl milk tea', 'Lucky goldfish',
  'Bunny bun', 'Ding ding tram', 'Egg waffle', 'Flying letter', 'Paddling seal',
  'Sweet mandarins', 'Day pack', 'Field journal', 'Paper plane', 'Golden egg tart',
  'Bear on the cable car', 'Picnic basket', 'Little bonsai', 'Cloud balloon', 'Daisy boot',
  'Harbour ferry', 'Kitten tote', 'Stargazer', 'Noodle break', 'Pineapple bun',
  'Baby whale', 'City bicycle', 'Pearl shell', 'Firefly lantern', 'Postbird', 'Compass'
]

const ink='#55373a', cream='#fff2cf', white='#fffdf2', gold='#ffbe50', lemon='#ffe586',
  coral='#f17563', blush='#ff988a', berry='#c94d50', toast='#c47846', chip='#955140',
  blue='#7ebde6', sky='#cef0f6', navy='#47648c', mint='#74bc9e', jade='#398575', rose='#f7a7bf'

const group=(t,a)=>'<g transform="'+t+'">'+a+'</g>'
const rot=(n,a,x=50,y=50)=>group('rotate('+n+' '+x+' '+y+')',a)
const tint=(fill,stroke,w)=>' fill="'+fill+'" stroke="'+stroke+'"'+(w?' stroke-width="'+w+'"':'')
const p=(d,c='none',s=ink,w=0)=>'<path d="'+d+'"'+tint(c,s,w)+'/>'
const f=(d,c)=>p(d,c,'none')
const line=(d,c=ink,w=2.3)=>p(d,'none',c,w)
const oval=(x,y,rx,ry,c,s=ink,w=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+tint(c,s,w)+'/>'
const dot=(x,y,r,c,s='none',w=0)=>oval(x,y,r,r,c,s,w)
const disc=(x,y,r,c,w=0)=>dot(x,y,r,c,ink,w)
const rect=(x,y,a,b,r,c,s=ink,w=0)=>'<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" rx="'+r+'"'+tint(c,s,w)+'/>'
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const at=(x,y,q,a)=>group('translate('+x+' '+y+') scale('+q+')',a)
const glint=(x,y,q=1,c=gold)=>at(x,y,q,f('M0-11Q1-2 8 0Q1 2 0 11Q-1 2-8 0Q-1-2 0-11',c))
const heart=(x,y,q=1,c=coral)=>at(x,y,q,p('M0 9C-19-3-7-14 0-6C7-14 19-3 0 9Z',c,ink,2)+line('M-6-3l1-1',cream,2))
const star=(x,y,q,c=lemon)=>at(x,y,q,p('M0-11L3-4L11-3L5 2L7 10L0 6L-7 10L-5 2L-11-3L-3-4Z',c,ink,1.9))
const face=(x,y,q=1)=>at(x,y,q,
  oval(-15,4,4.3,2.7,blush,'none')+oval(15,4,4.3,2.7,blush,'none')+
  oval(-10,0,2.45,3,ink,'none')+oval(10,0,2.45,3,ink,'none')+
  line('M-3 2Q0 7 3 2',ink,2.1))
const steam=(x,y,q=1)=>at(x,y,q,line('M-14 0c4-7-5-7-1-13M0-3c5-8-6-7-1-16M14 0c4-7-5-7-1-13','#b78370',3.5))
const petalFlower=(x,y,q=1,c=white)=>at(x,y,q,
  rep(5,i=>rot(72*i,oval(0,-7,5.5,7,c,ink,1.5),0,0))+dot(0,0,6,c)+disc(0,0,4.5,gold,1.7))
const ripples=(x,y)=>at(x,y,1,line('M-42 0q7 4 14 0t14 0t14 0t14 0t14 0t14 0',navy,3)+line('M-32 7h14m9 1h20m9-2h12',blue,3))

// Palette parameters accent and light color a scarf, strap or souvenir trim.
const pictures=[
  // 1 · Compact rangefinder
  (a,b)=>rot(-7,rect(16,19,15,9,3,gold)+rect(38,14,25,15,5,a)+
    rect(8,24,84,59,13,cream)+p('M8 42H92V65H8Z',a,ink,2)+
    f('M12 73Q17 80 26 79H75Q85 80 88 73Q73 76 12 73', '#edc690')+
    rect(69,29,14,8,2,b,ink,2)+dot(21,33,3,coral)+
    disc(48,54,23,'#fbe2a7')+disc(48,54,17,navy,2.4)+
    f('M34 59Q47 68 62 49Q65 63 51 69Q40 72 34 59',blue)+
    dot(42,48,4.8,white)+dot(51,44,2,white)+glint(55,59,.58,cream))+
    glint(85,13,.75)+glint(15,88,.52),
  // 2 · Bamboo steamer
  (a,b)=>steam(50,28,.95)+oval(50,55,41,18,toast)+
    [[51,37],[30,50],[68,51]].map(([x,y],i)=>at(x,y,i?1:.92,
      p('M-16-2Q-15-17-4-12Q1-20 8-13Q17-13 16-1L14 10Q0 19-14 10Z',i===2?cream:lemon)+
      line('M-9-4L-7 8M1-4V9M10-3L8 8','#de9044',2.7)+oval(1,-8,7,4,coral,chip,1.9))).join('')+
    p('M9 53Q46 72 91 53V72C88 92 12 92 9 72Z','#e9a663')+
    line('M10 61Q48 80 90 61M11 72Q51 91 89 72',chip,2.4)+
    line('M19 66V75M31 71V80M46 73V83M61 72V82M77 67V77',toast,2.7)+
    line('M15 59Q27 65 37 65',cream,2.1)+glint(82,18,.76,a),
  // 3 · A junk boat
  (a,b)=>line('M49 9V65M72 23V65',ink,3.6)+
    p('M46 10Q24 15 11 36L18 56Q31 49 46 52Z',coral)+
    p('M53 17Q80 27 86 52L54 50Z',berry)+
    line('M17 35Q28 25 46 24M17 45Q27 36 46 37M55 34Q68 35 79 40',ink,2)+
    f('M22 29Q33 17 42 16V20Q30 22 22 29',blush)+
    p('M19 62H75L78 53L92 51Q89 70 79 77H25Q15 72 8 57Z',toast)+
    p('M11 58Q41 67 75 62L77 55L91 51L88 60Q47 77 14 65Z',lemon,ink,2)+
    rect(40,53,22,10,2,b,ink,2.3)+line('M47 56V60M55 56V60')+ripples(50,81)+glint(17,15,.62,a),
  // 4 · Milk tea
  (a,b)=>rot(7,
    rect(56,6,9,32,2,coral)+
    p('M22 32H78L72 81Q71 88 64 88H36Q29 88 28 81Z','#efb877')+
    f('M26 41H74L73 51Q61 49 51 53T27 52Z',cream)+
    rect(17,24,66,13,6,a)+line('M25 29H47',white,3)+
    line('M31 43L34 63',white,3.6)+
    [[35,78],[46,80],[57,79],[66,75],[42,70],[54,70]].map(([x,y])=>dot(x,y,4.5,ink)).join('')+
    face(52,58,1.02))+glint(18,54,.8)+glint(83,70,.6),
  // 5 · Little fantail
  (a,b)=>rot(-10,
    p('M60 45Q74 24 91 23Q94 39 82 49Q96 61 88 77Q73 75 59 57Z',coral)+
    line('M69 47Q77 44 85 33M70 56Q80 60 84 68',berry,2.8)+
    p('M32 32Q39 10 64 23Q59 42 43 43M42 66Q54 87 66 70L57 64',coral)+
    oval(39,50,32,25,cream)+
    f('M11 44Q25 19 53 30Q63 34 66 41Q46 46 43 37Q34 31 28 42Q24 46 11 44',coral)+
    p('M50 55Q63 52 61 64Q53 67 46 61',gold,chip,2)+
    dot(25,46,4,ink)+dot(24,45,1.45,white)+oval(32,53,5,3.5,blush,'none')+
    line('M12 52Q16 56 20 51',ink,2.4)+line('M21 36Q26 32 31 32',white,2.8))+
    disc(12,22,4,b,2)+disc(24,13,5.8,sky,2)+glint(72,14,.55,a),
  // 6 · Bunny peeking out of a steamed bun
  (a,b)=>p('M11 70L17 82Q50 99 82 82L89 70Z',a)+
    p('M29 39C9 6 36-1 44 34M57 34Q78-3 87 19Q90 30 72 42',white)+
    line('M34 32L29 21M67 31L77 22',blush,5)+
    p('M11 65C10 46 30 31 47 30Q76 27 88 55C103 87 11 91 11 65Z',white)+
    f('M14 63Q44 80 87 63Q90 74 63 77Q20 81 14 63',cream)+
    face(50,57,1.55)+
    line('M32 42Q39 38 44 38', '#eccaa6',3.2)+
    petalFlower(75,40,.78,a)+glint(13,37,.65),
  // 7 · Double-decker
  (a,b)=>line('M27 9H75M50 10L41 21',ink,3.4)+
    rect(24,76,11,15,5,navy)+rect(65,76,11,15,5,navy)+
    rect(17,19,66,64,10,a)+
    rect(22,25,56,17,5,sky,ink,2.3)+rect(22,51,56,15,4,sky,ink,2.3)+
    line('M41 26V41M59 26V41M41 52V65M59 52V65',ink,2.4)+
    line('M27 34l5-5M65 37l7-7M45 61l5-5',white,3)+
    rect(14,42,72,8,3,cream,ink,2.2)+
    disc(29,74,4.7,lemon,2.2)+disc(71,74,4.7,lemon,2.2)+
    line('M44 74H56',cream,3.2)+line('M36 86H64',ink,3)+
    line('M19 91H81',navy,2.7),
  // 8 · Bubble waffle in a paper cone
  (a,b)=>rot(-7,
    p('M16 46Q10 23 27 23Q29 9 44 15Q52 3 64 13Q80 9 81 26Q94 31 81 57L53 81Z','#dd8b45')+
    [[35,25],[52,20],[69,23],[24,40],[42,37],[59,37],[76,39],[34,54],[51,53],[67,54]].map(([x,y])=>disc(x,y,8.2,gold,1.6)+line('M'+(x-4)+' '+(y-3)+'q2-3 5-2',cream,2.1)).join('')+
    p('M11 43Q45 62 87 47L54 91Q50 95 46 91Z',b)+
    p('M11 43Q34 52 65 72L54 91Q50 95 46 91Z',a)+heart(50,71,.75,cream))+
    glint(13,22,.72)+glint(86,70,.64),
  // 9 · Air mail
  (a,b)=>at(5,2,.96,rot(-12,
    p('M27 40Q22 36 11 28Q4 23 6 36Q7 42 13 46Q4 50 16 56Q7 62 25 65M73 40Q78 36 89 28Q96 23 94 36Q93 42 87 46Q96 50 84 56Q93 62 75 65',white)+
    line('M13 46L25 51M16 56L25 59M87 46L75 51M84 56L75 59',toast,2)+
    rect(22,30,56,43,6,cream)+p('M24 70L49 49L76 70',b,ink,2.4)+
    p('M23 34L45 53Q50 57 55 53L77 34',white,ink,2.6)+
    heart(50,53,1.15)+line('M26 65L31 61M69 61L74 65',a,2.2))+
    glint(33,15,.85)+glint(79,86,.7)),
  // 10 · A swimming seal and a striped ring
  (a,b)=>oval(50,66,43,19,a)+oval(50,64,33,11,cream,ink,2)+
    p('M21 62Q10 19 48 14Q85 13 79 62Q56 76 21 62Z',white)+
    oval(32,42,3.5,4,ink,'none')+oval(66,42,3.5,4,ink,'none')+
    oval(49,49,13,9,cream,'none')+oval(49,45,4.8,3.3,ink,'none')+
    line('M49 46V50Q45 55 42 50M49 50Q53 55 56 50')+
    oval(26,49,5,3,blush,'none')+oval(73,49,5,3,blush,'none')+
    line('M15 45L23 47M15 54L23 52M75 47L84 45M75 52L84 54',ink,1.8)+
    p('M33 61C34 81 10 72 21 57M66 61C65 81 88 72 78 57',white)+
    f('M35 75L42 76L41 83L33 82ZM65 75L58 76L59 83L67 82Z',cream)+
    glint(81,18,.72)+dot(16,28,4,blue),
  // 11 · Mandarins with a still-attached leaf
  (a,b)=>disc(61,52,29,'#ffb44b')+
    line('M65 33Q68 18 61 11',ink,4)+
    p('M65 23Q77 8 93 16Q89 34 65 23Z',mint)+line('M65 23L81 19',jade,2)+
    f('M75 39Q84 47 81 56Q76 55 75 39',cream)+
    disc(36,61,27,'#ff9746')+
    p('M33 37Q20 42 10 21Q28 16 33 37Z',jade)+
    line('M33 38L35 30M26 40Q29 43 37 41',ink,2.6)+
    line('M15 57Q16 50 22 47',cream,3.6)+
    face(38,63,1.15)+dot(57,72,1.5,toast)+dot(50,77,1.5,toast)+
    glint(45,17,.65,a),
  // 12 · Hiking pack
  (a,b)=>rect(36,9,28,19,8,toast)+rect(42,15,16,10,3,cream,ink,1.9)+
    rect(9,48,82,32,9,toast)+rect(17,21,66,67,15,a)+
    p('M18 37Q19 20 35 20H65Q81 20 82 37L81 42Q74 53 50 53T19 42Z',b)+
    rect(43,43,14,17,3,toast,ink,2.4)+dot(50,50,3,gold)+
    rect(27,61,46,20,6,b,ink,2.2)+
    line('M30 67H69M60 68V73',chip,2.5)+
    line('M27 32Q30 27 40 27',white,3.5)+
    heart(69,34,.71),
  // 13 · Pressed flower journal
  (a,b)=>rot(-11,rect(16,15,67,70,8,toast)+rect(20,63,61,17,6,cream,ink,2.3)+
    line('M24 74H72','#dcaf80',2)+
    p('M16 75V22Q16 12 26 12H82V68H26Q16 68 16 75Z',a)+
    line('M29 13V66',ink,2.2)+
    p('M58 69V89L66 84L74 89V69Z',coral,ink,2.1)+
    p('M55 58V42M55 55L45 47M55 55L66 48','none',jade,3.1)+
    petalFlower(55,35,1.24,b)+line('M20 28V23Q20 18 24 18',cream,2.4)),
  // 14 · Looping paper airplane
  (a,b)=>line('M10 76Q15 84 23 85M29 85Q37 84 39 79M35 77C24 75 17 64 25 61Q31 58 31 65M30 70L27 75',ink,2.5)+
    p('M8 36L91 13L73 77L53 62L37 70L34 49Z',white)+
    p('M35 49L89 14L44 57L37 70Z',a)+
    p('M37 70L44 56L54 62Z',b)+
    line('M44 56L73 76',ink,2.3)+
    heart(66,48,.75)+glint(20,17,.75)+glint(84,80,.7),
  // 15 · Egg tart
  (a,b)=>p('M10 49L19 72Q22 83 51 84Q79 83 82 72L91 48Z','#d89556')+
    line('M23 58L29 78M35 59L39 81M49 61V81M63 61L61 81M76 58L72 78',chip,2.7)+
    p('M12 35Q5 29 19 25Q22 17 34 18Q43 11 54 16Q67 11 74 22Q87 20 89 32Q98 39 89 48Q90 56 78 59Q75 66 60 64Q53 72 42 66Q29 69 25 61Q15 63 12 54Q2 46 12 35Z',gold)+
    oval(50,40,32,18,'#ffdc59',toast,2.6)+
    line('M26 35Q30 29 42 28',white,3.4)+
    oval(60,30,6,2.4,'#f5a347','none')+dot(70,35,2,toast)+
    face(49,44,1.03)+glint(13,17,.76,a)+glint(88,70,.8,a),
  // 16 · Cable car to the peak
  (a,b)=>line('M8 27L90 8M42 20L48 29H55V36',ink,3.7)+
    rot(-13,rect(29,12,31,8,4,gold),44,16)+
    rect(13,31,74,56,18,a)+rect(19,38,62,34,9,sky,ink,2.1)+
    line('M24 51L32 43M66 49L72 43',white,3.3)+
    disc(35,51,7,toast,2.2)+disc(65,51,7,toast,2.2)+
    p('M30 71Q25 48 50 48T70 71Z','#eaaa73',ink,2.3)+
    face(50,61,.96)+dot(50,62,2.4,ink)+
    rect(24,71,52,9,4,b,ink,2.1)+
    line('M25 31H75',ink,3.1),
  // 17 · Picnic
  (a,b)=>p('M13 42H87L78 80Q77 85 69 85H31Q24 85 22 80Z','#eba763')+
    line('M26 54L33 84M40 56L43 84M59 56L57 84M74 54L67 84M20 66H81M23 76H77',chip,2.2)+
    rot(29,rect(51,7,17,54,9,cream)+line('M53 21L61 25M53 30L61 34M53 39L61 43',toast,3),60,34)+
    disc(31,40,14,coral)+line('M32 29L35 21',ink,3)+
    p('M34 25Q21 28 20 15Q34 13 34 25',mint,ink,2.1)+
    rect(9,43,82,13,4,gold)+
    p('M21 44H62L48 67Q45 73 41 69Z',b,ink,2.2)+
    line('M33 47L44 61L53 47M36 55H51',a,3.8)+
    p('M24 48Q27 14 50 14Q74 14 77 48','none',ink,8)+
    line('M24 48Q27 14 50 14Q74 14 77 48','#eab06c',3.5)+
    disc(24,49,4.5,toast,2)+disc(77,49,4.5,toast,2),
  // 18 · Miniature tree
  (a,b)=>p('M41 69C58 47 28 45 45 28H54Q42 45 58 44L68 34V43Q54 48 59 67Z',toast)+
    p('M14 38Q5 35 13 24Q16 19 23 19Q29 6 43 12Q56 4 62 17Q75 16 74 30Q72 36 61 35Q54 43 42 36Q36 43 26 38Q20 42 14 38Z',mint)+
    p('M53 54Q45 46 57 41Q64 31 74 36Q88 31 91 47Q92 57 76 54Q64 61 53 54Z',jade)+
    line('M20 28Q23 24 28 25Q31 19 37 18',cream,3)+
    line('M59 46Q66 40 71 42','#b8e58b',3)+
    p('M22 69H78L71 86H29Z',a)+rect(16,60,68,12,4,b)+
    line('M25 67H39',white,3)+petalFlower(45,25,.75,rose),
  // 19 · Balloon ride
  (a,b)=>p('M28 54L41 76M72 54L59 76M49 57V78','none',ink,2.8)+
    p('M37 74H63L61 88H39Z',toast)+rect(35,73,30,7,3,gold,ink,2.2)+
    p('M40 64Q18 48 18 31C18 0 82 0 82 31Q82 48 60 64Z',a)+
    p('M44 64Q24 20 50 8Q76 20 56 64Z',b,ink,2.3)+
    line('M20 39Q29 49 36 39Q49 49 63 39Q74 49 80 39',ink,2.2)+
    disc(36,40,4,gold,2)+disc(63,40,4,gold,2)+
    p('M9 66Q7 60 14 59Q19 48 29 58Q39 57 37 66Z',white,ink,2.1)+
    heart(50,29,.9)+glint(83,15,.85)+glint(80,62,.55),
  // 20 · A flower found after a shower
  (a,b)=>line('M32 47Q36 29 21 21M40 48Q37 32 55 23',jade,4.7)+
    p('M34 41Q8 36 12 22Q26 25 34 41M47 38Q60 24 73 32Q62 43 47 38',mint,ink,2.3)+
    petalFlower(27,21,.97,rose)+petalFlower(57,23,1.06,white)+
    p('M20 43H58V59Q90 59 90 81H19Z',a)+
    rect(16,37,47,12,4,b)+rect(16,77,76,10,4,'#edab63')+
    line('M27 55V69M74 67Q80 68 81 71',white,3)+heart(44,62,.95)+
    p('M79 52Q77 50 84 39Q96 55 84 56Q80 56 79 52',blue,ink,2.1),
  // 21 · Cross-harbour ferry
  (a,b)=>line('M34 34V11',ink,3.2)+p('M34 10H55L49 16L55 23H34Z',coral,ink,2.1)+
    rect(25,28,53,31,6,cream)+rect(17,42,66,25,4,white)+
    rect(22,25,59,7,3,jade,ink,2)+
    line('M32 36V41M43 36V41M54 36V41M65 36V41',navy,5.2)+
    line('M24 49V56M36 49V56M48 49V56M60 49V56M72 49V56',navy,6)+
    p('M9 60Q51 66 92 55L81 77H24Z',jade)+line('M18 66Q55 71 83 63',cream,2.9)+
    disc(71,65,10,coral,2.2)+line('M71 58V72M64 65H78',cream,4.1)+disc(71,65,5,jade,1.6)+
    ripples(50,80)+glint(78,13,.75,a),
  // 22 · Kitten in a tote
  (a,b)=>p('M26 54V33Q29 10 49 10Q74 11 74 35V54','none',ink,9)+
    line('M26 54V33Q29 10 49 10Q74 11 74 35V54',toast,4)+
    p('M28 40L30 22Q31 18 44 30Q52 28 58 30Q70 19 72 23L73 40Q87 65 51 64Q15 65 28 40Z',b)+
    f('M31 34L33 26L39 32ZM63 32L69 26L70 34Z',blush)+
    face(50,44,1.1)+line('M22 44L30 46M20 52L30 50M78 44L70 46M80 52L70 50',ink,2)+
    p('M14 53H86L90 81Q90 89 81 89H19Q10 89 10 81Z',a)+
    line('M18 60L16 79M24 83H35',cream,3.6)+
    heart(50,72,1.03,cream)+
    oval(34,55,6.6,7,b,ink,2.4)+oval(66,55,6.6,7,b,ink,2.4)+glint(87,27,.63),
  // 23 · Telescope and a shooting star
  (a,b)=>line('M47 54L31 87M47 54L64 87M47 54V82',ink,5.6)+
    line('M47 54L33 84M47 54L62 84M47 55V79',toast,2.6)+
    rot(-25,rect(8,39,26,11,3,navy)+rect(21,31,50,26,5,a)+
      rect(30,31,8,26,2,gold,ink,2.3)+rect(63,25,25,38,5,b)+
      rect(78,23,11,42,4,navy,ink,2.4)+line('M43 36H58M69 31H72',white,3),50,45)+
    disc(46,58,7.5,gold)+dot(46,58,2.8,chip)+
    star(26,20,.97)+glint(48,15,.63,a)+glint(80,65,.83),
  // 24 · Noodles and egg
  (a,b)=>line('M55 46L76 9M64 46L89 17',ink,5.3)+
    line('M55 46L76 9M64 46L89 17',toast,2.7)+
    steam(34,31,.9)+rect(34,72,32,14,4,b)+
    oval(50,47,42,13,cream)+oval(50,47,38,9,'#e89c52',chip,2)+
    line('M16 46q6-5 13 0t13 0t13 0M20 52q6-5 13 0t13 0',lemon,3.5)+
    oval(61,42,14,12,white,ink,2.2)+dot(62,43,6,gold)+
    p('M8 47Q11 80 50 80Q88 80 92 47Q71 62 8 47Z',a)+
    line('M16 55Q41 64 84 55',b,3)+face(51,67,1.15),
  // 25 · Warm bun and a slice of butter
  (a,b)=>steam(51,28,.83)+
    p('M11 61Q11 85 49 85Q91 85 89 60Z','#ce7d43')+
    p('M28 59L72 57L69 67L49 72L32 69Z',lemon,ink,2.3)+
    p('M11 61Q5 58 12 47C20 18 77 16 88 46Q97 58 89 62Q82 66 72 61Q66 67 57 62Q50 66 43 62Q36 67 28 62Q19 66 11 61Z',gold)+
    line('M18 44L41 61M31 31L65 61M48 26L83 57M68 30L87 45M83 42L57 62M68 30L34 61M50 27L15 59',toast,2.7)+
    line('M19 49Q25 38 36 34M28 52L33 48',cream,3)+glint(14,27,.7,a)+glint(88,24,.85),
  // 26 · Baby humpback
  (a,b)=>p('M65 53Q66 42 61 31Q77 30 82 42L92 35Q94 53 77 59Q65 89 27 81C-3 80 4 38 30 37Q49 34 65 53Z',blue)+
    f('M10 66Q25 71 47 66Q62 63 71 64Q60 83 27 79Q13 77 10 66',b)+
    line('M23 72Q25 77 28 79M32 71Q34 77 36 79M42 70Q43 75 47 78',blue,2)+
    line('M34 32Q32 12 20 19M40 32Q46 9 56 20',blue,4.2)+dot(18,21,3.6,blue)+dot(57,21,3.8,blue)+
    oval(25,54,3.7,4.4,ink,'none')+dot(24,52,1.4,white)+oval(34,61,5.2,3.4,blush,'none')+
    line('M10 62Q15 65 19 61',ink,2.4)+line('M17 49Q20 44 26 44',white,2.7)+
    p('M46 58Q47 71 63 63L52 55',blue,ink,2.2)+glint(81,16,.64,a),
  // 27 · Hire bicycle
  (a,b)=>disc(25,68,18,cream,3.2)+disc(76,68,17,cream,3.2)+
    line('M25 68L43 43L52 68ZM52 68L69 42L41 47M44 48L38 34M76 68L65 27L74 20',ink,6)+
    line('M25 68L43 43L52 68ZM52 68L69 42L41 47M44 48L38 34M76 68L65 27L74 20',a,3)+
    disc(52,68,6,gold,2)+disc(25,68,3.7,toast,2)+disc(76,68,3.5,toast,2)+
    rect(28,29,20,7,3,toast,ink,2.3)+
    p('M68 34L92 29L90 43L72 47Z',gold,ink,2.4)+
    line('M75 37L88 34M78 43L85 41',toast,2.2)+
    petalFlower(81,23,.75,rose)+glint(19,31,.64),
  // 28 · Pearl in a fan shell
  (a,b)=>p('M23 70Q5 51 8 36Q10 25 21 28Q24 13 38 19Q50 4 61 19Q76 14 79 28Q99 25 91 49L77 70Z',a)+
    line('M22 30L41 65M38 20L46 62M61 20L54 62M78 30L59 65',b,4.7)+
    p('M16 62Q50 55 84 62Q72 90 59 83Q51 91 43 83Q30 90 16 62Z',b)+
    oval(50,63,32,6,rose,ink,2.2)+disc(50,54,16,cream)+
    f('M39 61Q55 65 63 49Q67 64 52 68Q43 68 39 61', '#ffd0c5')+
    dot(45,48,5,white)+dot(52,45,2.1,white)+glint(81,14,.7)+glint(14,76,.7),
  // 29 · Jar of fireflies
  (a,b)=>rot(8,rect(28,12,44,20,5,toast)+
    p('M28 28H72V37Q82 42 82 56V73Q82 89 66 89H34Q18 89 18 73V56Q18 42 28 37Z',navy)+
    rect(24,22,52,11,5,a)+line('M31 27H46',white,3)+
    f('M21 72Q40 80 49 74T79 70Q82 86 63 86H35Q21 86 21 72',blue)+
    star(45,57,1.07)+glint(64,45,.73,cream)+glint(61,69,.63,cream)+
    dot(38,74,3,lemon)+dot(36,41,2.7,lemon)+dot(73,59,2,white)+
    line('M25 58Q24 49 30 46',white,3.3))+glint(17,15,.68)+glint(83,30,.56),
  // 30 · Parcel courier
  (a,b)=>p('M65 40Q71 41 90 24Q95 38 84 46Q91 51 77 56L64 59Z',a)+
    p('M24 35Q25 12 46 14Q62 14 70 37Q71 49 78 55Q68 75 44 67Q17 59 24 35Z',b)+
    p('M16 34L34 41L22 48L8 41Z',gold,ink,2.3)+
    p('M19 34Q13 29 22 23Q41 0 61 19L54 28L31 29Z',a)+
    line('M16 33L34 29L54 29',ink,3)+heart(42,20,.55)+
    dot(36,38,3.4,ink)+oval(44,44,5,3,blush,'none')+
    p('M56 45Q50 11 81 15Q83 24 75 30Q83 35 74 39Q74 51 56 45Z',a)+
    line('M63 37L72 26M66 41L73 35',cream,2.7)+
    rot(8,rect(22,58,40,29,4,cream)+p('M23 60L43 75L61 60',white,ink,2.2)+heart(43,73,.7),43,72),
  // 31 · Homeward compass
  (a,b)=>disc(50,15,10,gold)+disc(50,15,5.5,b,2.1)+disc(50,55,36,gold)+
    disc(50,55,29,white,2.3)+
    rep(4,i=>rot(90*i,line('M50 29V36',ink,3),50,55))+
    rep(4,i=>rot(90*i+45,line('M50 30V33',toast,2.2),50,55))+
    rot(32,p('M50 28L61 55L50 81L39 55Z',a)+p('M50 28L61 55H39Z',coral,ink,2.3)+
      line('M50 39L45 50',cream,2.4),50,55)+
    disc(50,55,5.5,lemon,2.2)+line('M19 50Q20 38 32 29',cream,2.7)+glint(84,24,.86)+glint(11,77,.6)
]
export function dailyArt(day, accent='#86bfdc', light='#cef0f6') {
  if (!Number.isInteger(day) || day<1 || day>31) throw new RangeError('day must be an integer from 1 to 31')
  if (![accent, light].every(c => /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(c))) throw new TypeError('Expected hex colors for this stamp')
  return '<g fill="none" stroke="#55373a" stroke-width="2.85" stroke-linecap="round" stroke-linejoin="round">'+
    pictures[day-1](accent,light)+'</g>'
}
