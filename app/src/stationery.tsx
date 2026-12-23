/* Small drawings shared by the capsule machine, train carriage and day scenes. */
export const ink = '#55373a', paper = '#fff2cf', brass = '#ffbe50', coral = '#f17563'
export const pen = { stroke: ink, strokeWidth: 1.55, strokeLinecap:'round', strokeLinejoin:'round' } as const
export function Glint({x,y,r=4,c='#fff6c7'}: {x:number; y:number; r?:number; c?:string}) {
  return <path transform={`translate(${x} ${y}) scale(${r/5})`} d="M0-6C.9-1.6 1.4-1.2 5 0C1.7 1 1 1.4 0 6C-1 1.4-1.7 1-5 0C-1.4-1.2-.9-1.6 0-6" fill={c}/>
}

export function Envelope({x=0,y=0,s=1,winged=true}: {x?:number; y?:number; s?:number; winged?:boolean}) {
  return <g transform={`translate(${x} ${y}) scale(${s})`} {...pen}>
    {winged&&[-1,1].map(d=><g key={d} transform={`scale(${d} 1)`}>
      <path d="M16-5C24-10 37-16 36-10Q35-5 29-3C34-2 30 2 24 2Q26 7 15 6Z" fill="#fffcf0"/>
      <path d="M18-.3Q25-1 31-7M18 3L22 2" fill="none" stroke="#daab82" strokeWidth="1.35"/>
    </g>)}
    <rect x="-18" y="-11.5" width="36" height="23" rx="3.5" fill={paper}/>
    <path d="M-17.1 9.4L-2-2Q0-3.8 2-2L17.1 9.4" fill="#ffdfb0" stroke="#915836" strokeWidth="1.1"/>
    <path d="M-17-10L-1.7 1.3Q0 2.6 1.7 1.3L17-10" fill="#fffced" strokeWidth="1.25"/>
    <path d="M0 6.7C-9 1.7-4.2-4.4 0-1C4.2-4.4 9 1.7 0 6.7Z" fill="#fa705f" strokeWidth="1.08"/>
    <path d="M-3.1.75l.65-.6" stroke="#ffd9ab" strokeWidth=".97"/>
  </g>
}

type StampKind='mountain'|'harbour'|'flower'|'star'|'heart'
export function Stamp({x,y,turn=0,s=1,kind}: {x:number; y:number; turn?:number; s?:number; kind:StampKind}) {
  const color={mountain:'#88bde0',harbour:'#ee9871',flower:'#fedb9d',heart:'#fdc1ad',star:'#8b80c5'}[kind]
  const frame='M-15-12'+('q2.5 1.95 5 0').repeat(6)+('q-1.95 2.4 0 4.8').repeat(5)+('q-2.5-1.95-5 0').repeat(6)+('q1.95-2.4 0-4.8').repeat(5)+'z'
  return <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
    <path d={frame} fill="#56333c" opacity=".19" transform="translate(0 1.8)"/>
    <path d={frame} fill="#fff9dc" stroke="#885242" strokeWidth=".95" strokeLinejoin="round"/>
    <rect x="-11.35" y="-8.45" width="22.7" height="16.9" rx=".6" fill={color}/>
    {kind==='mountain'?<>
      <circle cx="5.5" cy="-3.6" r="2.6" fill="#fff4c4"/>
      <path fill="#486399" d="M-11.4 8.4V5L-7 1L-5 2L-1-6L6 3L8 1L11.4 4V8.4Z"/>
      <path fill="#fffaee" d="M-5.5 1L-1-6L4.6 1.4L.7-1L.2 1L-1-.3L-3 1L-3-.4Z"/>
      <path d="M-9 5H-3M-1 6H7" stroke="#a4dded" strokeWidth="1.2" strokeLinecap="round"/>
    </>:kind==='harbour'?<>
      <circle cx="5.7" cy="-3.1" r="3.1" fill="#ffe8ae"/>
      <path d="M-11 5V1H-9V-1H-7V-4L-5-6L-3-4V1H-2V-1H0V-3H2V2H4V-1L6-3V2H9V0H11V5Z" fill="#a54e44"/>
      <path d="M-10 6.6H-1M1 6.6H8M-8.7-5H-8M-1-6H1" stroke={paper} strokeLinecap="round"/>
    </>:kind==='star'?<path d="M0-7L2.5-2L8-1L4 2.5L5 7L0 4.5L-5 7L-4 2.5L-8-1L-2.5-2Z" fill="#ffe07d"/>
    :kind==='heart'?<path d="M0 6.8C-15-1-6-10 0-4C6-10 15-1 0 6.8Z" fill="#ca4e50"/>
    :<Flower x={0} y={0} s={1.25}/>}
  </g>
}
export function Flower({x,y,s=1,c='#ff8c7d',middle='#ffd464'}: {x:number; y:number; s?:number; c?:string; middle?:string}) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0,1,2,3,4].map(i=><ellipse key={i} cy="-3.5" rx="2.55" ry="3.2" transform={'rotate('+i*72+')'} fill={c}/>)}
    <circle r="2.3" fill={middle}/>
  </g>
}

export function Case({x,y,s=1,body='#ce8152'}: {x:number;y:number;s?:number;body?:string}) {
  return <g transform={`translate(${x} ${y}) scale(${s})`} {...pen} strokeWidth="1.8">
    <rect x="-13" y="-51" width="26" height="15" rx="6.2" fill="#a65936"/>
    <rect x="-8.8" y="-47.2" width="17.6" height="8" rx="2.5" fill="#683d2c"/>
    <rect x="-33" y="-42" width="66" height="42" rx="7" fill="#aa5e38"/>
    <rect x="-33" y="-42" width="60" height="42" rx="7" fill={body}/>
    <rect x="-29.3" y="-38.4" width="52.2" height="34.8" rx="4" fill="none" stroke="#ffe6ad" strokeWidth=".95" strokeDasharray="2.3 2.5"/>
    <path d="M-33-32V-35Q-33-42-26-42H-22Q-22-32-33-32ZM17-42H20Q27-42 27-35V-32Q17-32 17-42ZM-33-10V-7Q-33 0-26 0H-22Q-22-10-33-10ZM17 0H20Q27 0 27-7V-10Q17-10 17 0Z" strokeWidth="1.3" fill={brass}/>
    <path d="M-13-42v42M9-42v42" stroke="#864526" strokeWidth="4.3"/>
    <path d="M-13-42v42M9-42v42" stroke="#ab5e38" strokeWidth="2.3"/>
    {[-13,9].map(a=><rect key={a} x={a-3.4} y="-43" width="6.8" height="7.7" rx="1.48" fill={brass} strokeWidth="1.05"/>)}
    <g stroke="none"><Stamp x={-13} y={-20} s={.74} turn={-12} kind="mountain"/><Stamp x={9} y={-26} s={.58} turn={14} kind="harbour"/></g>
    <Envelope x={4} y={-11} s={.56} winged={false}/>
  </g>
}

export function Cloud({x,y,s=1,c='#fff7dc',opacity=.8}: {x:number;y:number;s?:number;c?:string;opacity?:number}){
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M-36 1Q-34-3-25-3Q-22-11-13-8C-7-24 11-21 14-10Q24-11 25-5Q38-6 39 0Q14 3-36 1M-41 5Q-33 4-24 5Q-26 7-41 5M12 6Q29 3 43 5Q39 7 12 6" fill={c} opacity={opacity}/>
}
