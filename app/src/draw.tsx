/* How every small object is drawn: souvenirs, outfits, coins and stamps. A drawing is a list of parts, back to front.
   Only whole pieces get the ink edge, so there's never a double line where one sits on another. */
export const INK = '#55373a'
export type Part =
  | ['b', string, string]            // a piece: filled, with an ink edge
  | ['u', string, string]            // several shapes joined into one piece, with one edge around them all
  | ['f', string, string]            // a flat patch on a piece, no edge
  | ['l', string, string, number?]   // a drawn line
  | ['o', string, string, number]    // a thick line with an ink edge, like a straw or a handle
  | ['s', string]                    // soft shadow
  | ['h', string, number?]           // a short painted highlight
const n1 = (n: number) => Math.round(n * 10) / 10
/* Ellipse, rounded box, star and heart as paths */
export const E = (x: number, y: number, a: number, b = a) => `M${n1(x - a)} ${y}a${a} ${b} 0 1 0 ${n1(2 * a)} 0a${a} ${b} 0 1 0 ${n1(-2 * a)} 0z`
export const B = (x: number, y: number, w: number, h: number, q = 1) => `M${n1(x + q)} ${y}h${n1(w - 2 * q)}q${q} 0 ${q} ${q}v${n1(h - 2 * q)}q0 ${q} ${-q} ${q}h${n1(-(w - 2 * q))}q${-q} 0 ${-q} ${-q}v${n1(-(h - 2 * q))}q0 ${-q} ${q} ${-q}z`
export const Star = (x: number, y: number, r: number, inner = .5) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * inner : r; return `${n1(x + q * Math.cos(a))} ${n1(y + q * Math.sin(a))}` }).join('L') + 'z'
export const Heart = (x: number, y: number, s: number) => `M${x} ${n1(y + s)}C${n1(x - 1.7 * s)} ${y} ${n1(x - s)} ${n1(y - 1.2 * s)} ${x} ${n1(y - .35 * s)}C${n1(x + s)} ${n1(y - 1.2 * s)} ${n1(x + 1.7 * s)} ${y} ${x} ${n1(y + s)}z`

/* `tint` stands in for the colour 'c'. `edge` is the ink width in drawing units. */
export const Parts = ({ p, tint = '', edge = 1.6 }: { p: Part[]; tint?: string; edge?: number }) => <g strokeLinecap="round" strokeLinejoin="round">{p.map((x, i) => {
  const col = x[2] === 'c' ? tint : x[2] as string
  return x[0] === 'b' ? <path key={i} d={x[1]} fill={col} stroke={INK} strokeWidth={edge} />
    : x[0] === 'u' ? <g key={i} fill={col}><path d={x[1]} stroke={INK} strokeWidth={edge * 2} /><path d={x[1]} /></g>
    : x[0] === 'f' ? <path key={i} d={x[1]} fill={col} />
      : x[0] === 'l' ? <path key={i} d={x[1]} fill="none" stroke={col} strokeWidth={x[3] ?? 1.5} />
        : x[0] === 'o' ? <g key={i} fill="none"><path d={x[1]} stroke={INK} strokeWidth={x[3] + 2 * edge} /><path d={x[1]} stroke={col} strokeWidth={x[3]} /></g>
          : x[0] === 's' ? <path key={i} d={x[1]} fill="#7a3b3b" opacity=".17" />
            : <path key={i} d={x[1]} fill="none" stroke="#fffdf2" strokeOpacity=".85" strokeWidth={x[2] as number | undefined ?? 1.9} />
})}</g>
