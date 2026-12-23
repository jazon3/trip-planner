/** Original planner stickers. No text, shared IDs or styles are needed for a standalone SVG. */
const ink = '#533337', cream = '#fffced', gold = '#ffbf42', rose = '#fa7b6d', mint = '#7dd9c4'
const line = { stroke: ink, fill: 'none', strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
type Size = { size?: number }

function Glint({ x, y, r = 6, fill = '#ffe27a' }: { x: number, y: number, r?: number, fill?: string }) {
  return <path d="M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8Z" transform={`translate(${x} ${y}) scale(${r/7})`} fill={fill} stroke="#9a552c" strokeWidth="1.9"/>
}

function Face({ smile = false }: { smile?: boolean }) {
  return <>
    {[-1, 1].map(side => <g transform={`scale(${side} 1)`} key={side} stroke="none">
      <ellipse cx="18" cy="0" rx="4.8" ry="6.2" fill={ink}/>
      <circle cx={18 - side * 1.15} cy="-2.2" r="1.65" fill="white"/>
      <ellipse cx="24.5" cy="9" rx="7.2" ry="4.5" fill="#fc907e"/>
      <path d="M22 10L23 8M26 10L27 8" stroke="#ffc5ad" strokeWidth="1.7"/>
    </g>)}
    {smile ? <path d="M-6 4Q0 13 6 4"/> : <>
      <path d="M-7 3Q0 5 7 3C7 16-7 16-7 3Z" fill={ink} strokeWidth="2.4"/>
      <path d="M-4.4 8Q0 5 4.4 8Q0 15-4.4 8" fill="#ff9787" stroke="none"/>
    </>}
  </>
}

function Pencil() {
  return <g strokeWidth="2.8">
    <path d="M-9-30H9V26L0 43L-9 26Z" fill={gold}/>
    <path d="M3-21H7.6V26H3Z" fill="#ec853d" stroke="none"/>
    <path d="M-4-15V7M-4 13V15" stroke="#fff8ad" strokeWidth="3"/>
    <path d="M-9-28V-35Q-9-42-2-42H2Q9-42 9-35V-28Z" fill="#fb8979"/>
    <path d="M-4-35Q-4-37-2-37" stroke={cream}/>
    <rect x="-10" y="-30" width="20" height="9" rx="2.5" fill="#a6c9f5"/>
    <path d="M-6-25.5H-2" stroke={cream} strokeWidth="2.4"/>
    <path d="M-9 26L-5 23L0 26L5 23L9 26L0 43Z" fill="#ffe0b4"/>
    <path d="M-3 37Q0 35 3 37L0 43Z" fill={ink} strokeWidth="1.6"/>
  </g>
}

export function NotebookArt({ size = 112 }: Size) {
  return <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width={size} height={size*136/160} viewBox="0 0 160 136" {...line}>
    <ellipse cx="79" cy="123" rx="62" ry="6.5" fill="#76483b" opacity=".16" stroke="none"/>
    <Glint x={12} y={15} r={7}/><Glint x={68} y={10} r={5} fill={cream}/>
    <Glint x={13} y={95} r={6} fill={cream}/>
    <g transform="rotate(-9 70 76)">
      {/* Ticket stub, index tabs and paper block. */}
      <rect x="25" y="35" width="88" height="86" rx="10" fill="#3c948b" strokeWidth="3.6"/>
      <rect x="38" y="39" width="72" height="77" rx="6" fill="#ffedbf" strokeWidth="2.6"/>
      <path d="M47 111H73M97 111H104" stroke="#d59961" strokeWidth="1.8"/>
      <path d="M78 104V126L85 121L92 126V104Z" fill={rose} strokeWidth="2.5"/>
      <g transform="rotate(-13 49 30)" strokeWidth="2.4">
        <path d="M34 35V24Q40 20 34 17V9H66V17Q60 20 66 24V35Z" fill="#ffcc64"/>
        <path d="M39 15H61" stroke="#fff4bc"/>
        <path d="M42 21H58" strokeDasharray="2 4" strokeWidth="1.9"/>
      </g>
      <rect x="79" y="19" width="17" height="16" rx="4" fill={rose} strokeWidth="2.6"/>
      <rect x="100" y="42" width="19" height="19" rx="4" fill="#bba6ee"/>
      <rect x="101" y="64" width="18" height="19" rx="4" fill="#ffcb5c"/>
      {/* Curved journal spine, stitching and a little paper plane. */}
      <rect x="24" y="27" width="87" height="79" rx="10" fill="#4db7a5" strokeWidth="3.6"/>
      <path d="M39 29H101Q109 29 109 37V84Q99 100 68 100H39Z" fill={mint} stroke="none"/>
      <path d="M40 28V105" strokeWidth="2.7" stroke="#336460"/>
      <path d="M30 46V37Q30 33 34 33M30 51V53M48 33H62" stroke="#dbfff1"/>
      <path d="M48 98H98Q104 98 104 91V42" stroke="#cbffee" strokeWidth="1.8" strokeDasharray="3 4"/>
      <path d="M48 48Q57 55 64 45Q68 40 63 40Q58 41 62 46Q66 51 77 45" stroke="#316d69" strokeDasharray="2 4" strokeWidth="2"/>
      <g strokeWidth="2.2">
        <path d="M75 41L99 34L92 55L85 48L80 51L81 44Z" fill={cream}/>
        <path d="M81 44L99 34L85 48L80 51Z" fill="#8ebae3"/>
      </g>
      <g transform="translate(75 71)"><Face/></g>
    </g>
    <g transform="translate(128 88) rotate(26) scale(.91)"><Pencil/></g>
    {/* A tiny light bulb, with a star for the filament. */}
    <g transform="translate(131 25) rotate(17)" strokeWidth="2.8">
      <path d="M-6 19H6V25Q0 31-6 25Z" fill="#a3c9fa"/>
      <path d="M-7 17C-7 10-17 10-17-3C-17-24 17-24 17-3C17 10 7 10 7 17Z" fill="#ffcb47"/>
      <path d="M-12-6Q-11-11-6-12" stroke={cream} strokeWidth="3"/>
      <path d="M0-9L3-3L10-2L5 3L6 10L0 7L-6 10L-5 3L-10-2L-3-3Z" fill="#fffab2" stroke="#d27c32" strokeWidth="1.6"/>
      <rect x="-8" y="15" width="16" height="7" rx="3" fill="#afdbf3"/>
      <path d="M-26-10L-22-8M20-10L22-13M22 0L25 1" stroke="#d4812a" strokeWidth="3.3"/>
    </g>
    <Glint x={143} y={111} r={7}/>
  </svg>
}

export function CalendarArt({ size = 112 }: Size) {
  return <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width={size} height={size*136/160} viewBox="0 0 160 136" {...line}>
    <ellipse cx="79" cy="121" rx="65" ry="7.4" fill="#76483b" opacity=".16" stroke="none"/>
    <Glint x={10} y={42} r={7}/><Glint x={131} y={12} r={6} fill={cream}/>
    <Glint x={150} y={91} r={6} fill={cream}/>
    {/* A tent stand and a stack of dog-eared pages. */}
    <g transform="rotate(-4 76 73)">
      <path d="M36 33H122L142 105Q144 115 136 115H98Z" fill="#c95e58" strokeWidth="3.6"/>
      <path d="M35 31H122L117 110Q116 119 108 119H19Q12 119 14 110L25 39Q26 31 35 31Z" fill="#e96559" strokeWidth="3.6"/>
      <g transform="translate(6 0) skewX(-5)">
        <rect x="23" y="30" width="96" height="83" rx="9" fill="#efbd8d"/>
        <path d="M25 53H117V90L101 108H35Q25 108 25 98Z" fill="#fff0ce"/>
        <path d="M26.5 54H115V82Q86 104 36 102Q26.5 102 26.5 94Z" stroke="none" fill={cream}/>
        <path d="M25 54V39Q25 26 36 26H109Q120 26 120 37V54Z" fill={rose} strokeWidth="3.4"/>
        <path d="M27 48H91Q106 48 118 41V52H27Z" fill="#ed6058" stroke="none"/>
        <path d="M31 40Q31 33 36 33M54 33H62M100 33H107" stroke="#ffcfab"/>
        {[44,72,100].map(x => <g key={x} transform={`translate(${x} 37)`}>
          <ellipse cy="2" rx="6.6" ry="6" fill="#a84646" strokeWidth="2.3"/>
          <rect x="-4.7" y="-23" width="9.4" height="27" rx="4.7" fill={gold} strokeWidth="2.8"/>
          <path d="M-1-17V-9" stroke="#fff3ab" strokeWidth="2.6"/>
        </g>)}
        <g transform="translate(70 68)"><Face smile/></g>
        {[37,51,65,79,93].map((x,i) => i === 2
          ? <path key={x} d="M65 100C50 91 60 83 65 89C70 83 80 91 65 100Z" fill={rose} strokeWidth="2.1"/>
          : <rect key={x} x={x-4.5} y="89" width="9" height="8" rx="2.5" fill={i === 0 ? '#ffc37f' : '#83cabc'} stroke="none"/>)}
        <path d="M101 108V95Q101 90 107 90H117Z" fill="#ffd495" strokeWidth="2.6"/>
      </g>
    </g>
    <g transform="translate(124 84) rotate(34) scale(1.07)"><Pencil/></g>
    <Glint x={21} y={15} r={4.8} fill={cream}/><Glint x={143} y={30} r={7}/>
  </svg>
}

function Sunrise() {
  return <>
    <path d="M5 49Q10 5 59 5Q110 5 115 49Z" fill="#ffbb99"/>
    <path d="M12 33Q52 16 108 33L112 48H9Z" fill="#ffdc9d" stroke="none"/>
    <path d="M22 22Q28 21 30 17Q40 13 43 21Q51 19 52 25H21Z" fill="#fff3d9" stroke="none"/>
    <path d="M38 33L33 31M44 23L41 20M54 18L52 13M66 17L67 12M76 23L80 18M82 33L87 31" stroke="#cb6533" strokeWidth="2.6"/>
    <circle cx="60" cy="39" r="17.5" fill="#ffcf43"/>
    <path d="M47 33Q49 28 54 27" stroke="#fff7b9" strokeWidth="3.2"/>
    <path d="M53 37V38M67 37V38M57 40Q60 44 63 40" strokeWidth="2.6"/>
    <path d="M6 47Q17 29 32 38Q54 52 78 47Q99 44 111 56Q55 66 9 56Q3 54 6 47Z" fill="#b3da80"/>
    <path d="M29 59Q46 51 67 49C83 47 87 30 103 36Q115 39 117 51Q118 56 112 57Q77 64 29 59Z" fill="#6ac6a2"/>
    <path d="M66 55Q78 54 86 48M37 48L39 49M32 53L35 54" stroke="#fff8b0" strokeWidth="2.7"/>
    <path d="M20 53Q24 48 19 37M15 48L19 52M24 46L21 50" strokeWidth="2.4"/>
    <path d="M12 32Q12 24 18 27Q25 23 26 31Q33 35 26 40Q24 46 18 42Q12 45 10 39Q4 34 12 32Z" fill={cream} strokeWidth="2.6"/>
    <circle cx="19" cy="35" r="3.5" fill="#f7af2f" stroke="none"/>
    <path d="M97 45L98 49M106 43L105 47" stroke="#377967" strokeWidth="2.3"/>
  </>
}

function Sailing() {
  return <>
    <path d="M6 49Q8 5 60 5Q111 5 114 49Z" fill="#81cdf0"/>
    <circle cx="34" cy="22" r="8.5" fill="#ffcf47" strokeWidth="2.4"/>
    <path d="M30 20L32 18" stroke={cream} strokeWidth="2.5"/>
    <path d="M11 33Q12 26 20 26Q27 16 34 28Q41 26 43 33H11Z" fill={cream} stroke="#5a7892" strokeWidth="2.1"/>
    <path d="M88 23Q92 21 94 26Q96 22 100 23" strokeWidth="2.4"/>
    <path d="M6 44Q16 35 25 38T51 39Q69 35 87 39Q101 32 114 44Q122 55 110 57Q60 65 10 57Q0 55 6 44Z" fill="#61cbd1"/>
    <path d="M11 47Q19 43 27 46T43 46M86 45Q92 43 98 45T111 46M24 54H35M90 54H95" stroke="#f2fff4" strokeWidth="3.2"/>
    <g transform="translate(65 43) rotate(4) scale(.96 .87)" strokeWidth="2.8">
      <path d="M0 0V-37M0-36L14-32L0-27Z" fill={rose}/>
      <path d="M-4-27L-24-5H-4Z" fill={cream}/>
      <path d="M4-23Q15-17 20-5H4Z" fill="#ff997a"/>
      <path d="M-16-9L-6-13" stroke="#79addb" strokeWidth="3.8"/>
      <path d="M-26 0H23Q18 12 8 12H-11Q-20 12-26 0Z" fill={rose}/>
      <path d="M-14 5H10" stroke="#ffe9ad"/>
    </g>
    <path d="M44 55Q48 56 53 54T63 54T74 54T82 54" stroke="#3188ad" strokeWidth="3.5"/>
  </>
}

function Moonlight() {
  return <>
    <path d="M6 49Q8 5 60 5Q111 5 114 49Z" fill="#515591"/>
    <path d="M14 37Q31 22 59 28Q85 18 106 34L111 49H9Z" fill="#8786cb" stroke="none"/>
    <path d="M6 44Q21 29 40 41T79 40Q96 30 114 45L111 54H9Z" fill="#62669b" strokeWidth="2.2"/>
    <path d="M46 11C38 24 49 32 58 27C53 39 38 39 31 31C25 21 35 10 46 11Z" fill="#ffe480" strokeWidth="2.6"/>
    <path d="M34 26Q35 29 39 29" strokeWidth="2.4"/>
    <path d="M52 20L57 19L59 14L61 19L66 20L61 21L59 26L57 21ZM82 16L86 15L87 12L88 15L92 16L88 17L87 21L86 17Z" fill="#fff3af" stroke="none"/>
    <path d="M21 25V25.2M72 13V13.2M98 26V26.2" strokeWidth="3.4" stroke={cream}/>
    <g strokeWidth="2.6">
      <path d="M20 49V42H16L23 30L30 42H26V49Z" fill="#418989"/>
      <path d="M58 49V38L70 28L82 38V49Z" fill="#fff1c6"/>
      <path d="M54 38L70 24L86 38H79L70 31L61 38Z" fill={rose}/>
      <path d="M66 49V39H74V49" fill="#ffbf42" strokeWidth="2.2"/>
      <path d="M83 49V40L92 31L102 40V49Z" fill="#f9b080"/>
      <path d="M80 40L92 29L105 40Z" fill="#7ed9c2"/>
      <path d="M92 44V44.2" stroke="#fff9a4" strokeWidth="4.5"/>
    </g>
    <path d="M4 49Q12 40 34 46T75 47Q88 45 109 47Q117 46 117 52Q117 56 108 57Q60 64 12 57Q0 56 4 49Z" fill="#447f83"/>
    <path d="M15 51H19M39 54H41M71 53H75M95 51H102" stroke="#ffe58e" strokeWidth="2.4"/>
  </>
}

/** Small self-contained landscapes fit the three time buttons. */
export function SkyArt({ slot, size = 72 }: Size & { slot: string }) {
  return <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width={size} height={size*64/120} viewBox="0 0 120 64" {...line}>
    {slot === 'eve' ? <Moonlight/> : slot === 'pm' ? <Sailing/> : <Sunrise/>}
  </svg>
}
