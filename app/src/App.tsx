import './seasonal/integration/Planner.css'
import './cabin.css'
import './wallet.css'
import './ideas.css'
import { CalendarArt, NotebookArt } from './idea-art'
import { IdeaSticker, stickerFor } from './idea-stickers'
import { blankJot, IdeaEntry, IdeaIcon, IdeaSearch, IdeaSlip, SlotPicker, TripStrip, type Jot } from './ideas'
import { CategoryArt, PocketArt, ReceiptArt } from './money-art'
import { CategoryChoices, PriceTicket, Receipts, WalletIcon, expenseAmount } from './wallet'
import { SeasonalBackdrop } from './seasonal/integration/SeasonalBackdrop'
import { describe } from './seasonal/source/art.mjs'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type React from 'react'
import { Scene, Nook, Postmark, SlotArt, KindArt, sceneFor, skyAt } from './art'
import { Buddy, scarves, BUDDIES, type BuddyKind, type Mood } from './buddies'
import { Machine, OpenCapsule } from './capsule'
import { Envelope } from './stationery'
import { Heart, Star } from './draw'
import { SPIN, dayPoints, pointsIn, drawPrize, WEARS, SLOTS_W, wearOf, WearArt, ALL, RARE, RARE_COL, Coin, type Slot } from './prizes'
import { runs, nextRun, copyOn, itemsOn, afterDone, rekey, ruleText, alertText, clock, reminders, calendarFile, tidyTag, extras } from './tasks'
import { Keep, keepFor, keepName } from './souvenirs'
import { Drawer, DrawerContent, DrawerTitle, DrawerDescription } from '@/components/ui/drawer'
import { bothOn, sharedPart, partnerCopy, takeIn, onlyMine, switchSide, sideOf, type Data, type Item, type Exp, type Entry, type Repeat, type Purse, type Step, type Alert, type Trip, type Cur, load, save, uid, iso, pd, addD, isDate, tagOf, PAL, putPhoto, getPhoto, compress, makeBackup, parseBackup, storePhotos, type Backup, phoneId, merge, sameSide, dropExpense, fresh, allPhotoKeys, delPhoto, slotColor, freeSlot, rateOf, type Draft, loadDrafts, saveDrafts } from './store'

/* ---------- words and numbers ---------- */
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], WDL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const short = (s: string) => { const d = pd(s); return `${WD[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}` }
const long = (s: string) => { const d = pd(s); return `${WDL[d.getDay()]} ${d.getDate()} ${MONL[d.getMonth()]}` }
const money = (sym: string, n: number) => { n = Math.round(n * 100) / 100; return sym + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) }
const fy = (n: number) => money('¥', n), fh = (n: number) => money('HK$', n)
const fd = (n: number) => (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const inCur = (c: string, n: number) => c === 'CNY' ? money('¥', n) : c === 'HKD' ? money('HK$', n) : c === 'MOP' ? money('MOP ', n) : fd(n)
const CUR_NAME: Record<string, string> = { CNY: 'RMB (¥)', HKD: 'Hong Kong dollars (HK$)', MOP: 'Macau patacas (MOP)', USD: 'US dollars ($)' }
const SLOTS: [string, string][] = [['am', 'Morning'], ['pm', 'Afternoon'], ['eve', 'Evening']]
const slotName = (k: string | null) => (SLOTS.find(x => x[0] === k) || SLOTS[0])[1]
const MAINLAND = ['sz', 'gz'], CITY = ['hk', 'sz', 'gz']

type View = 'day' | 'cal' | 'ideas' | 'money' | 'play' | 'journal'
type Sheet = null | { t: 'add'; slot: string } | { t: 'label'; edit?: boolean } | { t: 'expense' } | { t: 'cats'; back?: boolean } | { t: 'journal' } | { t: 'booking' } | { t: 'ticket'; id: string } | { t: 'photo'; id: string; of: string } | { t: 'order' } | { t: 'merge' } | { t: 'place'; id: string; date: string; slot: string; direct?: boolean } | { t: 'recap'; m: string; w: 'a' | 'b' } | { t: 'exp'; id: string } | { t: 'buds' } | { t: 'keep'; id: string } | { t: 'prize'; id: string; w: 'a' | 'b' } | { t: 'wins' } | { t: 'gift' } | { t: 'take' } | { t: 'whose'; here?: boolean }
  | { t: 'detail'; id: string } | { t: 'edit'; id: string } | { t: 'more' } | { t: 'copy'; text: string } | { t: 'budget' }

/* Panels opened from another panel go back to it; the rest close. */
const parentOf = (s: Sheet): Sheet => s?.t === 'cats' && s.back ? { t: 'expense' } : s?.t === 'label' && s.edit ? { t: 'label' } : s?.t === 'edit' || (s?.t === 'place' && !s.direct) ? { t: 'detail', id: s.id }
  : s?.t === 'photo' ? { t: 'ticket', id: s.of } : s?.t === 'merge' || s?.t === 'gift' || s?.t === 'take' || (s?.t === 'whose' && s.here) ? { t: 'more' } : null
const depthOf = (s: Sheet) => !s ? 0 : parentOf(s) ? 2 : 1

/* ---------- small pieces ---------- */
/* A different stamp for each finished item: same item, same stamp, every time. */
const STAMPS: { k: 'ring' | 'star' | 'heart'; t?: string; size?: number; c: string; r: number }[] = [
  { k: 'ring', t: 'done!', size: 10.5, c: '#2F5D8C', r: -14 }, { k: 'ring', t: '完', size: 17, c: '#574A8C', r: 9 },
  { k: 'ring', t: 'nice', size: 11.5, c: '#3E8A7E', r: -6 }, { k: 'star', c: '#A8772F', r: 12 },
  { k: 'ring', t: '済', size: 17, c: '#A65A84', r: -10 }, { k: 'ring', t: 'yay', size: 12.5, c: '#3F7CB8', r: 7 },
  { k: 'heart', c: '#B85856', r: -8 }, { k: 'ring', t: 'listo', size: 10.5, c: '#6E5EAE', r: 14 }]
const stampFor = (id: string) => STAMPS[[...id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7) % STAMPS.length]
const PAPER = '#fff9dc', EDGE = '#885242'
const SEAL = 'M' + Array.from({ length: 40 }, (_, i) => { const a = i * Math.PI / 20, r = i % 2 ? 17.1 : 19.2; return `${(20 + r * Math.cos(a)).toFixed(1)} ${(20 + r * Math.sin(a)).toFixed(1)}` }).join('L') + 'z'
const PERF = 'M3 5' + 'q2.85 2.2 5.7 0'.repeat(6) + 'q-2.2 2.5 0 5'.repeat(6) + 'q-2.85-2.2-5.7 0'.repeat(6) + 'q2.2-2.5 0-5'.repeat(6) + 'z'
/* A finished plan gets a word on a paper seal, or a picture stamp with a tick. Ink on paper, so it reads the same on any background. */
function Stamp({ id }: { id: string }) {
  const st = stampFor(id), seal = st.k === 'ring', edge = seal ? SEAL : PERF
  return (
    <svg viewBox="0 0 40 40" className="stamp" aria-hidden="true">
      <g transform={`rotate(${st.r} 20 20)`} strokeLinecap="round" strokeLinejoin="round">
        <path d={edge} transform="translate(0 1.3)" fill="#56333c" opacity=".2" /><path d={edge} fill={PAPER} stroke={EDGE} strokeWidth="1.1" />
        {seal ? <><circle cx="20" cy="20" r="14.6" fill={st.c} fillOpacity=".12" stroke={st.c} strokeWidth="1.7" /><text x="20" y={st.size! > 14 ? 26.2 : 23.8} textAnchor="middle" fontSize={st.size} fontWeight="700" fill={st.c} fontFamily="'Barlow Condensed', Barlow, sans-serif">{st.t}</text></>
          : <><rect x="7.5" y="9" width="25" height="22" rx="1.2" fill={st.k === 'star' ? '#8b80c5' : '#fdc1ad'} /><path d={st.k === 'star' ? Star(20, 21, 11.5, .55) : Heart(20, 20, 10.5)} fill={st.k === 'star' ? '#ffda78' : '#e0605a'} stroke="#55373a" strokeWidth="1.3" />
            <path d="M15.6 20.4l3.2 3.2 6-6.6" fill="none" stroke={st.k === 'star' ? '#55373a' : '#fff9ec'} strokeWidth="2.7" /></>}
      </g>
    </svg>
  )
}
/* A ring-shaped pie: one slice per category in the list's order, the unspent part left as an empty track.
   Slices are drawn as thick arcs with a 2px gap between them; tapping one shows its amount. */
type Slice = { key: string; name: string; color: string; value: number }
function Pie({ slices, budget, picked, onPick, label, children }: { slices: Slice[]; budget: number | null; picked: string | null; onPick: (k: string) => void; label: string; children: ReactNode }) {
  const spent = slices.reduce((n, x) => n + x.value, 0), whole = budget && budget > spent ? budget : spent
  const c = 70, rm = 53, w = 22, gap = 2 / rm
  let a = -Math.PI / 2
  const segs = whole > 0 ? slices.filter(x => x.value > 0).map(x => { const a0 = a, a1 = a + x.value / whole * 2 * Math.PI; a = a1; return { ...x, a0, a1 } }) : []
  const split = segs.length > 1 || (!!budget && budget > spent && segs.length > 0)
  const pt = (t: number) => `${(c + rm * Math.cos(t)).toFixed(2)} ${(c + rm * Math.sin(t)).toFixed(2)}`
  return (
    <div className="pie">
      <svg viewBox="0 0 140 140" role="img" aria-label={label}>
        {!segs.length && <circle cx={c} cy={c} r={rm} fill="none" stroke="var(--sunk)" strokeWidth={w} />}
        {split && budget && budget > spent && (() => { const a0 = a + gap / 2, a1 = 1.5 * Math.PI - gap / 2; return a1 > a0 ? <path d={`M ${pt(a0)} A ${rm} ${rm} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${pt(a1)}`} fill="none" stroke="var(--sunk)" strokeWidth={w} /> : null })()}
        {segs.map(x => { const full = !split, a0 = x.a0 + (split ? gap / 2 : 0), a1 = x.a1 - (split ? gap / 2 : 0); if (!full && a1 <= a0) return null; const on = picked === x.key; return full
          ? <circle key={x.key} cx={c} cy={c} r={rm} fill="none" stroke={x.color} strokeWidth={on ? w + 4 : w} className="slice" onClick={() => onPick(x.key)} />
          : <path key={x.key} d={`M ${pt(a0)} A ${rm} ${rm} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${pt(a1)}`} fill="none" stroke={x.color} strokeWidth={on ? w + 4 : w} className="slice" onClick={() => onPick(x.key)} /> })}
      </svg>
      <div className="pie-mid">{children}</div>
    </div>
  )
}
const ICONS: Record<string, string> = {
  day: 'M4 6.5h16v13H4zM4 10.5h16M8.5 3.5v4M15.5 3.5v4',
  cal: 'M4 6.5h16v13H4zM4 10.5h16M8 14h2M11 14h2M14 14h2M8 17h2M11 17h2',
  money: 'M3.5 7h17v11h-17zM3.5 10.5h17M7 14.5h4',
  ideas: 'M9.5 17.5h5M10.3 20.5h3.4M12 3.2a5.8 5.8 0 0 0-3.5 10.4c.7.6 1 1.2 1 2h5c0-.8.3-1.4 1-2A5.8 5.8 0 0 0 12 3.2z',
  play: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM4.3 15.4L19.7 8.6M7.6 8.6a5.6 5.6 0 0 1 3-2',
  journal: 'M6 3.5h11a1.5 1.5 0 0 1 1.5 1.5v15l-3.5-2-3.5 2-3.5-2-3.5 2V5A1.5 1.5 0 0 1 6 3.5zM8.5 8h7M8.5 11.5h7'
}
const Warn = ({ size = 16 }: { size?: number }) => <svg className="warn-i" width={size} height={size} viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.6 15 14.2H1z" fill="currentColor" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /><path d="M8 6.2v3.4M8 11.9v.1" stroke="var(--bad-bg)" strokeWidth="1.7" strokeLinecap="round" /></svg>
const Chev = ({ d }: { d: 'l' | 'r' | 'u' }) => <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d={d === 'l' ? 'M11 3 5 9l6 6' : d === 'u' ? 'm3 11 6-6 6 6' : 'm7 3 6 6-6 6'} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
const X = () => <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>

/* A journal photo, read from the phone's photo store when it's shown. */
const urls = new Map<string, string>()
const IC: Record<string, string> = {
  steps: 'M2.5 4.2l1.3 1.3 2.2-2.5M2.5 11.2l1.3 1.3 2.2-2.5M8.5 4.5h5M8.5 11.5h5', repeat: 'M3 7.5V6.5a2.5 2.5 0 0 1 2.5-2.5H13M11 1.8L13.2 4 11 6.2M13 8.5v1a2.5 2.5 0 0 1-2.5 2.5H3M5 9.8L2.8 12 5 14.2',
  bell: 'M8 2a4 4 0 0 0-4 4c0 4-1.5 5-1.5 5h11S12 10 12 6a4 4 0 0 0-4-4zM6.7 13.5a1.5 1.5 0 0 0 2.6 0', flag: 'M3.5 14V2.5M3.5 3h8.5l-2 3 2 3H3.5', tag: 'M2.5 2.5h5.2l5.8 5.8-5.2 5.2-5.8-5.8zM5.5 5.5h.01' }
const Ic = ({ k, size = 14 }: { k: string; size?: number }) => <svg className={'ic ic-' + k} width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={IC[k]} /></svg>
const CONF: [number, string, number][] = [[6, '#f4c767', 0], [14, '#e79a9f', .15], [22, '#6495c8', .05], [31, '#86b58f', .22], [40, '#a38fd2', .1], [49, '#f4c767', .28], [57, '#e79a9f', .02], [66, '#6495c8', .18], [74, '#a38fd2', .08], [82, '#86b58f', .25], [90, '#f4c767', .12], [96, '#e79a9f', .2]]
const MIX = ['#a38fd2', '#f4c767', '#6495c8', '#e79a9f', '#86b58f', '#a38fd2', '#e3a860', '#6495c8', '#e79a9f', '#a38fd2', '#5f9ea6', '#f4c767', '#e79a9f', '#6495c8', '#a38fd2']
/* On an iPhone the Home Screen app and Safari keep separate data, and Safari may clear a site it hasn't seen for a week. */
const IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), INSTALLED = (navigator as any).standalone === true || matchMedia('(display-mode: standalone)').matches, WELCOMED = 'planner-welcomed'
const PRI = ['', 'High', 'Medium', 'Low'], SEEN = 'planner-seen-alerts'
const readSeen = (): Record<string, string> => { try { const o = JSON.parse(localStorage.getItem(SEEN) || '{}'), old = addD(iso(new Date()), -45); return Object.fromEntries(Object.entries(o).filter(([, v]) => typeof v === 'string' && v > old)) as Record<string, string> } catch { return {} } }
const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches }
function Photo({ id, alt }: { id: string; alt: string }) {
  const [u, setU] = useState(urls.get(id) || '')
  useEffect(() => { if (u) return; let live = true; getPhoto(id).then(b => { if (b && live) { const x = URL.createObjectURL(b); urls.set(id, x); setU(x) } }).catch(() => {}); return () => { live = false } }, [id, u])
  return u ? <img src={u} alt={alt} /> : <span className="photo-missing">Photo not on this phone</span>
}

/* The day's plans as one short list: drag a handle, or use the arrows, within a part of the day or into another. */
function Order({ items, move }: { items: Item[]; move: (id: string, slot: string, before: string | null) => void }) {
  const box = useRef<HTMLDivElement>(null), [held, setHeld] = useState<string | null>(null), mv = useRef(move); mv.current = move
  const inSlot = (k: string) => items.filter(i => i.slot === k)
  const step = (it: Item, dir: 1 | -1) => {
    const list = inSlot(it.slot!), i = list.indexOf(it), s = SLOTS.findIndex(x => x[0] === it.slot)
    if (dir < 0) { if (i > 0) move(it.id, it.slot!, list[i - 1].id); else if (s > 0) move(it.id, SLOTS[s - 1][0], null) }
    else if (i < list.length - 1) move(it.id, it.slot!, list[i + 2]?.id || null)
    else if (s < SLOTS.length - 1) move(it.id, SLOTS[s + 1][0], inSlot(SLOTS[s + 1][0])[0]?.id || null)
  }
  const grab = (id: string, e: React.PointerEvent) => {
    if (e.button) return
    e.preventDefault(); setHeld(id)
    let last = ''
    const place = (y: number) => {
      const rows = [...box.current!.querySelectorAll<HTMLElement>('[data-slot]')].filter(r => r.dataset.id !== id)
      const at = rows.findIndex(r => { const q = r.getBoundingClientRect(); return q.top + q.height / 2 > y }), n = at < 0 ? rows.length : Math.max(1, at)
      const slot = rows[n - 1].dataset.slot!, next = rows[n]?.dataset.slot === slot ? rows[n].dataset.id! : null
      if (last !== slot + next) { last = slot + next; mv.current(id, slot, next) }
      const sc = box.current!.closest('.drawer-in'), q = sc?.getBoundingClientRect()
      if (sc && q) { if (y < q.top + 50) sc.scrollBy(0, -10); else if (y > q.bottom - 50) sc.scrollBy(0, 10) }
    }
    const on = (ev: PointerEvent) => { if (ev.pointerId === e.pointerId) place(ev.clientY) }
    const off = (ev: PointerEvent) => { if (ev.pointerId !== e.pointerId) return; setHeld(null); removeEventListener('pointermove', on); removeEventListener('pointerup', off); removeEventListener('pointercancel', off) }
    addEventListener('pointermove', on); addEventListener('pointerup', off); addEventListener('pointercancel', off)
  }
  const firstId = items[0]?.id, lastId = items[items.length - 1]?.id
  return (
    <div className="order" ref={box} data-vaul-no-drag="">
      {SLOTS.flatMap(([k, label]) => [
        <h3 key={k} data-slot={k} className={'order-h slot-' + k}>{label}</h3>,
        ...inSlot(k).map(it => (
          <div key={it.id} data-slot={k} data-id={it.id} className={'order-row' + (held === it.id ? ' held' : '')}>
            <span className="grip" onPointerDown={e => grab(it.id, e)} aria-hidden="true"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 5h10M3 8h10M3 11h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></span>
            <span className="order-t">{it.text}</span>
            <button className="x" aria-label={`Move ${it.text} earlier`} disabled={it.id === firstId && k === 'am'} onClick={() => step(it, -1)}><Arrow up /></button>
            <button className="x" aria-label={`Move ${it.text} later`} disabled={it.id === lastId && k === 'eve'} onClick={() => step(it, 1)}><Arrow /></button>
          </div>))])}
    </div>
  )
}
const Arrow = ({ up }: { up?: boolean }) => <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d={up ? 'M4 11l5-5 5 5' : 'M4 7l5 5 5-5'} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>

/* Which way round files from each phone are written, remembered after the first time. */
const SIDES = 'planner-phone-sides'
const readSides = (): Record<string, boolean> => { try { return JSON.parse(localStorage.getItem(SIDES) || '{}') || {} } catch { return {} } }

declare global { interface Window { __bip?: any } }

export default function App() {
  const first = useMemo(() => load(), [])
  const [s, setS] = useState<Data>(first.data)
  const hist = useRef<Data[]>([])
  const today = iso(new Date())
  const [ui, setUi] = useState({ view: 'day' as View, date: today, month: today.slice(0, 7) })
  const [sheet, setSheet] = useState<Sheet>(null)
  const [toast, setToast] = useState<{ m: string; undo?: boolean; reload?: boolean; bad?: boolean; keep?: Item; open?: string } | null>(first.note ? { m: first.note } : null)
  const [wide, setWide] = useState(() => matchMedia('(min-width: 720px)').matches)
  const [compact, setCompact] = useState(false), [headH, setHeadH] = useState(0), head = useRef<HTMLElement>(null)
  const [canInstall, setCanInstall] = useState(!!window.__bip)
  const tt = useRef<any>(0), strip = useRef<HTMLDivElement>(null), touch = useRef({ x: 0, y: 0 }), fileIn = useRef<HTMLInputElement>(null)
  const [d, setD] = useState({ amount: '', title: '', cat: '', paid: 'a' as 'a' | 'b', split: 'equal' as Exp['split'], cur: 'CNY' as Cur, newCat: '', newLabel: '', newLabelColor: 4, jWho: 'a' as 'a' | 'b', bKind: 'Train', bTitle: '', bTime: '', bCode: '', eDate: '', oneOff: false, shared: false })
  const dd = (p: Partial<typeof d>) => setD(o => ({ ...o, ...p }))
  const [ed, setEd] = useState<Item | null>(null)
  const [mg, setMg] = useState<(Backup & { flip: boolean; sure: boolean }) | null>(null), mergeIn = useRef<HTMLInputElement>(null)
  const [drafts, setDrafts] = useState<Record<string, Draft>>(loadDrafts)
  useEffect(() => { saveDrafts(drafts) }, [drafts])
  const [moneyPanel, setMoneyPanel] = useState<'log' | 'breakdown' | 'budget'>('log')
  const [mdate, setMdate] = useState<string | null>(null), [bar, setBar] = useState<number | null>(null), [bd, setBd] = useState<Record<string, { a: string; b: string }>>({})
  const [dark, setDark] = useState(isDark), [, wake] = useState(0) // the scene goes to night with the phone's dark mode, and its sky catches up whenever the app is opened again
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)'), look = () => setDark(isDark()), up = () => { if (!document.hidden) wake(n => n + 1) }, mo = new MutationObserver(look)
    mq.addEventListener('change', look); mo.observe(document.documentElement, { attributeFilter: ['data-theme'] }); document.addEventListener('visibilitychange', up)
    return () => { mq.removeEventListener('change', look); mo.disconnect(); document.removeEventListener('visibilitychange', up) }
  }, [])
  const [cheer, setCheer] = useState(false), ct = useRef<ReturnType<typeof setTimeout> | undefined>(undefined), [allKeeps, setAllKeeps] = useState(false)
  const hop = () => { clearTimeout(ct.current); setCheer(true); ct.current = setTimeout(() => setCheer(false), 2400) }
  const [won, setWon] = useState<string | null>(null), [dressing, setDressing] = useState<'a' | 'b' | null>(null), [rack, setRack] = useState<Slot>('top'), [turner, setTurner] = useState<'a' | 'b' | null>(null), [callMe, setCallMe] = useState<string | null>(null), [gift, setGift] = useState<Backup | null>(null), [side, setSide] = useState<'same' | 'other' | null>(null), [strays, setStrays] = useState<'theirs' | 'mine'>('theirs'), [welcome, setWelcome] = useState(() => { try { return !localStorage.getItem(WELCOMED) } catch { return false } }), [mate, setMate] = useState<string | null>(null), [nick, setNick] = useState<string | null>(null), giftIn = useRef<HTMLInputElement>(null), ft = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  // Keep the next two months' paintings on the phone, so the background is there without a connection.
  useEffect(() => {
    const wait = setTimeout(() => {
      const today = iso(new Date()), names = [...new Set(Array.from({ length: 61 }, (_, n) => describe(addD(today, n)).painting))]
      navigator.serviceWorker?.ready.then(r => r.active?.postMessage({ pictures: names.map(n => `./assets/seasons/${n}.webp`) })).catch(() => {})
    }, 3000); return () => clearTimeout(wait)
  }, [])
  useEffect(() => () => { clearTimeout(ft.current); setWon(null) }, [ui.view])
  const [seen, setSeen] = useState(readSeen), [stepText, setStepText] = useState(''), [tagText, setTagText] = useState(''), [al, setAl] = useState<Alert>({ days: 0, at: '09:00' }), [tf, setTf] = useState('')
  const [iq, setIq] = useState(''), [il, setIl] = useState('all')
  const [jot, setJot] = useState(blankJot), [plan, setPlan] = useState(blankJot)
  const [showFilters, setShowFilters] = useState(false), [findSaved, setFindSaved] = useState('')
  const [pick, setPick] = useState<{ w: 'a' | 'b'; k: string } | null>(null)

  // Tapping Undo in a message isn't a tap outside the open panel. Noted as the tap starts, since the button is gone by the time it ends.
  const onToast = useRef(false)
  useEffect(() => { const f = (e: PointerEvent) => { onToast.current = !!(e.target as Element | null)?.closest?.('.toast') }; addEventListener('pointerdown', f, true); return () => removeEventListener('pointerdown', f, true) }, [])

  /* ---------- the phone's back button and gesture ---------- */
  // Each open panel is a step in the browser's history, so going back closes the panel, not the app.
  const steps = useRef(0)
  useEffect(() => {
    history.scrollRestoration = 'manual'
    if (history.state?.panel) history.go(-history.state.panel) // reloaded with a panel open
    const f = (e: PopStateEvent) => {
      const at = e.state?.panel || 0
      if (at === steps.current) return
      if (at > steps.current) { history.go(steps.current - at); return } // forward to a panel that's gone
      steps.current = at
      setSheet(cur => { let x = cur; while (depthOf(x) > at) x = parentOf(x); return x })
    }
    addEventListener('popstate', f); return () => removeEventListener('popstate', f)
  }, [])
  useEffect(() => {
    const want = depthOf(sheet)
    if (want < steps.current) { const n = steps.current - want; steps.current = want; history.go(-n) }
    else while (steps.current < want) history.pushState({ panel: ++steps.current }, '')
  }, [sheet])

  /* ---------- saving and undo ---------- */
  const say = (m: string, opt: { undo?: boolean; reload?: boolean; bad?: boolean; keep?: Item; open?: string } = {}) => { clearTimeout(tt.current); setToast({ m, ...opt }); tt.current = setTimeout(() => setToast(null), opt.undo || opt.bad || opt.open ? 6000 : opt.reload ? 15000 : 2600) }
  const up = (p: Partial<Data>) => setS(o => ({ ...o, ...p }))
  const act = (p: Partial<Data>, msg: string) => { hist.current.push(s); if (hist.current.length > 40) hist.current.shift(); setS(o => ({ ...o, ...p })); say(msg, { undo: true }) }
  const undo = () => { const prev = hist.current.pop(); if (prev) { setS(prev); say('Undone') } }
  useEffect(() => { if (first.note) tt.current = setTimeout(() => setToast(null), 6000); return () => clearTimeout(tt.current) }, [first.note])
  useEffect(() => { if (!save(s)) say('Couldn’t save on this phone. Its storage may be full: save a backup from More.') }, [s])

  /* ---------- screen, scrolling, install and updates ---------- */
  useEffect(() => { const f = () => setCompact(window.scrollY > 56); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  useEffect(() => { const el = head.current; if (!el) return; const ro = new ResizeObserver(() => { if (!el.classList.contains('mini')) setHeadH(el.offsetHeight) }); ro.observe(el); return () => ro.disconnect() }, [])
  useEffect(() => { window.scrollTo(0, 0); setMdate(null) }, [ui.view])
  useEffect(() => { setMdate(null) }, [ui.date])
  useEffect(() => { const m = matchMedia('(min-width: 720px)'), f = () => setWide(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }, [])
  useEffect(() => {
    const bip = () => setCanInstall(true), upd = () => say('The app was updated.', { reload: true })
    addEventListener('bip-ready', bip); addEventListener('app-updated', upd)
    return () => { removeEventListener('bip-ready', bip); removeEventListener('app-updated', upd) }
  }, [])
  useEffect(() => { // tidy away photos from deleted journal entries, a while after opening
    const t = setTimeout(async () => { try { const used = new Set([...s.journal, ...s.bookings, ...Object.values(loadDrafts())].flatMap(j => j.photos)); for (const k of await allPhotoKeys()) if (!used.has(String(k)) && !fresh.has(String(k)) && !urls.has(String(k))) await delPhoto(String(k)) } catch { /* not important */ } }, 20000)
    return () => clearTimeout(t)
  }, [s.journal, s.bookings])
  useEffect(() => {
    const el = strip.current, b = el?.querySelector('[aria-current="date"]') as HTMLElement | null
    if (!el || !b || !el.clientWidth) return
    const er = el.getBoundingClientRect(), br = b.getBoundingClientRect()
    el.scrollTo({ left: el.scrollLeft + (br.left - er.left) - el.clientWidth / 2 + br.width / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [ui.date, ui.view, wide, compact])

  const goDay = (date: string) => setUi({ view: 'day', date, month: date.slice(0, 7) })
  const go = (date: string) => setUi(u => ({ ...u, date, month: date.slice(0, 7), view: u.view === 'cal' ? 'day' : u.view }))

  /* ---------- derived ---------- */
  const sel = ui.date, selD = pd(sel)
  const L = (id: string | null) => s.labels.find(l => l.id === id) || null
  const C = (id: string | null) => { const c = s.cats.find(c => c.id === id); return c ? { id: c.id, name: c.name || 'Unnamed', color: slotColor(c.slot) } : { id: '', name: 'Other', color: slotColor(-1) } }
  const tripOf = (date: string) => s.trips.find(t => date >= t.start && date <= t.end) || null
  const selTrip = tripOf(sel)
  const curTrip: Trip | null = selTrip || [...s.trips].filter(t => t.start <= today).sort((a, b) => b.start.localeCompare(a.start))[0] || s.trips[0] || null
  const lid = s.dayLabels[sel] || null, lab = L(lid)
  const order = (it: Item) => SLOTS.findIndex(x => x[0] === it.slot)
  const dayMemo = useMemo(() => new Map<string, Item[]>(), [s.items, s.done, today])
  const on = (x: string) => { let a = dayMemo.get(x); if (!a) dayMemo.set(x, a = itemsOn(s.items, x, today, s.done)); return a }
  // Look a plan up by id. A repeating plan is always seen as one day's copy: the one asked for, or its next.
  const itemOf = (id: string) => { const [b, x] = id.split('@'), i = s.items.find(z => z.id === b); return i && runs(i) ? copyOn(i, x || nextRun(i, today) || i.date!) : i }
  const onDay = [...on(sel)].sort((a, b) => order(a) - order(b))
  const via = (i: Item) => [i.line, i.time].filter(Boolean).join(', ')
  const q = (it: Item) => (it.local || it.text) + (CITY.includes(it.label || '') && !it.local ? ', ' + (L(it.label)?.name || '') : '')
  const dots = (date: string) => { const out: string[] = []; const dl = L(s.dayLabels[date]); if (dl) out.push(dl.color); on(date).forEach(i => { const c = (L(i.label) || { color: '#6B7A8F' }).color; if (!out.includes(c)) out.push(c) }); return out.slice(0, 3) }
  const mapsDir = (from: Item | null, to: Item) => 'https://www.google.com/maps/dir/?api=1' + (from ? '&origin=' + encodeURIComponent(q(from)) : '') + '&destination=' + encodeURIComponent(q(to)) + '&travelmode=transit'
  const amap = (it: Item) => 'https://uri.amap.com/search?keyword=' + encodeURIComponent(it.local || it.text) + '&city=' + encodeURIComponent(it.label === 'gz' ? '广州' : '深圳')
  // Somewhere to go, as opposed to something to do: homework shouldn't come with directions.
  const goes = (i: Item) => !!(i.local || i.line || CITY.includes(i.label || '') || MAINLAND.includes(i.label || '') || (i.date && tripOf(i.date) && !i.steps))
  const stops = onDay.filter(goes)
  const directions = (it: Item) => {
    if (MAINLAND.includes(it.label || '')) return { url: amap(it), label: 'Open in Amap' }
    const i = stops.findIndex(x => x.id === it.id), prev = i > 0 ? stops[i - 1] : null
    return { url: mapsDir(prev, it), label: prev ? (prev.text.length > 20 ? 'Directions from the last stop' : `Directions from ${prev.text}`) : 'Directions from where you are' }
  }
  const bank = s.items.filter(i => i.date === null)
  const left = onDay.filter(i => !s.done[i.id]), nxt = sel === today && left.length ? left.filter(i => i.slot === left[0].slot).sort((a, b) => (a.pri || 9) - (b.pri || 9))[0] : undefined // the first part of the day with something left, its most important plan first
  const routeOk = stops.length >= 2 && !stops.some(i => MAINLAND.includes(i.label || ''))
  const routes: { label: string; url: string }[] = []
  if (routeOk) for (let a = 0; a < stops.length - 1; a += 4) {
    const part = stops.slice(a, a + 5)
    routes.push({ label: stops.length > 5 ? `Stops ${a + 1} to ${a + part.length}` : 'Open the route', url: 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(q(part[0])) + '&destination=' + encodeURIComponent(q(part[part.length - 1])) + (part.length > 2 ? '&waypoints=' + part.slice(1, -1).map(p => encodeURIComponent(q(p))).join('%7C') : '') + '&travelmode=walking' })
  }

  // money
  // Money is kept in the currency it was paid in and shown in US dollars, converted live with the rates in Settings.
  const per = (c: Cur) => rateOf(s, c)
  const toU = (e: Exp) => e.amount / (e.fx || per(e.cur))
  const share = (e: Exp) => { const a = toU(e), o = e.paid === 'a' ? 'b' : 'a'; return (e.split === 'equal' ? { a: a / 2, b: a / 2 } : e.split === 'payer' ? { [e.paid]: a, [o]: 0 } : { [e.paid]: 0, [o]: a }) as { a: number; b: number } }
  const period = s.period === 'trip' && !curTrip ? 'month' : s.period
  const mon = mdate || sel // the day, week or month Money is showing; stepping through them doesn't change the day you're planning
  const weekOf = (x: string) => addD(x, -pd(x).getDay()) // weeks start on Sunday, like the calendar
  const lastOf = (m: string) => iso(new Date(+m.slice(0, 4), +m.slice(5, 7), 0))
  const range = (k: string, x: string): [string, string] => k === 'day' ? [x, x] : k === 'week' ? [weekOf(x), addD(weekOf(x), 6)] : k === 'month' ? [x.slice(0, 7) + '-01', lastOf(x)] : curTrip ? [curTrip.start, curTrip.end] : ['', '']
  const [from, to] = period === 'all' ? ['0', '9'] : range(period, mon)
  const inPer = (e: Exp) => e.date >= from && e.date <= to
  const nowIn = today >= from && today <= to
  const spanText = (a: string, b: string) => `${pd(a).getDate()}${a.slice(0, 7) === b.slice(0, 7) ? '' : ' ' + MON[pd(a).getMonth()]} to ${pd(b).getDate()} ${MON[pd(b).getMonth()]}`
  const periodName = period === 'trip' ? curTrip!.name : period === 'all' ? 'all time' : period === 'day' ? (nowIn ? 'today' : short(mon)) : period === 'week' ? (nowIn ? 'this week' : spanText(from, to)) : `${MONL[pd(mon).getMonth()]} ${pd(mon).getFullYear()}`
  const stepBy = (n: number) => setMdate(period === 'month' ? iso(new Date(pd(mon).getFullYear(), pd(mon).getMonth() + n, 1)) : addD(mon, period === 'week' ? 7 * n : n))
  const byDay = period === 'day' || period === 'week' // one-offs sit out of days and weeks
  const spend = s.expenses.filter(e => !e.settle && inPer(e) && !(byDay && e.oneOff)), aside = byDay ? s.expenses.filter(e => e.oneOff && inPer(e)) : []
  const total = spend.reduce((n, e) => n + toU(e), 0)
  const oweOf = (list: Exp[]) => list.reduce((n, e) => { const x = share(e), other = e.paid === 'a' ? 'b' : 'a'; return n + (e.paid === 'a' ? x[other] : -x[other]) }, 0)
  const owe = oweOf(s.expenses)
  const nA = s.names.a.trim() || 'You', nB = s.names.b.trim() || 'Partner'
  scarves.swap = !!s.mirror
  const isYou = (n: string) => n.toLowerCase() === 'you'
  const who = (k: 'a' | 'b') => k === 'a' ? nA : nB
  const owes = (n: string) => isYou(n) ? 'owe' : 'owes', poss = (n: string) => isYou(n) ? 'Your' : n + "'s", obj = (n: string) => isYou(n) ? 'you' : n
  const square = Math.abs(owe) < .005
  const balanceOf = (owe: number) => Math.abs(owe) < .005 ? 'You’re all square' : owe > 0 ? `${nB} ${owes(nB)} ${obj(nA)} ${fd(owe)}` : `${nA} ${owes(nA)} ${obj(nB)} ${fd(-owe)}`
  const balance = balanceOf(owe)
  const catTot: Record<string, number> = {}; spend.forEach(e => { const k = e.cat || ''; catTot[k] = (catTot[k] || 0) + toU(e) })
  const maxC = Math.max(1, ...Object.values(catTot))
  const catRows = Object.keys(catTot).sort((a, b) => catTot[b] - catTot[a])
  // budgets: each of you has your own, for every day, week and month, and for each trip
  const tripKey = curTrip ? `trip:${curTrip.id}` : ''
  const budgetKey = period === 'all' ? null : period === 'trip' ? tripKey : period
  const bud = budgetKey ? s.budgets[budgetKey] : undefined
  const personSlices = (w: 'a' | 'b') => {
    const by: Record<string, number> = {}
    for (const e of spend) { const k = s.cats.some(c => c.id === e.cat && c.slot >= 0) ? e.cat! : 'other'; by[k] = (by[k] || 0) + share(e)[w] }
    return [...s.cats.filter(c => c.slot >= 0).map(c => ({ key: c.id, name: c.name || 'Unnamed', color: slotColor(c.slot), value: by[c.id] || 0 })), { key: 'other', name: 'Other', color: slotColor(-1), value: by.other || 0 }]
  }
  const sA = personSlices('a'), sB = personSlices('b')
  const legend = [...sA.map((x, i) => ({ ...x, value: x.value + sB[i].value })).filter(x => x.value > 0),
    ...((bud?.a && bud.a > sA.reduce((n, x) => n + x.value, 0)) || (bud?.b && bud.b > sB.reduce((n, x) => n + x.value, 0)) ? [{ key: 'left', name: 'Left to spend', color: 'var(--sunk)', value: 0 }] : [])]
  const folk = () => (period === 'trip' ? !curTrip?.solo : period !== 'all' && s.trips.some(t => !t.solo && t.start <= to && t.end >= from)) || spend.some(e => share(e)[them] > .004) ? AB : [me] as const // who this period is about
  const pickText = (() => {
    if (!pick) return ''
    const sl = pick.w === 'a' ? sA : sB, x = sl.find(y => y.key === pick.k), all = sl.reduce((n, y) => n + y.value, 0)
    if (!x) return ''
    return `${poss(who(pick.w))} ${x.name.toLowerCase()}: ${fd(x.value)}, ${all ? Math.round(x.value / all * 100) : 0}% of ${isYou(who(pick.w)) ? 'your' : 'their'} spending`
  })()
  // How someone stands against each of their budgets on a date: this is what every over-budget warning reads.
  const me: 'a' | 'b' = isYou(nB) && !isYou(nA) ? 'b' : 'a', them: 'a' | 'b' = me === 'a' ? 'b' : 'a'
  // The other person is only around on the days of a trip you're both on. Every other day is just yours.
  // Pages that aren't about one day (Money, Play) go by the day you're looking at as well as today, since that's the day in the header.
  const AB = ['a', 'b'] as const, both = (x: string) => bothOn(s, x), together = both(sel) || both(today), here: readonly ('a' | 'b')[] = together ? AB : [me], duo = s.trips.some(t => !t.solo)
  type Stand = { key: string; name: string; budget: number; spent: number; left: number; over: boolean; close: boolean }
  const spentIn = (list: Exp[], w: 'a' | 'b', a: string, b: string, short: boolean) => list.reduce((n, e) => e.settle || (short && e.oneOff) || e.date < a || e.date > b ? n : n + share(e)[w], 0)
  const standing = (list: Exp[], w: 'a' | 'b', date: string): Stand[] => ([['day', date === today ? 'today' : 'that day'], ['week', weekOf(date) === weekOf(today) ? 'this week' : 'that week'], ['month', date.slice(0, 7) === today.slice(0, 7) ? 'this month' : 'that month'], ...(curTrip && date >= curTrip.start && date <= curTrip.end ? [[tripKey, curTrip.name]] : [])] as [string, string][]).map(([key, name]) => {
    const budget = s.budgets[key]?.[w] || 0, [a, b] = range(key, date), spent = spentIn(list, w, a, b, key === 'day' || key === 'week'), left = budget - spent
    return { key, name, budget, spent, left, over: !!budget && left < -.005, close: !!budget && left >= -.005 && spent >= budget * .8 }
  })
  const now = standing(s.expenses, me, today), overs = now.filter(x => x.over), anyBudget = now.some(x => x.budget)
  const list = (a: string[]) => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]
  const areIs = (n: string) => isYou(n) ? 'You’re' : `${n} is`
  const overText = (w: 'a' | 'b', o: Stand[]) => `${areIs(who(w))} over budget: ${list(o.map(x => `${x.name} by ${fd(-x.left)}`))}`
  const openBudgets = () => { const o: typeof bd = {}; for (const k of ['day', 'week', 'month', tripKey]) if (k) o[k] = { a: s.budgets[k]?.a ? String(s.budgets[k].a) : '', b: s.budgets[k]?.b ? String(s.budgets[k].b) : '' }; setBd(o); setSheet({ t: 'budget' }) }
  const lastMonth = addD(today.slice(0, 7) + '-01', -1).slice(0, 7)
  const monthHas = (m: string) => s.expenses.some(e => !e.settle && e.date.slice(0, 7) === m)
  const entries = s.expenses.filter(inPer)
  // Looking at another day, week or month in Money logs there. If it includes the day you're on, it's that day.
  const entryDate = ui.view === 'money' && ['day', 'week', 'month'].includes(period) && (sel < from || sel > to) ? mon : sel
  const own = (e: Exp) => !e.settle && e.paid === me && e.split === 'payer' && !both(e.date) // nothing to say about sharing
  const splitText = (e: Exp) => e.settle ? `${who(e.paid)} paid ${obj(who(e.paid === 'a' ? 'b' : 'a'))} back` : `${who(e.paid)} paid, ` + (e.split === 'equal' ? 'split 50/50' : e.split === 'payer' ? `just for ${obj(who(e.paid))}` : `for ${obj(who(e.paid === 'a' ? 'b' : 'a'))}`)
  const daySpent = s.expenses.filter(e => !e.settle && e.date === sel).reduce((n, e) => n + toU(e), 0)
  const amt = expenseAmount(d.amount), amtU = amt / per(d.cur)
  const jd: Draft = drafts[sel] || { who: d.jWho, text: '', photos: [] }, hasDraft = !!(jd.text.trim() || jd.photos.length)
  const setJd = (date: string, f: (x: Draft) => Draft) => setDrafts(o => ({ ...o, [date]: f(o[date] || { who: d.jWho, text: '', photos: [] }) }))
  const dropDraft = (date: string) => setDrafts(o => { const { [date]: _gone, ...rest } = o; return rest })

  // calendar
  const [cy, cm] = ui.month.split('-').map(Number), firstDay = new Date(cy, cm - 1, 1), startIso = addD(iso(firstDay), -firstDay.getDay())
  const weeks = Math.ceil((firstDay.getDay() + new Date(cy, cm, 0).getDate()) / 7)
  const cells = Array.from({ length: weeks * 7 }, (_, k) => addD(startIso, k))
  const tripStats = (t: Trip) => { let empty = 0, n = 0; for (let x = t.start; x <= t.end; x = addD(x, 1)) { n++; if (!s.items.some(i => i.date === x && !i.rep)) empty++ } return { empty, days: n, planned: s.items.filter(i => i.date && !i.rep && i.date >= t.start && i.date <= t.end).length } }

  /* ---------- actions ---------- */
  const openRef = useRef((_x: string) => {}); openRef.current = x => { openExpense(); dd({ eDate: x }) }
  const openExpense = () => { dd({ amount: '', title: '', cat: d.cat && s.cats.some(c => c.id === d.cat) ? d.cat : (s.cats[0]?.id || ''), cur: dayCur(), eDate: entryDate, oneOff: false, shared: false, paid: me, split: 'equal' }); setSheet({ t: 'expense' }) }
  // The day's label picks the likely currency: HK dollars in Hong Kong, patacas in Macau, RMB on the mainland; otherwise the last one used, or US dollars away from a trip.
  function dayCur(): Cur {
    const label = entryDate === sel ? lab : s.labels.find(x => x.id === s.dayLabels[entryDate])
    const n = (label?.name || '').toLowerCase(), lid = label?.id
    return lid === 'hk' || /hong ?kong/.test(n) ? 'HKD' : /maca[uo]/.test(n) ? 'MOP' : lid === 'sz' || lid === 'gz' || /shenzhen|guangzhou|china|beijing|shanghai/.test(n) ? 'CNY' : tripOf(entryDate) ? d.cur : 'USD'
  }
  const saveExpense = () => {
    if (!amt) { say('Enter a positive amount with up to two decimal places.'); return }
    if (!isDate(d.eDate) || iso(pd(d.eDate)) !== d.eDate) { say('Choose an expense date.'); return }
    const e = draftExp(), was = standing(s.expenses, me, e.date), o = standing([...s.expenses, e], me, e.date).filter((x, i) => x.over && x.spent > was[i].spent)
    up({ expenses: [...s.expenses, e] }); setSheet(null)
    setMoneyPanel('log')
    if (ui.view === 'money' && ['day', 'week', 'month'].includes(period) && !inPer(e)) setMdate(e.date)
    const logged = `Logged ${inCur(d.cur, amt)}${d.cur === 'USD' ? '' : `, about ${fd(amtU)}`}`
    if (o.length) say(`${logged}. ${overText(me, o)}.`, { bad: true }); else say(logged)
  }
  const mineOnly = !d.shared && !both(isDate(d.eDate) ? d.eDate : sel) // a day of your own: no questions about who paid
  const draftExp = (): Exp => ({ id: uid(), date: isDate(d.eDate) ? d.eDate : sel, title: d.title.trim() || C(d.cat).name, cat: d.cat || null, amount: Math.round(amt * 100) / 100, cur: d.cur, ...(mineOnly ? { paid: me, split: 'payer' as const } : { paid: d.paid, split: d.split }), ...(d.oneOff ? { oneOff: true as const } : {}) })
  const settle = () => { const id = uid(), lock = (e: Exp): Exp => e.fx ? e : { ...e, fx: per(e.cur), lockedBy: id }; act({ expenses: [...s.expenses.map(lock), lock({ id, date: today, title: 'Settled up', cat: null, amount: Math.round(Math.abs(owe) * 100) / 100, cur: 'USD', paid: owe > 0 ? 'b' : 'a', split: 'other', settle: true })] }, 'Settled up. You’re all square.') }
  const removeExpense = (e: Exp) => act({ expenses: dropExpense(s.expenses, e.id), gone: [...s.gone, e.id] }, 'Expense deleted')
  const putOn = (b: Item, date: string, slot: string) => { setSheet(null); act({ items: [...s.items.filter(x => x.id !== b.id), { ...b, date, slot }] }, `Put on ${short(date)}, ${slotName(slot).toLowerCase()}`) }
  const openAdd = (slot: string) => {
    if (toast?.open) setToast(null)
    setPlan(blankJot); setFindSaved(''); setSheet({ t: 'add', slot })
  }
  // A day is finished once everything planned on it is done; it gets a postmark, and the trip's page in Calendar collects them.
  const dayDone = (x: string, done = s.done) => { const its = done === s.done ? on(x) : itemsOn(s.items, x, today, done); return its.length > 0 && its.every(i => done[i.id]) }
  const placeOf = (x: string) => L(s.dayLabels[x] || null)?.name || tripOf(x)?.name || 'Day done'
  const postmark = (x: string, waves = false) => <Postmark id={x + (waves ? 'w' : '')} place={placeOf(x)} date={[String(pd(x).getDate()), MON[pd(x).getMonth()].toUpperCase(), String(pd(x).getFullYear())]} waves={waves} />
  // Every finished plan puts a keepsake on the shelf. The shelf is worked out from what's done, so un-ticking takes it back.
  const toggle = (id: string, after = '', from = s.done) => {
    const done = { ...from }, on_ = !done[id], it = itemOf(id), x = it?.date
    if (on_ && it?.rep && !it.of && x) { // counts from when it's done: leave a finished copy on today and move the plan on
      const cp: Item = { ...it, id: uid(), date: today, src: it.id }; delete cp.rep; delete cp.alerts
      const nx = afterDone(it, today), i = s.items.findIndex(z => z.id === id), items = [...s.items]
      items.splice(i, 1, ...(nx ? [cp, { ...it, date: nx }] : [cp])); act({ items, done: { ...rekey(done, id, cp.id), [cp.id]: true } }, '')
      hop(); say(nx ? `Done. Next time: ${short(nx)}.` : 'Done, and that was the last one.', { undo: true, keep: cp }); return
    }
    if (on_) done[id] = true; else delete done[id]
    up({ done }); if (!on_ || !it || !x) return
    hop(); say(dayDone(x, done) ? `${keepName(keepFor(it))} for your shelf. That’s all of ${short(x)} done!` : `${keepName(keepFor(it))} for your shelf.${after}`, { keep: it })
  }
  const stepDone = (it: Item, x: Step) => !!s.done[`${it.id}#${x.id}`]
  const tickStep = (it: Item, x: Step) => { // the last step finishes the plan
    const k = `${it.id}#${x.id}`, done = { ...s.done }; if (done[k]) delete done[k]; else done[k] = true
    if (done[k] && it.date && !done[it.id] && it.steps!.every(z => done[`${it.id}#${z.id}`])) toggle(it.id, '', done); else up({ done })
  }
  const setBase = (it: Item, f: (i: Item) => Item) => s.items.map(i => i.id === (it.of || it.id) ? f(i) : i)
  const skipDay = (it: Item) => { act({ items: setBase(it, i => ({ ...i, rep: { ...i.rep!, skip: [...(i.rep!.skip || []), it.date!] } })) }, `Skipped ${short(it.date!)}`); setSheet(null) }
  const kindOf = (w: 'a' | 'b') => s.buds[w] as BuddyKind
  const isOver = (w: 'a' | 'b') => standing(s.expenses, w, today).some(x => x.over)
  const hr = new Date().getHours(), asleep = hr >= 23 || hr < 6
  const moodOn = (w: 'a' | 'b', x: string): Mood => cheer || dayDone(x) ? 'dance' : x !== today ? 'idle' : isOver(w) ? 'worried' : asleep ? 'sleep' : 'idle'
  const face = (w: 'a' | 'b', size = 28) => <Buddy kind={kindOf(w)} who={w} size={size} head wear={s.purse[w].wear} />
  const fresh_ = () => { setStepText(''); setTagText('') }
  const openEdit = (it: Item) => { setEd({ ...(it.of ? s.items.find(z => z.id === it.of)! : it) }); fresh_(); setSheet({ t: 'edit', id: it.id }) }
  // Changing one day of a repeating plan: it becomes a plan of its own (`of` says which copy it replaces) once it's saved.
  const editOne = (it: Item) => { const e: Item = { ...it, id: uid(), of: it.id }; delete e.rep; setEd(e); fresh_(); setSheet({ t: 'edit', id: it.id }) }
  const saveEdit = () => {
    if (!ed) return; const text = ed.text.trim(); if (!text) { say('Give it a name first'); return }
    const dated = !!ed.date && isDate(ed.date), { of, steps, pri, tags, alerts, rep, src, ...e } = ed
    const more = extras({ steps: [...(steps || []), ...lines(stepText)], pri, tags: [...(tags || []), ...(tagText.trim() ? [tagText] : [])], alerts, src, rep: rep && dated && rep.unit === 'week' && rep.from === 'date' && !rep.days?.length ? { ...rep, days: [pd(ed.date!).getDay()] } : rep }, dated, uid)
    const next: Item = { ...e, text: text.slice(0, 200), date: dated ? ed.date : null, slot: dated ? (ed.slot || 'am') : null, line: ed.line.trim(), time: ed.time.trim(), note: ed.note.trim(), local: ed.local.trim(), ...more }
    if (runs(next) && !nextRun(next, next.date!)) { say('With that end date it never comes up'); return }
    const was = s.items.find(i => i.id === ed.id), moved = !was || was.date !== next.date || was.slot !== next.slot // a moved plan goes last in its new place
    const [base, day] = (of || (sheet?.t === 'edit' ? sheet.id : '')).split('@')
    let done = s.done, items = s.items
    if (of) { done = rekey(done, of, next.id); items = items.map(i => i.id === base ? { ...i, rep: { ...i.rep!, skip: [...(i.rep!.skip || []), day] } } : i) }
    else if (was && !runs(was) && runs(next) && was.date) done = rekey(done, was.id, `${was.id}@${was.date}`)
    else if (was && runs(was) && !runs(next)) done = rekey(done, `${was.id}@${day || next.date}`, was.id)
    up({ done, items: moved ? [...items.filter(i => i.id !== ed.id), next] : items.map(i => i.id === ed.id ? next : i) })
    const key = (i?: Item) => JSON.stringify([i?.alerts, i?.rep, i?.date])
    if (next.alerts && next.date && key(was) !== key(next)) { setSheet({ t: 'detail', id: next.id }); say('Saved. Add it to your calendar so your phone rings.') } else { setSheet(null); say('Saved') }
  }
  // One step per line, so a list can be pasted from notes, with or without its bullets.
  const lines = (v: string): Step[] => v.split(/\n+/).map(x => x.replace(/^\s*(?:[-*•‣▪]|\[[ xX]?\]|\d+[.)])\s+/, '').trim()).filter(Boolean).map(text => ({ id: uid(), text: text.slice(0, 200) }))

  /* ---------- reminders ---------- */
  // They show here while the app is open. A web app can't ring the phone once it's closed, so each can be handed to the phone's calendar.
  const { due, next: nextAlert } = reminders(s.items, s.done, today, Date.now(), seen)
  const gotIt = (keys: string[], dates: string[]) => { const n = { ...seen }; keys.forEach((k, i) => { n[k] = dates[i] }); setSeen(n); try { localStorage.setItem(SEEN, JSON.stringify(n)) } catch { /* it will show again */ } }
  const dueText = (i: Item) => i.date === today || (i.date! < today) ? 'today' : i.date === addD(today, 1) ? 'tomorrow' : short(i.date!)
  const rang = useRef<Set<string> | null>(null), dueRef = useRef(due); dueRef.current = due
  useEffect(() => {
    if (nextAlert === null) return
    const wait = setTimeout(() => wake(n => n + 1), Math.min(nextAlert - Date.now() + 200, 3e7)); return () => clearTimeout(wait)
  }, [nextAlert])
  const newly = due.map(x => x.key).join()
  useEffect(() => { // what was already waiting when the app opened is on the day page; only pop up for ones that go off while it's open
    if (!rang.current) { rang.current = new Set(newly.split(',')); return }
    for (const x of dueRef.current.filter(z => !rang.current!.has(z.key))) {
      rang.current.add(x.key); const text = `${x.item.text}, ${dueText(x.item)}`; say(`Reminder: ${text}`, { open: x.item.id })
      if ('Notification' in window && Notification.permission === 'granted') navigator.serviceWorker?.ready.then(r => r.showNotification(x.item.text, { body: `${dueText(x.item)[0].toUpperCase()}${dueText(x.item).slice(1)}, ${slotName(x.item.slot).toLowerCase()}`, tag: x.key, icon: './icons/icon-192.png' })).catch(() => {})
    }
  }, [newly])
  const toCalendar = (list_: Item[]) => {
    const n = list_.reduce((k, i) => k + i.alerts!.length, 0)
    deliver(new File([calendarFile(list_, today)], 'planner-reminders.ics', { type: 'text/calendar' }), 'Planner reminders', 'Sent to your calendar', `Saved ${n} reminder${n === 1 ? '' : 's'}. Open the file to add ${n === 1 ? 'it' : 'them'} to your calendar.`)
  }
  const withAlerts = s.items.filter(i => i.alerts?.length && i.date && (runs(i) ? nextRun(i, today) : i.rep || (i.date >= today && !s.done[i.id])))
  const allTags = [...s.items.reduce((m, i) => { for (const x of i.tags || []) if (!m.has(x.toLowerCase())) m.set(x.toLowerCase(), x); return m }, new Map<string, string>()).values()].sort((a, b) => a.localeCompare(b))
  const meta = (it: Item) => { const n = it.steps?.length || 0; if (!n && !it.pri && !it.rep && !it.alerts && !it.tags) return null; return (
    <span className="meta">
      {!!it.pri && <span className={'pri p' + it.pri}><Ic k="flag" />{PRI[it.pri]}</span>}
      {n > 0 && <span><Ic k="steps" />{it.steps!.filter(x => stepDone(it, x)).length} of {n}</span>}
      {it.rep && <span><Ic k="repeat" />{ruleText(it.of ? s.items.find(z => z.id === it.of)! : it, sheet?.t !== 'detail')}</span>}
      {!!it.alerts && <span><Ic k="bell" />{it.alerts.length > 1 ? `${it.alerts.length} reminders` : clock(it.alerts[0].at)}</span>}
      {it.tags?.map(x => <span key={x} className="hash">#{x}</span>)}
    </span>) }
  const copyPlan = () => {
    const t = curTrip, from = t ? t.start : sel, to = t ? t.end : sel
    const one = (i: Item, p: string) => { const o = [`${p}- ${i.text}${L(i.label) ? ` (${L(i.label)!.name})` : ''}${s.done[i.id] ? ' [done]' : ''}`]; if (via(i)) o.push(`${p}  Getting there: ${via(i)}`); for (const x of i.steps || []) o.push(`${p}  [${s.done[`${i.id}#${x.id}`] ? 'x' : ' '}] ${x.text}`); if (i.note) o.push(`${p}  Notes: ${i.note.replace(/\s*\n+\s*/g, ' / ')}`); return o }
    const out = [t ? `${t.name}, ${long(t.start)} to ${long(t.end)}` : long(sel)]
    for (let x = from; x <= to; x = addD(x, 1)) {
      out.push('', long(x) + (L(s.dayLabels[x]) ? `, ${L(s.dayLabels[x])!.name}` : ''))
      for (const b of s.bookings.filter(b => b.date === x)) out.push(`  ${b.kind}: ${b.title}${b.time ? ', ' + b.time : ''}${b.code ? ', booking ' + b.code : ''}`)
      let any = false
      for (const [k, l] of SLOTS) { const its = on(x).filter(i => i.slot === k); if (its.length) { any = true; out.push(`  ${l}`); for (const i of its) out.push(...one(i, '    ')) } }
      if (!any) out.push('  Nothing planned')
    }
    const bank = s.items.filter(i => !i.date); if (bank.length) { out.push('', 'Ideas not on a day yet'); for (const i of bank) out.push(...one(i, '  ')) }
    const text = out.join('\n')
    navigator.clipboard?.writeText(text).then(() => { setSheet(null); say('Plan copied. Paste it into notes or a message.') }, () => setSheet({ t: 'copy', text }))
  }
  const deliver = async (file: File, title: string, shared: string, saved: string) => {
    try { if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title }); say(shared); return } } catch (e: any) { if (e?.name === 'AbortError') { setToast(null); return } }
    const url = URL.createObjectURL(file), a = document.createElement('a'); a.href = url; a.download = file.name; document.body.appendChild(a); a.click(); a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 10000); say(saved)
  }
  const backup = async () => {
    say('Making your backup…')
    await deliver(new File([await makeBackup(s)], `planner-backup-${today}.json`, { type: 'application/json' }), 'Planner backup', 'Backup ready. Keep it somewhere safe, like Drive.', 'Backup saved to your downloads')
  }
  // Android only lets apps share certain kinds of file, and plain text is one of them.
  const sendMine = async () => {
    say('Getting your entries ready…')
    await deliver(new File([await makeBackup({ ...sharedPart(s, me), names: { ...s.names, [them]: 'Partner' } })], `planner-entries-${today}.txt`, { type: 'text/plain' }), 'Planner entries', 'Sent. They add it from More in their app.', 'File saved to your downloads. Send it in any chat.')
  }
  // Their own copy of the app: a file with the trips you share, their buddy, points and outfits. Nothing about your own days.
  const saveGift = async () => {
    say('Getting it ready…') // the file isn't named after them: they'd see the nickname
    await deliver(new File([await makeBackup(partnerCopy(s, me, callMe ?? (isYou(who(me)) ? '' : who(me))), onlyMine(s, me))], `planner-copy-${today}.json`, { type: 'application/json' }), 'Planner copy', 'Sent. They open it with Restore backup.', 'Saved to your downloads. Send it to them in any chat.')
  }
  const applyGift = async () => {
    if (!gift) return; const { data } = takeIn(s, gift.data, gift.left), failed = await storePhotos(gift.photos, Object.keys(gift.photos))
    setSheet(null); doneWelcome(); act(data, failed ? `Added, but ${failed} photo${failed > 1 ? 's' : ''} didn’t fit` : 'All set. This app is yours now.'); setGift(null)
  }
  const restore = async (f: File) => {
    const b = parseBackup(await f.text())
    if (!b) { say('That file isn’t a planner backup'); return }
    if (b.gift) { if (b.from === phoneId()) say(`That one is for ${poss(nB)} phone, not this one`); else { setGift(b); setSheet({ t: 'take' }) } return }
    if (b.from && b.from !== phoneId()) { setGift(b); setSide(null); setCallMe(null); setSheet({ t: 'whose' }); return } // it was someone's own app: ask whose this one is before calling anybody "You"
    const { data } = b
    if (!confirm(`Replace everything in the app with this backup (${data.items.length} ideas, ${data.expenses.length} expenses, ${data.journal.length} journal entries)? You can undo this.`)) return
    const failed = await storePhotos(b.photos, Object.keys(b.photos))
    setSheet(null); act(data, failed ? `Backup restored, but ${failed} photo${failed > 1 ? 's' : ''} didn’t fit` : 'Backup restored')
  }
  // Set this phone up as one person's or the other's, from a backup of the other phone or on the spot.
  const saveSide = async (here: boolean) => {
    const name = callMe ?? ''
    if (here) act(switchSide(s, name || (isYou(who(me)) ? '' : who(me)), strays === 'mine'), `This is ${poss(who(them))} app now`)
    else if (gift) {
      const f = gift.data, m = sideOf(f), my = f.names[m].trim(), data = side === 'same' ? f : takeIn(s, partnerCopy(f, m, name || (isYou(my) ? '' : my)), onlyMine(f, m)).data
      const failed = await storePhotos(gift.photos, [...data.journal, ...data.bookings].flatMap(x => x.photos)); act(data, failed ? `Done, but ${failed} photo${failed > 1 ? 's' : ''} didn’t fit` : side === 'same' ? 'Everything is here' : 'All set. This app is yours now.'); setGift(null)
    }
    setSheet(null); doneWelcome()
  }
  const doneWelcome = () => { setWelcome(false); try { localStorage.setItem(WELCOMED, '1') } catch { /* it asks again next time */ } }
  const openMerge = async (f: File) => {
    const b = parseBackup(await f.text())
    if (!b) { say('That file isn’t from this app'); return }
    if (b.gift) { if (b.from === phoneId()) say(`That one is for ${poss(nB)} phone, not this one`); else { setGift(b); setSheet({ t: 'take' }) } return }
    const same = sameSide(s, b.data), a = b.data.names.a.trim().toLowerCase()
    const flip = s.mirror || b.data.mirror ? !!s.mirror !== !!b.data.mirror : same !== null ? !same : b.from === phoneId() ? false : readSides()[b.from] ?? !(a !== 'you' && a === nA.toLowerCase())
    setMg({ ...b, flip, sure: same !== null || !!s.mirror !== !!b.data.mirror }); setSheet({ t: 'merge' })
  }
  const applyMerge = async () => {
    if (!mg) return
    const m = merge(s, mg.data, mg.flip), failed = await storePhotos(mg.photos, m.journal.flatMap(j => j.photos))
    if (mg.from) try { localStorage.setItem(SIDES, JSON.stringify({ ...readSides(), [mg.from]: mg.flip })) } catch { /* it will ask again */ }
    setSheet(null); act(m.data, failed ? `Added, but ${failed} photo${failed > 1 ? 's' : ''} didn’t fit on this phone` : 'Added to yours')
  }
  const addPhotos = async (input: HTMLInputElement, then: (ids: string[]) => void, max?: number, quality?: number) => {
    const files = [...(input.files || [])].slice(0, 12); input.value = ''; if (!files.length) return
    say(`Adding ${files.length} photo${files.length > 1 ? 's' : ''}…`)
    const ids: string[] = []; let bad = false
    for (const f of files) { try { const b = await compress(f, max, quality), id = await putPhoto(b); urls.set(id, URL.createObjectURL(b)); ids.push(id) } catch { bad = true } }
    then(ids); if (bad) say('A photo couldn’t be saved. The phone may be out of space.'); else setToast(null)
  }
  const moveItem = (id: string, slot: string, before: string | null) => setS(o => {
    const [base, x] = id.split('@'), to = before?.split('@')[0] || null, was = o.items.find(i => i.id === base); if (!was || to === base) return o
    const it = x && was.rep ? { ...was, rep: { ...was.rep, at: { ...was.rep.at, [x]: slot } } } : { ...was, slot } // another part of the day, on this date only
    const rest = o.items.filter(i => i.id !== base), at = to ? rest.findIndex(i => i.id === to) : -1
    rest.splice(at < 0 ? rest.length : at, 0, it); return { ...o, items: rest }
  })

  /* ---------- the header ---------- */
  const titleFor = () => {
    if (!wide && ui.view === 'cal') return [String(cy), MONL[cm - 1]]
    if (!wide && ui.view === 'money') return [together ? `${nA} and ${nB}` : isYou(who(me)) ? 'Just you' : who(me), 'Money']
    if (!wide && ui.view === 'ideas') return [`${bank.length} not on a day yet`, 'Ideas']
    if (!wide && ui.view === 'play') { const n = pointsIn(s.purse[me]); return [`${n} point${n === 1 ? '' : 's'}`, 'Play'] }
    if (!wide && ui.view === 'journal') return [`${s.journal.length} entr${s.journal.length === 1 ? 'y' : 'ies'}`, 'Journal']
    return [`${(selTrip && !wide ? MON : MONL)[selD.getMonth()]} ${selD.getFullYear()}${selTrip ? `, ${selTrip.name} day ${Math.round((+selD - +pd(selTrip.start)) / 864e5) + 1}` : ''}`, `${WD[selD.getDay()]} ${selD.getDate()}${compact ? ' ' + MON[selD.getMonth()] : ''}`]
  }
  const [hSub, hTitle] = titleFor()
  const monthNav = ui.view === 'cal' && !wide
  const masthead = (
    <header ref={head} className={'mast' + (compact ? ' mini' : '')}>
      <div className="mast-row">
        <div className="mast-date"><p className="mast-sub">{hSub}</p><h1>{hTitle}</h1></div>
        <div className="mast-ctl">
          {sel !== today && (ui.view === 'day' || ui.view === 'cal' || wide) && <button className="ghost" onClick={() => goDay(today)}>Today</button>}
          {(ui.view === 'day' || ui.view === 'cal' || wide) && <>
            <button className="sq" aria-label={monthNav ? 'Previous month' : 'Previous day'} onClick={() => monthNav ? setUi(u => ({ ...u, month: iso(new Date(cy, cm - 2, 1)).slice(0, 7) })) : go(addD(sel, -1))}><Chev d="l" /></button>
            <button className="sq" aria-label={monthNav ? 'Next month' : 'Next day'} onClick={() => monthNav ? setUi(u => ({ ...u, month: iso(new Date(cy, cm, 1)).slice(0, 7) })) : go(addD(sel, 1))}><Chev d="r" /></button>
          </>}
          <button className="sq" aria-label="More: backup, restore, trips" onClick={() => setSheet({ t: 'more' })}><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="3.5" cy="9" r="1.6" fill="currentColor" /><circle cx="9" cy="9" r="1.6" fill="currentColor" /><circle cx="14.5" cy="9" r="1.6" fill="currentColor" /></svg></button>
        </div>
      </div>
      {(ui.view === 'day' || wide) && <div className="strip" ref={strip}>
        {Array.from({ length: 43 }, (_, k) => addD(sel, k - 21)).map(x => { const xd = pd(x), planned = on(x).length > 0; return (
          <button key={x} className={'pip' + (tripOf(x) ? ' in-trip' : '')} aria-current={x === sel ? 'date' : undefined} aria-label={`${long(x)}${planned ? ', has plans' : ''}`} onClick={() => goDay(x)}>
            <span className="pip-wd">{xd.getDate() === 1 ? MON[xd.getMonth()] : WD[xd.getDay()]}</span>
            <span className="pip-n">{xd.getDate()}</span>
            <span className={'pip-dot' + (planned ? ' on' : '')} />
            <span className="pip-today">{x === today ? 'today' : ''}</span>
          </button>) })}
      </div>}
    </header>
  )

  const choose = <T extends string>(cur: T, opts: [T, string][], set: (v: T) => void, label: string) => (
    <div className="seg" role="group" aria-label={label}>{opts.map(([v, l]) => <button key={v} aria-pressed={cur === v} onClick={() => set(v)}>{l}</button>)}</div>)

  /* ---------- points: each of you, for each finished day within your own day budget ---------- */
  // Someone who isn't here today, or who has their own copy of the app, collects and spins there.
  const players: readonly ('a' | 'b')[] = s.apart ? [me] : here, pot = (w: 'a' | 'b') => pointsIn(s.purse[w]), dayBudget = !!s.budgets.day?.[me]
  const up1 = (w: 'a' | 'b', f: (p: Purse) => Purse) => setS(o => ({ ...o, purse: { ...o.purse, [w]: f(o.purse[w]) } }))
  type Earned = { x: string; w: 'a' | 'b'; n: number; spent: number; budget: number; logged: boolean }
  const toCollect: Earned[] = []
  for (const w of s.apart ? [me] : AB) if (s.budgets.day?.[w]) for (let x = [s.purse[w].since, addD(today, -14)].sort()[1]; x < today; x = addD(x, 1)) { if (x in s.purse[w].got || (w !== me && !both(x))) continue
    const z = standing(s.expenses, w, x)[0], n = dayPoints(z.spent, z.budget), logged = s.expenses.some(e => !e.settle && e.date === x); if (n && (logged || x >= addD(today, -3))) toCollect.push({ x, w, n, spent: z.spent, budget: z.budget, logged }) } // a day with nothing logged is only asked about while it's easy to remember
  toCollect.sort((a, b) => a.x.localeCompare(b.x))
  const ready = toCollect.filter(c => c.logged), askDay = toCollect.filter(c => !c.logged).map(c => c.x).pop(), unsure = toCollect.filter(c => c.x === askDay && !c.logged), sumN = (r: Earned[]) => r.reduce((n, c) => n + c.n, 0)
  const collect = (rows: Earned[]) => {
    const got = (w: 'a' | 'b') => rows.filter(c => c.w === w); for (const w of AB) if (got(w).length) up1(w, p => ({ ...p, got: { ...p.got, ...Object.fromEntries(got(w).map(c => [c.x, c.n])) } }))
    hop(); say(got('a').length && got('b').length ? `${sumN(got('a'))} points for ${obj(nA)}, ${sumN(got('b'))} for ${obj(nB)}` : `${sumN(rows)} points for sticking to the budget`)
  }
  const todayPoints = dayBudget ? (z => dayPoints(z.spent, z.budget))(standing(s.expenses, me, today)[0]) : 0
  const spinner = turner && players.includes(turner) ? turner : me, points = pot(spinner), owned = new Set(s.purse[spinner].prizes.map(x => x.what)), foundBy = (w: 'a' | 'b') => new Set(s.purse[w].prizes.map(x => x.what.split('-')[0])).size
  const spin = () => {
    const w = spinner, what = points >= SPIN && !won ? drawPrize(s.purse[w]) : null; if (!what) return
    const prize = { id: uid(), what, date: today, cost: SPIN }
    setWon(RARE_COL[wearOf(what)!.rare]); try { navigator.vibrate?.([25, 90, 25, 90, 40]) } catch { /* it's only a buzz */ }
    ft.current = setTimeout(() => { setWon(null); up1(w, p => ({ ...p, prizes: [...p.prizes, prize] })); hop(); setSheet({ t: 'prize', id: prize.id, w }) }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 300 : 1800)
  }
  // One thing in each place: a new hat replaces the old one. Null takes that place's off.
  const putOnBuddy = (w: 'a' | 'b', slot: Slot, k: string | null) => { up1(w, p => ({ ...p, wear: [...p.wear.filter(z => wearOf(z)!.slot !== slot), ...(k ? [k] : [])] })); if (k) hop() }

  /* ---------- Day ---------- */
  const sky = sel === today ? skyAt(new Date().getHours()) : dark ? 'night' : 'day'
  const soon = [...s.trips].filter(t => t.start > today).sort((a, b) => a.start.localeCompare(b.start))[0], soonIn = soon ? Math.round((+pd(soon.start) - +pd(today)) / 864e5) : 0
  const dayView = (
    <section className="sheet" aria-label={`Plan for ${long(sel)}`} onTouchStart={e => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
      onTouchEnd={e => { const dx = e.changedTouches[0].clientX - touch.current.x, dy = e.changedTouches[0].clientY - touch.current.y; if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) goDay(addD(sel, dx < 0 ? 1 : -1)) }}>
      <div className={'scene-box sky-' + sky}>
        <Scene date={sel} kind={sceneFor(lab?.name || '')} sky={sky} pair={{ a: kindOf('a'), b: kindOf('b'), ma: moodOn('a', sel), mb: moodOn('b', sel), wa: s.purse.a.wear, wb: s.purse.b.wear, only: both(sel) ? undefined : me }} />
        <button className="crew-btn" aria-label="Your buddies" onClick={() => { hop(); setSheet({ t: 'buds' }) }} />
        {dayDone(sel) ? <span key={sel} className="scene-mark">{postmark(sel, true)}<span className="vh">{short(sel)} is finished</span></span>
          : sel === today && soon && <button className="luggage" onClick={() => goDay(soon.start)}><b>{soonIn}</b><span>{soonIn === 1 ? 'day' : 'days'} to<br />{soon.name}</span></button>}
      </div>
      <div className="day-head">
        <button className="chip" onClick={() => { dd({ newLabel: '' }); setSheet({ t: 'label' }) }} style={{ borderColor: lab?.color || 'var(--line)' }}>
          <span className="dot" style={{ background: lab?.color || 'transparent', borderColor: lab?.color || 'var(--mute)' }} />{lab ? lab.name : 'Add a label'}
        </button>
        <span className="mute">{onDay.length ? `${onDay.filter(i => s.done[i.id]).length} of ${onDay.length} done` : 'Nothing planned yet'}</span>
      </div>

      {welcome && !s.items.length && !s.expenses.length && !s.trips.length && !s.journal.length && <section className="welcome" aria-label="Set up this phone"><h2 className="plain">Set up this phone</h2>
        {IOS && !INSTALLED && <p className="note-box">On iPhone, first tap Share, then <b>Add to Home Screen</b>, and open the app from there. It keeps its own data, separate from Safari, so set it up in that one.</p>}
        {mate === null ? <><button className="btn primary full" onClick={() => giftIn.current?.click()}>Someone sent me a file</button><button className="btn full" onClick={() => setMate('')}>Start my own</button></>
          : <form className="grow welcome-f" onSubmit={e => { e.preventDefault(); up({ names: { a: 'You', b: mate.trim().slice(0, 30) || 'Partner' } }); doneWelcome(); say('Ready when you are') }}><label className="field">Who do you go on trips with? (optional)<input value={mate} placeholder="Their name" maxLength={30} autoComplete="off" onChange={e => setMate(e.target.value)} /></label><button className="btn primary full" type="submit">Done</button></form>}
        <input ref={giftIn} type="file" className="vh" tabIndex={-1} aria-label="Open a file" onChange={e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) restore(f) }} /></section>}

      {sel === today && due.length > 0 && <section className="due" aria-label="Reminders"><h2 className="plain"><Ic k="bell" size={18} />Reminders</h2>
        {due.map(x => <div key={x.key} className="due-row"><button className="line-main" onClick={() => setSheet({ t: 'detail', id: x.item.id })}><span className="pen">{x.item.text}</span><span className="small">{dueText(x.item)[0].toUpperCase() + dueText(x.item).slice(1)}, {slotName(x.item.slot).toLowerCase()}</span></button><button className="btn small-b" aria-label={`Got it: ${x.item.text}`} onClick={() => gotIt([x.key], [x.item.date!])}>Got it</button></div>)}</section>}

      {sel === today && overs.length > 0 && <button className="alert" onClick={() => { setMoneyPanel('budget'); setUi(u => ({ ...u, view: 'money' })) }}><Warn /><span>{overText(me, overs)}</span></button>}

      {nxt && (() => { const dr = directions(nxt); return (
        <div className="next">
          <p className="next-k">Up next this {slotName(nxt.slot).toLowerCase()}</p>
          <p className="next-t">{nxt.text}</p>
          {via(nxt) && <p className="next-v">{via(nxt)}</p>}{meta(nxt)}
          <div className="row-btns">
            {goes(nxt) ? <a className="btn primary" href={dr.url} target="_blank" rel="noopener">{dr.label}</a> : !!nxt.steps && <button className="btn primary" onClick={() => setSheet({ t: 'detail', id: nxt.id })}>Open checklist</button>}
            <button className="btn" onClick={() => { toggle(nxt.id, ' On to the next one.') }}>Mark done</button>
          </div>
        </div>) })()}

      {s.bookings.filter(b => b.date === sel).map(b => (
        <div key={b.id} className="booking"><div className="tk">
          <button className="booking-main" onClick={() => setSheet({ t: 'ticket', id: b.id })}>
            <span className="kind"><KindArt kind={b.kind} />{b.kind}</span>
            <span className="grow"><span className="pen">{b.title}</span><span className="mute small">{[b.time, b.code && `Booking ${b.code}`].filter(Boolean).join(', ')}{(b.time || b.code) && '. '}{b.photos.length ? `Show ticket${b.photos.length > 1 ? 's' : ''}` : 'Add a ticket photo'}</span></span>
          </button>
          <button className="x" aria-label={`Delete booking ${b.title}`} onClick={() => act({ bookings: s.bookings.filter(z => z.id !== b.id) }, 'Booking deleted')}><X /></button>
        </div></div>))}

      {SLOTS.map(([k, label]) => { const its = onDay.filter(i => i.slot === k); return (
        <div key={k} className={'slot slot-' + k}>
          <h2><SlotArt k={k} /><span>{label}</span><span className="count">{its.length ? `${its.length} planned` : ''}</span>{its.length > 1 && <button className="reorder" onClick={() => setSheet({ t: 'order' })} aria-label={`Reorder ${label.toLowerCase()} plans`}>Reorder</button>}
            <button className="slot-add" aria-label={`Add to ${label.toLowerCase()}`} onClick={() => openAdd(k)}><IdeaIcon k="plus" /></button>
          </h2>
          {its.map(it => { const done = !!s.done[it.id], col = (L(it.label) || { color: '#6B7A8F' }).color, twin = onDay.find(o => o !== it && o.text.trim().toLowerCase() === it.text.trim().toLowerCase()); return (
            <div key={it.id} className={'line' + (done ? ' is-done' : '')}>
              <button className="tick" aria-pressed={done} aria-label={done ? `Mark ${it.text} not done` : `Mark ${it.text} done`} onClick={() => toggle(it.id)}>{done ? <Stamp id={it.id} /> : <span className="check" aria-hidden="true" />}</button>
              <button className="line-main" onClick={() => setSheet({ t: 'detail', id: it.id })}>
                <span className="pen line-t">{it.text}</span>
                {via(it) && <span className="line-v">{via(it)}</span>}
                {meta(it)}
                {twin && <span className="flag">Also in the {slotName(twin.slot).toLowerCase()}. Duplicate?</span>}
              </button>
              {done && <span className="line-keep" title={keepName(keepFor(it))}><Keep k={keepFor(it)} id={it.id} size={30} /></span>}
              {it.label !== lid && L(it.label) && <span className="tag" style={{ borderColor: col }} title={L(it.label)?.name}>{L(it.label)?.tag}</span>}
            </div>) })}
          {!its.length && <p className="empty-slot">Nothing planned</p>}
        </div>) })}

      <button className="btn primary full add-day" onClick={() => openAdd(nxt?.slot || (SLOTS.find(([k]) => !onDay.some(i => i.slot === k)) || SLOTS[0])[0])}><IdeaIcon k="plus" />Add to this day</button>

      {routeOk && <div className="route">
        <h2 className="plain">Walk the day in Google Maps</h2>
        <p className="mute small">{stops.length} stops in order{stops.length > 5 ? ', in parts, because a phone link takes 5 stops at most' : ''}. For the MTR or a bus, open a stop and use its directions.</p>
        <div className="row-btns">{routes.map(r => <a key={r.label} className="btn" href={r.url} target="_blank" rel="noopener">{r.label}</a>)}</div>
      </div>}

      <div className="foot-cells">
{(() => { const x = standing(s.expenses, me, sel)[0], dayAside = s.expenses.reduce((n, e) => e.oneOff && e.date === sel ? n + share(e)[me] : n, 0); return (
        <button className={'cell' + (x.over ? ' bad' : '')} onClick={openExpense}><span className="mute small">{x.budget ? (isYou(who(me)) ? 'You spent this day' : `${who(me)} spent this day`) : 'Spent this day'}</span><span className="pen big">{fd(x.budget ? x.spent : daySpent)}</span>{!!x.budget && dayAside > .004 && <span className="mute small">plus {fd(dayAside)} one-off</span>}<span className="mute small cell-b">{x.over ? <><Warn size={14} />{fd(-x.left)} over</> : x.budget ? `${fd(x.left)} left of ${fd(x.budget)}` : daySpent ? 'In US dollars' : 'Nothing yet'}</span><span className="act-t">Add expense</span></button>) })()}
        {(() => { const n = pot(me), spins = Math.floor(n / SPIN); return (
        <button className="cell" onClick={() => setUi(u => ({ ...u, view: 'play' }))}><span className="mute small">Capsule machine</span><span className="pen big">{n} point{n === 1 ? '' : 's'}</span><span className="mute small">{toCollect.length ? 'And more to collect' : spins ? `Enough for ${spins} spin${spins === 1 ? '' : 's'}` : dayBudget ? `${SPIN - n} more for a spin` : 'Set a day budget to earn some'}</span><span className="act-t">{spins || toCollect.length ? 'Go for a spin' : 'Take a look'}</span></button>) })()}
      </div>
      <button className="add-line wide" onClick={() => { dd({ bTitle: '', bTime: '', bCode: '' }); setSheet({ t: 'booking' }) }}>Add a booking: train, flight or hotel</button>
      {!wide && <p className="mute small center">Swipe sideways to change day</p>}
    </section>
  )

  /* ---------- Calendar ---------- */
  const calView = (
    <section className="cal" aria-label={`${MONL[cm - 1]} ${cy}`}>
      {wide && <div className="cal-head"><button className="sq" aria-label="Previous month" onClick={() => setUi(u => ({ ...u, month: iso(new Date(cy, cm - 2, 1)).slice(0, 7) }))}><Chev d="l" /></button><h2 className="plain">{MONL[cm - 1]} {cy}</h2><button className="sq" aria-label="Next month" onClick={() => setUi(u => ({ ...u, month: iso(new Date(cy, cm, 1)).slice(0, 7) }))}><Chev d="r" /></button></div>}
      <div className="grid7">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((w, i) => <span key={i} className="wk" aria-hidden="true">{w}</span>)}
        {cells.map(x => { const xd = pd(x), inM = xd.getMonth() === cm - 1, t = tripOf(x); return (
          <button key={x} className={'cd' + (t ? ' trip' : '') + (inM ? '' : ' out') + (x === sel ? ' sel' : '') + (x === today ? ' now' : '')} aria-label={`${long(x)}${t ? ', ' + t.name : ''}`} aria-current={x === sel ? 'date' : undefined} onClick={() => goDay(x)}>
            <span className="cd-n">{xd.getDate()}</span>
            <span className="cd-dots">{dots(x).map(c => <i key={c} style={{ background: c }} />)}</span>
            {s.journal.some(j => j.date === x) && <span className="cd-j" aria-hidden="true">✎</span>}
          </button>) })}
      </div>
      <p className="mute small">Shaded days are trips. Dots are the colours of what's planned there.{s.journal.length > 0 && ' ✎ marks a journal entry.'}</p>
      {[...s.trips].sort((a, b) => a.start.localeCompare(b.start)).map(t => { const st = tripStats(t); return (
        <div key={t.id} className="trip-card">
          <p className="mute small">Trip</p>
          <p className="pen big">{t.name}, {pd(t.start).getDate()} {MON[pd(t.start).getMonth()]} to {pd(t.end).getDate()} {MON[pd(t.end).getMonth()]} {pd(t.end).getFullYear()}</p>
          <p className="small">{st.planned} plans over {st.days} days, {st.empty} day{st.empty === 1 ? '' : 's'} with nothing planned.</p>
          <button className="btn primary" onClick={() => goDay(t.start)}>Go to day 1</button>
          {st.days <= 60 && (() => { const ds = Array.from({ length: st.days }, (_, k) => addD(t.start, k)), n = ds.filter(x => dayDone(x)).length; return <>
            <h3 className="stamps-h">Postmarks<span className="mute small">{n ? `${n} of ${st.days} days` : 'Finish a day’s plans to get its postmark'}</span></h3>
            <div className="stamps">{ds.map(x => { const ok = dayDone(x); return <button key={x} className={ok ? 'got' : ''} aria-label={`${long(x)}, ${ok ? 'finished' : 'not finished yet'}`} onClick={() => goDay(x)}>{ok ? postmark(x) : <span className="blank"><b>{pd(x).getDate()}</b><i>{WD[pd(x).getDay()]}</i></span>}</button> })}</div></> })()}
        </div>) })}
      <button className="add-line" onClick={() => setSheet({ t: 'more' })}>{s.trips.length ? 'Add or change trips' : 'Add a trip to shade its days'}</button>
    </section>
  )

  /* ---------- Money ---------- */
  const moneyView = (
    <section className="bill pp-wallet" aria-label="Money">
      {overs.length > 0 && moneyPanel !== 'budget' && <button className="alert" onClick={() => setMoneyPanel('budget')}><Warn/><span>{overText(me, overs)}</span><WalletIcon k="next" /></button>}
      <div className="seg" role="group" aria-label="Which spending to show">
        {([['day', 'Day'], ['week', 'Week'], ['month', 'Month'], ...(curTrip ? [['trip', 'Trip']] : []), ['all', 'All']] as [Data['period'], string][]).map(([k, l]) => <button key={k} aria-pressed={period === k} onClick={() => up({ period: k })}>{l}</button>)}
      </div>
      <section className="pp-fare" aria-label="Spending summary">
        <div className="h-row"><h2 className="plain">{periodName[0].toUpperCase() + periodName.slice(1)}</h2>
          {['day', 'week', 'month'].includes(period) && <span className="step"><button className="sq" aria-label={`Previous ${period}`} onClick={() => stepBy(-1)}><Chev d="l" /></button><button className="sq" aria-label={`Next ${period}`} onClick={() => stepBy(1)}><Chev d="r" /></button></span>}</div>
        <div className="pp-fare-body">
          <div>
            <span className="pp-kicker">{folk().length > 1 ? 'Spent together' : 'Total spent'}</span>
            <p className="pp-sum num">{fd(total)}</p>
            <p className="pp-count">{spend.length} {spend.length === 1 ? 'expense' : 'expenses'} · USD</p>
          </div>
          <PocketArt size={126}/>
        </div>
        {!!aside.length && <p className="pp-aside">One-offs excluded · {fd(aside.reduce((sum,e) => sum + toU(e),0))}</p>}
        <div className="pp-perforation" />
        <button className="btn primary full" onClick={openExpense}><WalletIcon k="add" size={23}/>Add expense</button>
      </section>
      <div className="pp-balance">
        <button className="pp-pals" aria-label="Your buddies" onClick={() => { hop(); setSheet({ t: 'buds' }) }}>{here.map(w => <span key={w}><Buddy kind={kindOf(w)} who={w} size={36} head wear={s.purse[w].wear} mood={isOver(w) ? 'worried' : cheer ? 'dance' : 'idle'} /></span>)}</button>
        <div className="grow"><b>{!square || together ? balance : who(me)}</b>
          <span className="mute small">{!square ? 'Balance across all dates' : together ? 'No outstanding balance' : 'Personal expenses'}</span></div>
        {!square && <button className="btn small-b" onClick={settle}>Settle up</button>}
      </div>
      <div className="pp-views" role="group" aria-label="Money view">
        {([['log','Activity'],['breakdown','Breakdown'],['budget','Budgets']] as const).map(([key,text]) => <button key={key} aria-pressed={moneyPanel === key} onClick={() => setMoneyPanel(key)}>{text}</button>)}
      </div>
      {moneyPanel === 'log' && <Receipts key={period + ':' + from + ':' + entries.length} rows={entries}
        shortDate={short} original={e => inCur(e.cur, e.amount)} converted={e => fd(toU(e))}
        info={e => ({ category: e.settle ? 'Settled up' : C(e.cat).name, color: e.settle ? 'var(--s2)' : C(e.cat).color,
          detail: e.settle ? splitText(e) : C(e.cat).name + (own(e) ? '' : ' · ' + splitText(e)) })}
        open={e => setSheet({ t: 'exp', id: e.id })} remove={removeExpense} />}
      {moneyPanel === 'breakdown' && <>
      <section className="budgets" aria-label={`Budgets, ${periodName}`}>
        <h2 className="plain">Spending by person</h2>
        <div className={'pies' + (folk().length < 2 ? ' one' : '')}>
          {folk().map(w => { const sl = personSlices(w), spent = sl.reduce((n, x) => n + x.value, 0), b = bud?.[w] || null, left = b ? b - spent : null; return (
            <div key={w} className={'pie-cell' + (left !== null && left < -.005 ? ' bad' : '')}>
              <p className="pie-name">{face(w)}{who(w)}</p>
              <Pie slices={sl} budget={b} picked={pick?.w === w ? pick.k : null} onPick={k => setPick(p => p?.w === w && p.k === k ? null : { w, k })}
                label={`${poss(who(w))} spending, ${periodName}: ${sl.filter(x => x.value).map(x => `${x.name} ${fd(x.value)}`).join(', ') || 'nothing yet'}${b ? `. ${left! >= 0 ? fd(left!) + ' left' : fd(-left!) + ' over'} of ${fd(b)}` : ''}`}>
                {b ? (left! >= -.005 ? <><b>{fd(Math.max(0, left!))}</b><span>left</span></> : <><b className="over"><Warn size={13} />{fd(-left!)}</b><span>over</span></>)
                  : <><b>{fd(spent)}</b><span>spent</span></>}
              </Pie>
              <p className="pie-sum">{b ? <>{fd(spent)} of {fd(b)}</> : budgetKey ? 'No budget yet' : 'No budget'}</p>
            </div>) })}
        </div>
        <p className="pie-pick" aria-live="polite">{pickText}</p>
        {!!legend.length && <ul className="legend">{legend.map(x => <li key={x.key}><i style={{ background: x.color }} className={x.key === 'left' ? 'left' : ''} />{x.name}</li>)}</ul>}
        <p className="mute small">{folk().length > 1 ? `Together ${fd(total)}, all` : 'All'} in US dollars at your rates. Tap a slice to see it.{aside.length > 0 && ` Not counting ${list(aside.map(e => `${e.title} (${fd(toU(e))})`))}, marked as ${aside.length > 1 ? 'one-offs' : 'a one-off'}.`}</p>
      </section>

      <section className="plate" aria-label="By category"><div className="h-row"><h2 className="plain">By category</h2><button className="btn small-b" onClick={() => { dd({ newCat: '' }); setSheet({ t: 'cats' }) }}>Edit categories</button></div>
      {catRows.length ? catRows.map(k => (
        <div key={k} className="bar-row pp-cat-bar">
          <p><CategoryArt name={C(k).name} size={30}/><span className="grow">{C(k).name}</span><span className="num pen">{fd(catTot[k])}</span><span className="num mute small usd">{total ? Math.round(catTot[k] / total * 100) : 0}%</span></p>
          <span className="bar"><i style={{ width: Math.round(catTot[k] / maxC * 100) + '%', background: C(k).color }} /></span>
        </div>)) : <p className="mute">Nothing logged for {periodName} yet. Tap Add expense to log the first one.</p>}</section>

      </>}
      {moneyPanel === 'budget' && <>
      <section className={'stand' + (overs.length ? ' bad' : '')} aria-label="Your budgets now">
        <div className="pp-budget-title"><div><h2 className="plain">Budget check</h2><span className="mute small">{short(today)} · USD</span></div><PocketArt size={69}/></div>
        {overs.length > 0 && <p className="stand-h"><Warn size={20} />{isYou(who(me)) ? 'You’re over budget' : `${who(me)} is over budget`}</p>}
        {anyBudget ? <>
          {now.map(x => { const k = (x.key.startsWith('trip:') ? 'trip' : x.key) as Data['period']; return (
            <button key={x.key} className={'meter' + (x.over ? ' over' : x.close ? ' close' : '')} onClick={() => { up({ period: k }); setMdate(today); setMoneyPanel('breakdown') }}>
              <span className="meter-t"><b>{x.name[0].toUpperCase() + x.name.slice(1)}</b>{x.over ? <span className="meter-n">{fd(-x.left)} over</span> : x.budget ? <span className="meter-n">{fd(x.left)} left{x.close ? ', nearly there' : ''}</span> : <span className="mute">No budget</span>}</span>
              <span className="meter-b" aria-hidden="true"><i style={{ width: `${x.budget ? Math.min(100, x.spent / x.budget * 100) : 0}%` }} /></span>
              <span className="mute small">{fd(x.spent)}{x.budget ? ` of ${fd(x.budget)}` : ' spent'}</span>
            </button>) })}
          {dayBudget && <button className="earn" onClick={() => setUi(u => ({ ...u, view: 'play' }))}><Coin size={20} /><span>{toCollect.length ? 'You have points to collect' : todayPoints ? `Today is worth ${todayPoints} points so far` : 'Over budget today, so no points'}</span></button>}
          <button className="link" onClick={openBudgets}>Edit budgets</button></>
        : <><p className="pen">Set a budget for each day, week and month</p><p className="mute small">See how much is left and get a warning before saving an expense that goes over budget.</p><button className="btn full" onClick={openBudgets}>Set budgets</button></>}
      </section>
      </>}
      {today.slice(8) <= '07' && monthHas(lastMonth) ? <button className="recap-card" onClick={() => setSheet({ t: 'recap', m: lastMonth, w: me })}><span className="grow"><span className="pen">Your {MONL[+lastMonth.slice(5) - 1]} recap is ready</span><span className="mute small">Where it went, your biggest days, and how it compares</span></span><Chev d="r" /></button>
        : <button className="recap-card" onClick={() => setSheet({ t: 'recap', m: (period === 'month' ? mon : today).slice(0, 7), w: me })}><span className="grow"><span className="pen">{MONL[+(period === 'month' ? mon : today).slice(5, 7) - 1]} recap</span><span className="mute small">Where it went, your biggest days, and how it compares</span></span><Chev d="r" /></button>}
      <details className="pp-rates">
        <summary>Names and exchange rates</summary>
        <div className="two">
          <label>{me === 'a' ? 'Your name' : 'Their nickname'}<input value={s.names.a} onChange={e => up({ names: { ...s.names, a: e.target.value } })} /></label>
          <label>{me === 'b' ? 'Your name' : 'Their nickname'}<input value={s.names.b} onChange={e => up({ names: { ...s.names, b: e.target.value } })} /></label>
          <label>RMB for 1 US dollar<input inputMode="decimal" value={s.rateStr} onChange={e => { const n = parseFloat(e.target.value); up({ rateStr: e.target.value, rate: n > 0 ? n : s.rate }) }} /></label>
          <label>HK dollars for 1 US dollar<input inputMode="decimal" value={s.hkdStr} onChange={e => { const n = parseFloat(e.target.value); up({ hkdStr: e.target.value, hkd: n > 0 ? n : s.hkd }) }} /></label>
          <label>Macau patacas for 1 US dollar<input inputMode="decimal" value={s.mopStr} onChange={e => { const n = parseFloat(e.target.value); up({ mopStr: e.target.value, mop: n > 0 ? n : s.mop }) }} /></label>
        </div>
        <p className="mute small">Everything converts to US dollars with these rates, and changing one updates the totals right away. Anything you've already settled up keeps the rate it was settled at. 7.10 RMB is only a starting guess, so put in the real rate before you go: the app works offline and can't look it up. The Hong Kong dollar is pegged to the US dollar between 7.75 and 7.85, and the pataca is pegged to the Hong Kong dollar (HK$1 = MOP 1.03), so 7.80 and 8.03 stay close.</p>
      </details>
    </section>
  )

  /* ---------- Journal ---------- */
  const kept = new Map<string, { i: Item; n: number }>() // a repeating plan gives one keepsake, with a count
  const keep_ = (k: string, i: Item) => { const o = kept.get(k); kept.set(k, { i: !o || i.date! > o.i.date! ? i : o.i, n: (o?.n || 0) + 1 }) }
  const copies = Object.keys(s.done).filter(k => k.includes('@') && !k.includes('#'))
  for (const i of s.items) if (runs(i)) copies.forEach(k => { if (k.startsWith(i.id + '@')) keep_(i.id, copyOn(i, k.split('@')[1])) }); else if (i.date && s.done[i.id]) keep_(i.src || i.id, i)
  const keeps = [...kept.values()].map(x => x.i).sort((x, y) => y.date!.localeCompare(x.date!)), timesOf = (i: Item) => kept.get(i.of || i.src || i.id)?.n || 1
  const journalView = (
    <section className="journal" aria-label="Journal">
      <button className="btn primary full" onClick={() => setSheet({ t: 'journal' })}>{hasDraft ? 'Finish writing about' : 'Write about'} {short(sel)}</button>
      {!s.journal.length && <div className="empty"><p className="pen big">Your days, in your own words</p><p>At the end of a day, add a few photos and a line or two. You can each write your own entry. Everything stays on this phone, even offline, so save a backup from More now and then.</p></div>}
      {[...new Set(s.journal.map(j => j.date))].sort().reverse().map(x => (
        <div key={x}>
          <h3 className="date-h">{long(x)}</h3>
          {s.journal.filter(j => j.date === x).map(j => (
            <article key={j.id} className="entry">
              <div className="entry-top"><p className="who" style={{ color: j.who === 'a' ? 'var(--sky-ink)' : 'var(--dusk-ink)' }}>{face(j.who, 32)}{who(j.who)}</p>
                <button className="x" aria-label={`Delete ${who(j.who)}'s entry from ${short(x)}`} onClick={() => act({ journal: s.journal.filter(z => z.id !== j.id), gone: [...s.gone, j.id] }, 'Entry deleted')}><X /></button></div>
              {j.text && <p className="entry-t">{j.text}</p>}
              {!!j.photos.length && <div className="photos">{j.photos.map(p => <Photo key={p} id={p} alt={`Photo from ${short(x)}`} />)}</div>}
            </article>))}
        </div>))}
    </section>
  )

  /* ---------- Ideas ---------- */
  const has = (i: Item, words: string[]) => { const hay = `${i.text} ${L(i.label)?.name || ''} ${i.line} ${i.note} ${i.local} ${(i.tags || []).map(x => '#' + x).join(' ')} ${(i.steps || []).map(x => x.text).join(' ')}`.toLowerCase(); return words.every(x => hay.includes(x)) }
  const words = iq.toLowerCase().split(/\s+/).filter(Boolean)
  const labelled = (k: string) => bank.filter(i => (L(i.label)?.id || '') === k)
  const filters: [string, string, number][] = [['all', 'All', bank.length], ...s.labels.map(l => [l.id, l.name, labelled(l.id).length] as [string, string, number]), ['', 'No label', labelled('').length]]
  const ilNow = filters.some(([k, , n]) => k === il && n) ? il : 'all'
  const tagged = (i: Item, k: string) => k === '!' ? i.pri === 1 : !!i.tags?.some(x => x.toLowerCase() === k.toLowerCase()), openPlan = (i: Item) => !s.done[i.id] && !(runs(i) && !nextRun(i, today))
  const tagChips: [string, string, number][] = ([['!', 'High priority'], ...allTags.map(x => [x, '#' + x])] as [string, string][]).map(([k, n]) => [k, n, s.items.filter(i => openPlan(i) && tagged(i, k)).length] as [string, string, number]).filter(x => x[2]), tfNow = tagChips.some(x => x[0] === tf) ? tf : ''
  const shown = (ilNow === 'all' ? bank : labelled(ilNow)).filter(i => has(i, words) && (!tfNow || tagged(i, tfNow)))
  const onDays = words.length || tfNow ? s.items.filter(i => i.date && has(i, words) && (!tfNow || (tagged(i, tfNow) && openPlan(i)))).map(i => runs(i) ? itemOf(i.id)! : i).sort((a, b) => a.date!.localeCompare(b.date!)) : []
  const suggested = ilNow === 'all' ? s.labels.find(l => l.name.trim() && jot.text.toLowerCase().includes(l.name.trim().toLowerCase()))?.id || null : ilNow || null
  const saveJot = (d: Jot, label: string | null, slot: string | null) => {
    const text = d.text.trim()
    if (!text) return
    const steps = lines(d.steps)
    if (steps.length > 100) { say('A checklist can have up to 100 steps.'); return }
    const item: Item = {
      id: uid(), text, label, slot, date: slot ? sel : null, line: '', time: '', note: d.note.trim(), local: '',
      ...(steps.length ? { steps } : {}), ...(d.high ? { pri: 1 } : {})
    }
    if (slot) {
      up({ items: [...s.items, item] })
      setSheet(null)
      say(`Added to ${slotName(slot).toLowerCase()}`, { open: item.id })
    } else {
      up({ items: [item, ...s.items] })
      setJot(blankJot); setIq(''); setTf('')
      if (ilNow !== 'all' && (label || '') !== ilNow) setIl('all')
      say(label ? `Saved under ${L(label)!.name}` : 'Saved to your ideas', { open: item.id })
    }
  }
  // Where an idea most likely belongs: the day you're looking at if it's in a trip, or the trip's first day with the same label.
  const likelyDay = (i: Item) => {
    if (selTrip || !curTrip || curTrip.end < today) return sel
    for (let x = curTrip.start; x <= curTrip.end; x = addD(x, 1)) if (i.label && s.dayLabels[x] === i.label) return x
    return curTrip.start
  }
  const openPlace = (i: Item, direct = false) => {
    if (toast?.open) setToast(null)
    setSheet({ t: 'place', id: i.id, date: likelyDay(i), slot: 'am', direct })
  }
  const ideaCard = (i: Item) => (
    <IdeaSlip key={i.id} item={i} label={L(i.label)} meta={meta(i)}
      when={i.date ? `${short(i.date)}, ${slotName(i.slot).toLowerCase()}` : undefined}
      open={() => setSheet({ t: 'detail', id: i.id })} plan={i.date ? undefined : () => openPlace(i, true)} />
  )
  const filtered = ilNow !== 'all' || !!tfNow
  const ideasView = (
    <section className="ideas pp-ideas" aria-label="Ideas">
      <IdeaEntry draft={jot} change={setJot} labels={s.labels} suggested={suggested} save={l => saveJot(jot, l, null)} />
      {s.items.length || iq ? <>
        <div className="jot-shelf">
          <div className="jot-heading">
            <h3>Saved ideas <span>{shown.length}</span></h3>
            {(filtered || iq) && <button className="link" onClick={() => { setIl('all'); setTf(''); setIq('') }}>Clear all</button>}
          </div>
          <IdeaSearch value={iq} set={setIq}>
            {(filters.some(([k, , n]) => k !== 'all' && n) || tagChips.length > 0) &&
              <button className="jot-toggle" aria-expanded={showFilters} aria-label={filtered ? 'Filters applied' : 'Filters'}
                data-active={filtered} onClick={() => setShowFilters(!showFilters)}><IdeaIcon k="filter" /></button>}
          </IdeaSearch>
          {showFilters && <>
            {!!bank.length && <div className="chips jot-filters" role="group" aria-label="Show ideas for">
              {filters.filter(([k, , n]) => k === 'all' || n).map(([k, name, n]) =>
                <button key={k || 'none'} aria-pressed={ilNow === k} onClick={() => setIl(k)}>{k !== 'all' && <i style={{ background: L(k)?.color || 'var(--mute)' }} />}{name} {n}</button>)}
            </div>}
            {tagChips.length > 0 && <div className="chips tags-row" role="group" aria-label="Show by tag or priority">
              {tagChips.map(([k, n, c]) => <button key={k} aria-pressed={tfNow === k} className={k === '!' ? 'hi' : ''} onClick={() => setTf(tfNow === k ? '' : k)}>{k === '!' && <Ic k="flag" />}{n} {c}</button>)}
            </div>}
          </>}
        </div>
        {!!shown.length && <div className="idea-list">{shown.map(ideaCard)}</div>}
        {!shown.length && !onDays.length && <p className="jot-empty">{words.length ? `Nothing matches “${iq.trim()}”.` : filtered ? 'No ideas match these filters.' : 'All your ideas are on the calendar. Open a plan and choose Back to ideas to bring it here.'}</p>}
        {!!onDays.length && <><h3 className="date-h">Already on a day, {onDays.length}</h3><div className="idea-list">{onDays.map(ideaCard)}</div></>}
      </> : <div className="jot-empty"><CalendarArt size={78} /><div><b>Your first idea</b><p>Try “Sunset ferry ride” or “Dim sum for two”. When you’re ready, tap Plan to pick a day.</p></div></div>}
    </section>
  )

  /* ---------- Play: the capsule machine and the souvenir shelf ---------- */
  const spinRef = useRef(spin); spinRef.current = spin
  const oldPages = s.journal.length + Object.values(drafts).filter(x => x.text.trim() || x.photos.length).length
  const pairNow = { a: kindOf('a'), b: kindOf('b'), ma: (cheer ? 'dance' : 'idle') as Mood, mb: (cheer ? 'dance' : 'idle') as Mood, wa: s.purse.a.wear, wb: s.purse.b.wear, only: together ? undefined : me }
  const playView = (
    <section className="play" aria-label="Play">
      <div className="play-m">
        {wide && <h2 className="plain">Capsule machine</h2>}
        {toCollect.length > 0 && <section className="collect" aria-label="Points to collect"><h3 className="pen"><Coin size={20} />Within budget</h3>
          {ready.map(c => <p key={c.x + c.w} className="collect-row">{ready.some(z => z.w !== me) && face(c.w, 28)}<span className="grow">{short(c.x)}<span className="mute small">{fd(c.spent)} of {fd(c.budget)}</span></span><b>+{c.n}</b></p>)}
          {ready.length > 0 && <button className="btn primary full" onClick={() => collect(ready)}>Collect {sumN(ready)} points</button>}
          {unsure.length > 0 && <div className="collect-q"><p className="small">Nothing logged {askDay === addD(today, -1) ? 'yesterday' : `on ${short(askDay!)}`}. {unsure.length > 1 ? 'Did you both' : unsure[0].w === me ? 'Did you' : `Did ${who(unsure[0].w)}`} really spend nothing?</p><div className="two"><button className="btn small-b" onClick={() => collect(unsure)}>Yes, +{unsure[0].n}{unsure.length > 1 ? ' each' : ''}</button><button className="btn small-b" onClick={() => { goDay(askDay!); setTimeout(() => openRef.current(askDay!), 60) }}>Log spending</button></div></div>}
        </section>}
        {players.length > 1 && choose(spinner, AB.map(w => [w, `${who(w)}, ${pot(w)}`] as ['a' | 'b', string]), v => setTurner(v), 'Whose points')}
        <div className="points"><Coin size={34} /><b>{points}</b><span className="grow"><span className="pen">point{points === 1 ? '' : 's'}</span><span className="mute small">{dayBudget ? '10 for a day within budget, and up to 10 more the further under you are' : 'Set a day budget to start earning'}</span></span>{!dayBudget && <button className="btn small-b" onClick={openBudgets}>Set it</button>}</div>
        {s.apart && together && <p className="mute small center-t">{poss(who(them))} points and outfits are on their own phone.</p>}
        <button className="machine-b" tabIndex={-1} aria-hidden="true" onClick={spin}><Machine prizes colors={MIX} out={won} pair={pairNow} /></button>
        {owned.size >= ALL.length ? <p className="center-t pen">You’ve found every outfit in every color!</p>
          : <button className="btn primary full" onClick={spin} disabled={!!won || points < SPIN}>{won ? 'Here it comes' : points < SPIN ? `${SPIN - points} more point${SPIN - points === 1 ? '' : 's'} for a spin` : `Spin for ${SPIN} points`}</button>}
        <button className="closet-b" onClick={() => { setDressing(spinner); setSheet({ t: 'wins' }) }}><span className="closet-f">{players.map(w => <span key={w}>{face(w, 38)}</span>)}</span><span className="grow"><span className="pen">Closet</span><span className="mute small">{foundBy(spinner)} of {Object.keys(WEARS).length} outfits found</span></span><Chev d="r" /></button>
      </div>
      <section className="shelf" aria-label="Souvenirs">
        <h2 className="plain">Souvenirs<span className="mute small">{keeps.length ? `${keeps.length} so far` : 'None yet'}</span></h2>
        <div className="boards">{(allKeeps ? keeps : keeps.slice(0, wide ? 36 : 15)).map(i => <button key={i.id} aria-label={`${keepName(keepFor(i))}, from ${i.text}`} onClick={() => setSheet({ t: 'keep', id: i.id })}><Keep k={keepFor(i)} id={i.id} size={48} />{timesOf(i) > 1 && <span className="times">×{timesOf(i)}</span>}</button>)}{!keeps.length && <p><svg viewBox="-38 -18 76 34" width="76" height="34" aria-hidden="true"><Envelope /></svg>Finish a plan and its souvenir lands here.</p>}</div>
        {keeps.length > (wide ? 36 : 15) && <button className="link" onClick={() => setAllKeeps(!allKeeps)}>{allKeeps ? 'Show fewer' : `See all ${keeps.length}`}</button>}
      </section>
      {oldPages > 0 && <button className="add-line old-journal" onClick={() => setUi(u => ({ ...u, view: 'journal' }))}>Your old journal, {oldPages} page{oldPages === 1 ? '' : 's'}</button>}
    </section>
  )

  /* ---------- drawers ---------- */
  const tk = sheet?.t === 'ticket' ? s.bookings.find(b => b.id === sheet.id) : sheet?.t === 'photo' ? s.bookings.find(b => b.id === sheet.of) : undefined
  const det = sheet?.t === 'detail' ? itemOf(sheet.id) : undefined
  const chooseStack = <T extends string>(cur: T, opts: [T, string][], set: (v: T) => void, label: string) => (
    <div className="stack-opts" role="group" aria-label={label}>{opts.map(([v, l]) => <button key={v} className="opt" aria-pressed={cur === v} onClick={() => set(v)}><span className={'radio' + (cur === v ? ' on' : '')} aria-hidden="true" /><span className="grow">{l}</span></button>)}</div>)
  const oneOffSwitch = (on: boolean, set: (v: boolean) => void) => <button className="switch" role="switch" aria-checked={on} onClick={() => set(!on)}><span className="grow"><span className="pen">One-off expense</span><span className="mute small">Skip daily and weekly totals. Keep in month and trip totals.</span></span><i aria-hidden="true" /></button>
  const swatch = (c: string, label: string, onClick: () => void) => <button className="sq light" aria-label={label} onClick={onClick}><span className="dot big-dot" style={{ background: c, borderColor: c }} /></button>

  const recapBody = (m: string, w: 'a' | 'b') => {
    const mine = s.expenses.filter(e => !e.settle && share(e)[w] > .004), of = (x: string) => mine.filter(e => e.date.slice(0, 7) === x), sum = (l: Exp[]) => l.reduce((n, e) => n + share(e)[w], 0)
    const got = of(m), tot = sum(got), prevM = addD(m + '-01', -1).slice(0, 7), prev = sum(of(prevM)), prevName = MONL[+prevM.slice(5) - 1]
    const last = +lastOf(m + '-01').slice(8), live = m === today.slice(0, 7), counted = live ? +today.slice(8) : last
    const days = Array.from({ length: last }, (_, i) => sum(got.filter(e => !e.oneOff && +e.date.slice(8) === i + 1))), top = Math.max(...days), best = days.indexOf(top)
    const ones = got.filter(e => e.oneOff), oneTot = sum(ones)
    const big = [...got].sort((x, y) => share(y)[w] - share(x)[w])[0], bM = s.budgets.month?.[w] || 0, bD = s.budgets.day?.[w] || 0, overDays = bD ? days.filter(x => x > bD + .005).length : 0
    const catsNow = Object.entries(got.reduce((o, e) => { const k = C(e.cat).id; o[k] = (o[k] || 0) + share(e)[w]; return o }, {} as Record<string, number>)).sort((x, y) => y[1] - x[1])
    const go = (n: number) => { setBar(null); setSheet({ t: 'recap', m: iso(new Date(+m.slice(0, 4), +m.slice(5) - 1 + n, 1)).slice(0, 7), w }) }
    const yours = isYou(who(w)), peak = Math.max(top, bD) || 1, day = (i: number) => `${m}-${String(i + 1).padStart(2, '0')}`, diff = tot - prev
    return <>
      <div className="h-row recap-nav">{w !== me || s.expenses.some(e => !e.settle && e.date.slice(0, 7) === m && share(e)[them] > .004) ? choose(w, [['a', nA], ['b', nB]], v => { setBar(null); setSheet({ t: 'recap', m, w: v }) }, 'Whose recap') : <span className="grow" />}<span className="step"><button className="sq" aria-label="Previous month" onClick={() => go(-1)}><Chev d="l" /></button><button className="sq" aria-label="Next month" disabled={m >= today.slice(0, 7)} onClick={() => go(1)}><Chev d="r" /></button></span></div>
      {!got.length ? <p className="mute">{yours ? 'You didn’t log any spending' : `No spending logged for ${who(w)}`} in {MONL[+m.slice(5) - 1]}.</p> : <>
        <div><p className="mute small">{yours ? 'You spent' : `${who(w)} spent`}{live ? ' so far' : ''}</p><p className="huge">{fd(tot)}</p>
          {prev > 0 && !live && <p className="small">{Math.abs(diff) < 1 ? `About the same as ${prevName}` : `${fd(Math.abs(diff))} ${diff > 0 ? 'more' : 'less'} than ${prevName}`}</p>}
          {prev > 0 && live && <p className="mute small">{prevName} came to {fd(prev)}</p>}</div>
        {!!bM && (tot > bM + .005 ? <p className="alert"><Warn /><span>{fd(tot - bM)} over {yours ? 'your' : 'the'} {fd(bM)} month</span></p> : <p className="ok-line">{fd(bM - tot)} {live ? 'left' : 'under'} {live ? 'of' : ''} {yours ? 'your' : 'the'} {fd(bM)} month</p>)}
        <figure className="bars" aria-label={`Spending for each day of ${MONL[+m.slice(5) - 1]}`}>
          <figcaption className="small">{bar !== null ? <><b>{short(day(bar))}</b>: {days[bar] ? fd(days[bar]) : 'nothing'}{bD && days[bar] > bD + .005 ? `, ${fd(days[bar] - bD)} over` : ''}</> : 'Each day. Tap a bar to see it.'}</figcaption>
          <div className="bars-in">
            {!!bD && <span className="bars-line" style={{ bottom: `${bD / peak * 100}%` }}><i>{fd(bD)}</i></span>}
            {days.map((x, i) => <button key={i} className={(bD && x > bD + .005 ? 'over' : '') + (bar === i ? ' on' : '')} aria-label={`${short(day(i))}: ${x ? fd(x) : 'nothing'}${bD && x > bD + .005 ? ', over budget' : ''}`} onClick={() => setBar(bar === i ? null : i)}><i style={{ height: x ? `max(3px, ${x / peak * 100}%)` : 0 }} /></button>)}
          </div>
          <div className="bars-x" aria-hidden="true">{days.map((_, i) => <span key={i}>{i % 7 === 0 ? i + 1 : ''}</span>)}</div>
          {!!bD && <ul className="legend"><li><i style={{ background: 'var(--pri)' }} />Within {yours ? 'your' : 'the'} day budget</li><li><i style={{ background: 'var(--bad-fill)' }} />Over it</li></ul>}
          {!!ones.length && <p className="mute small">The bars leave out {list(ones.map(e => `${e.title} (${fd(share(e)[w])})`))}, marked as {ones.length > 1 ? 'one-offs' : 'a one-off'}.</p>}
        </figure>
        <dl className="facts">
          <div><dt>A day, on average</dt><dd>{fd((tot - oneTot) / counted)}{!!ones.length && <span className="mute small">without one-offs</span>}</dd></div>
          <div><dt>Biggest day</dt><dd>{fd(top)}<span className="mute small">{short(day(best))}</span></dd></div>
          <div><dt>Biggest expense</dt><dd>{fd(share(big)[w])}<span className="mute small">{big.title}</span></dd></div>
          {bD ? <div className={overDays ? 'bad' : ''}><dt>Days over budget</dt><dd>{overDays}<span className="mute small">of {counted} days</span></dd></div> : <div><dt>Things logged</dt><dd>{got.length}</dd></div>}
        </dl>
        <h3 className="date-h">Where it went</h3>
        {catsNow.map(([k, v]) => { const before = sum(of(prevM).filter(e => C(e.cat).id === k)); return (
          <div key={k || 'other'} className="bar-row"><p><span className="dot" style={{ background: C(k).color, borderColor: C(k).color }} /><span className="grow">{C(k).name}{!live && before > 0 && Math.abs(v - before) >= 1 && <span className="mute small">{fd(Math.abs(v - before))} {v > before ? 'more' : 'less'} than {prevName}</span>}</span><span className="num pen">{fd(v)}</span><span className="num mute small usd">{Math.round(v / tot * 100)}%</span></p>
            <span className="bar"><i style={{ width: `${v / catsNow[0][1] * 100}%`, background: C(k).color }} /></span></div>) })}
      </>}
    </>
  }
  /* ---------- the extras on a plan, in its edit panel ---------- */
  const opt = (k: string, name: string, value: string, body: ReactNode) => <details className="opt-d" key={k}><summary><Ic k={k} size={18} /><span className="pen">{name}</span><span className="mute small opt-v">{value}</span><Chev d="r" /></summary><div className="opt-b">{body}</div></details>
  const editMore = (e: Item) => {
    const set = (p: Partial<Item>) => setEd({ ...e, ...p }), steps = e.steps || [], alerts = e.alerts || [], tags = e.tags || [], r = e.rep, rep = (p: Partial<Repeat>) => set({ rep: { ...(r || { every: 1, unit: 'week', from: 'date' }), ...p } as Repeat })
    const addStep = (v: string) => { const add = lines(v); if (add.length) { set({ steps: [...steps, ...add] }); setStepText('') } }
    const addAlert = (a: Alert) => { if (!alerts.some(x => x.days === a.days && x.at === a.at)) set({ alerts: [...alerts, a].sort((x, y) => y.days - x.days || x.at.localeCompare(y.at)) }); if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => {}) }
    const addTag = (v: string) => { const x = tidyTag(v); if (x && !tags.some(y => y.toLowerCase() === x.toLowerCase())) set({ tags: [...tags, x] }); setTagText('') }
    const next3 = () => { const out: string[] = []; let x: string | null = nextRun(e, e.date! > today ? e.date! : today); while (x && out.length < 3) { out.push(short(x)); x = nextRun(e, addD(x, 1)) } return out }
    const quick: [string, Alert][] = [['That morning', { days: 0, at: '09:00' }], ['The evening before', { days: 1, at: '20:00' }], ['A week before', { days: 7, at: '09:00' }]]
    return <div className="opts">
      {opt('steps', 'Checklist', steps.length ? `${steps.length} step${steps.length === 1 ? '' : 's'}` : 'None', <>
        {steps.map((x, n) => <div key={x.id} className="inline step-edit"><label className="vh" htmlFor={'st' + x.id}>Step {n + 1}</label><input id={'st' + x.id} value={x.text} onChange={v => set({ steps: steps.map(y => y.id === x.id ? { ...y, text: v.target.value } : y) })} />
          <button className="sq light" disabled={!n} aria-label={`Move ${x.text} up`} onClick={() => { const a = [...steps];[a[n - 1], a[n]] = [a[n], a[n - 1]]; set({ steps: a }) }}><Chev d="u" /></button><button className="sq light" aria-label={`Remove ${x.text}`} onClick={() => set({ steps: steps.filter(y => y.id !== x.id) })}><X /></button></div>)}
        <div className="inline"><label className="vh" htmlFor="newstep">New step</label><input id="newstep" value={stepText} placeholder="Passport" enterKeyHint="next" autoComplete="off" onChange={v => setStepText(v.target.value)} onKeyDown={k => { if (k.key === 'Enter') { k.preventDefault(); addStep(stepText) } }} onPaste={v => { const x = v.clipboardData.getData('text'); if (/\n/.test(x.trim())) { v.preventDefault(); addStep(x) } }} /><button className="btn" onClick={() => addStep(stepText)}>Add</button></div>
        <p className="mute small">You can paste a whole list from your notes. Ticking the last step finishes the plan.</p></>)}
      {!e.date ? <p className="mute small opt-hint">Put it on a day to repeat it or set reminders.</p> : <>
        {!e.of && opt('repeat', 'Repeat', r ? ruleText(e) : 'Never', <>
          {choose(r ? r.from : 'no', [['no', 'Never'], ['date', 'On set days'], ['done', 'After it’s done']], v => v === 'no' ? set({ rep: undefined }) : rep(v === 'done' && !r ? { from: v, unit: 'day', every: 3 } : { from: v as 'date' | 'done' }), 'Repeat')}
          {r && <><div className="every"><span>{r.from === 'done' ? 'Again' : 'Every'}</span><button className="sq light" aria-label="Fewer" disabled={r.every < 2} onClick={() => rep({ every: r.every - 1 })}>−</button><b aria-live="polite">{r.every}</b><button className="sq light" aria-label="More often apart" disabled={r.every > 98} onClick={() => rep({ every: r.every + 1 })}>+</button>
            {choose(r.unit, [['day', r.every === 1 ? 'day' : 'days'], ['week', r.every === 1 ? 'week' : 'weeks'], ['month', r.every === 1 ? 'month' : 'months']], v => rep({ unit: v }), 'Unit')}</div>
            {r.unit === 'week' && r.from === 'date' && <div className="wdays" role="group" aria-label="On which days">{['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((n, d_) => { const ds = r.days?.length ? r.days : [pd(e.date!).getDay()], on_ = ds.includes(d_); return <button key={n} aria-pressed={on_} aria-label={n} onClick={() => { const a = on_ ? ds.filter(x => x !== d_) : [...ds, d_]; if (a.length) rep({ days: a }) }}>{n[0]}</button> })}</div>}
            <label className="field">Ends (optional)<input type="date" value={r.until || ''} min={e.date!} onChange={v => rep({ until: isDate(v.target.value) ? v.target.value : undefined })} /></label>
            <p className="small"><b>{ruleText(e)}</b>{r.from === 'date' ? <>. {next3().length ? `Next: ${next3().join(', ')}` : 'It never comes up with that end date'}.</> : `. If you miss it, it waits on today. The next date counts from the day you tick it.`}</p></>}</>)}
        {opt('bell', 'Reminders', alerts.length ? alerts.length === 1 ? alertText(alerts[0]) : `${alerts.length} set` : 'None', <>
          {alerts.map(a => <div key={a.days + a.at} className="al-row"><span className="pen grow">{alertText(a)}</span><button className="sq light" aria-label={`Remove ${alertText(a)}`} onClick={() => set({ alerts: alerts.filter(x => x !== a) })}><X /></button></div>)}
          <div className="chips plain-chips">{quick.filter(([, a]) => !alerts.some(x => x.days === a.days && x.at === a.at)).map(([n, a]) => <button key={n} onClick={() => addAlert(a)}>{n}, {clock(a.at)}</button>)}</div>
          <div className="al-new"><label className="field">Which day<select value={al.days} onChange={v => setAl({ ...al, days: +v.target.value })}>{[0, 1, 2, 3, 4, 5, 6, 7, 14, 21, 30].map(n => <option key={n} value={n}>{n === 0 ? 'That day' : n === 1 ? 'Day before' : n === 7 ? 'Week before' : n === 14 || n === 21 ? `${n / 7} weeks before` : `${n} days before`}</option>)}</select></label>
            <label className="field">Time<input type="time" value={al.at} onChange={v => setAl({ ...al, at: v.target.value || '09:00' })} /></label><button className="btn" onClick={() => addAlert(al)}>Add</button></div></>)}</>}
      {opt('flag', 'Priority', e.pri ? PRI[e.pri] : 'None', <>{choose(String(e.pri || 0), [['0', 'None'], ['3', 'Low'], ['2', 'Medium'], ['1', 'High']], v => set({ pri: (+v || undefined) as Item['pri'] }), 'Priority')}<p className="mute small">“Up next” shows the highest one first.</p></>)}
      {opt('tag', 'Tags', tags.length ? tags.map(x => '#' + x).join(' ') : 'None', <>
        {(tags.length > 0 || allTags.length > 0) && <div className="chips plain-chips">{[...tags, ...allTags.filter(x => !tags.some(y => y.toLowerCase() === x.toLowerCase()))].map(x => { const on_ = tags.includes(x); return <button key={x} aria-pressed={on_} onClick={() => on_ ? set({ tags: tags.filter(y => y !== x) }) : addTag(x)}>#{x}</button> })}</div>}
        <div className="inline"><label className="vh" htmlFor="newtag">New tag</label><input id="newtag" value={tagText} placeholder="exam" enterKeyHint="done" autoComplete="off" onChange={v => setTagText(v.target.value)} onKeyDown={k => { if (k.key === 'Enter') { k.preventDefault(); addTag(tagText) } }} /><button className="btn" onClick={() => addTag(tagText)}>Add</button></div></>)}
    </div>
  }

  // What this phone calls the other person. It stays on this phone. A bare "you" isn't saved, because "You" is whoever holds the phone.
  const saveNick = (v: string) => { setNick(v); if (v.trim().toLowerCase() !== 'you') up({ names: { ...s.names, [them]: v } }) }
  const nickField = <label className="field nick">Nickname<input value={nick ?? s.names[them]} placeholder="Partner" maxLength={24} autoComplete="off" enterKeyHint="done" onChange={e => saveNick(e.target.value)} onBlur={() => setNick(null)} onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur() }} /><span className="mute small">Only you see this. On their own phone they’re “You”.</span></label>
  const drawerBody = () => {
    if (!sheet) return null
    if (sheet.t === 'add') {
      const terms = findSaved.toLowerCase().split(/\s+/).filter(Boolean)
      const results = bank.filter(i => has(i, terms))
      const match = lid ? results.filter(b => b.label === lid) : []
      const rest = lid ? results.filter(b => b.label !== lid) : results
      const ideaRow = (b: Item) => <IdeaSlip key={b.id} item={b} label={b.label === lid ? null : L(b.label)} meta={meta(b)}
        slot={slotName(sheet.slot)} open={() => putOn(b, sel, sheet.slot)} />
      return <>
        <SlotPicker slots={SLOTS} items={onDay} value={sheet.slot} change={slot => setSheet({ ...sheet, slot })} />
        <IdeaEntry plan draft={plan} change={setPlan} labels={s.labels} suggested={lid} save={l => saveJot(plan, l, sheet.slot)} />
        {!bank.length ? <div className="jot-empty"><NotebookArt size={62} />Ideas you save for later will show up here.</div> : <>
          <div className="jot-heading"><h3>From your ideas <span>{results.length}</span></h3>
            <span className="jot-destination"><IdeaIcon k="plus" size={15} />{slotName(sheet.slot)}</span>
          </div>
          <IdeaSearch day value={findSaved} set={setFindSaved} />
          {!results.length && <p className="mute small">No saved ideas match “{findSaved.trim()}”.</p>}
          {!!match.length && <><h4 className="jot-group">{L(lid)?.name}</h4>{match.map(ideaRow)}</>}
          {!!rest.length && <>{!!match.length && <h4 className="jot-group">Everything else</h4>}{rest.map(ideaRow)}</>}
        </>}
      </>
    }
    if (sheet.t === 'label') {
      if (sheet.edit) return <>
        <p className="small">Rename labels, change their colour, or delete ones you don't need. Days and plans using a deleted label just lose it.</p>
        {s.labels.map(l => (
          <div key={l.id} className="inline">
            {swatch(l.color, `Change the colour of ${l.name}`, () => up({ labels: s.labels.map(x => x.id === l.id ? { ...x, color: PAL[(PAL.indexOf(x.color) + 1) % PAL.length] } : x) }))}
            <label className="vh" htmlFor={'l' + l.id}>Label name</label><input id={'l' + l.id} value={l.name} onChange={e => up({ labels: s.labels.map(x => x.id === l.id ? { ...x, name: e.target.value, tag: tagOf(e.target.value.trim() || x.name) } : x) })} />
            <button className="sq light" aria-label={`Delete ${l.name}`} onClick={() => { const dl = { ...s.dayLabels }; for (const k in dl) if (dl[k] === l.id) delete dl[k]; act({ labels: s.labels.filter(x => x.id !== l.id), dayLabels: dl, items: s.items.map(i => i.label === l.id ? { ...i, label: null } : i) }, `Deleted ${l.name}`) }}><X /></button>
          </div>))}
        <button className="btn full" onClick={() => setSheet({ t: 'label' })}>Done</button>
      </>
      return <>
        <p className="small">A label colours the day and puts matching ideas first. Make your own, like School or Work.</p>
        {[...s.labels, { id: '', name: 'No label', color: 'transparent', tag: '' }].map(l => (
          <button key={l.id || 'none'} className="opt" aria-pressed={(lid || '') === l.id} onClick={() => { const m = { ...s.dayLabels }; if (l.id) m[sel] = l.id; else delete m[sel]; up({ dayLabels: m }); setSheet(null) }}>
            <span className="dot" style={{ background: l.color, borderColor: l.id ? l.color : 'var(--mute)' }} /><span className="grow">{l.name}</span>{(lid || '') === l.id && <span className="mute small">On this day</span>}
          </button>))}
        <div className="inline">
          {swatch(PAL[d.newLabelColor % PAL.length], 'Change the new label’s colour', () => dd({ newLabelColor: d.newLabelColor + 1 }))}
          <label className="vh" htmlFor="nl">New label</label><input id="nl" value={d.newLabel} placeholder="New label, like School" onChange={e => dd({ newLabel: e.target.value })} />
          <button className="btn primary" onClick={() => { const n = d.newLabel.trim(); if (!n) return; const id = uid(); up({ labels: [...s.labels, { id, name: n.slice(0, 40), color: PAL[d.newLabelColor % PAL.length], tag: tagOf(n) }], dayLabels: { ...s.dayLabels, [sel]: id } }); setSheet(null); say(`Made ${n} and put it on this day`) }}>Add</button>
        </div>
        <button className="link" onClick={() => setSheet({ t: 'label', edit: true })}>Edit labels</button>
      </>
    }
    if (sheet.t === 'expense') return <>
      <PriceTicket cur={d.cur} label={'Amount in ' + CUR_NAME[d.cur]} amount={d.amount}
        hint={d.cur === 'USD' ? 'US dollars' : amt > 0 ? `About ${fd(amtU)} USD` : `US$1 = ${inCur(d.cur, per(d.cur))}`}
        change={amount => dd({ amount })}>
        {choose(d.cur, [['CNY', 'RMB'], ['HKD', 'HK$'], ['MOP', 'MOP'], ['USD', 'US$']], v => dd({ cur: v }), 'Currency you paid in')}
      </PriceTicket>
      <div className="pp-exp-fields">
        <label className="field pp-what">What for<input value={d.title} placeholder="Dinner, taxi, tickets" onChange={e => dd({ title: e.target.value })} /></label>
        <label className="field pp-date">Date<input type="date" value={d.eDate} onChange={e => dd({ eDate: e.target.value })} /></label>
      </div>
      <CategoryChoices value={d.cat} cats={s.cats} select={cat => dd({ cat })} edit={() => { dd({ newCat: '' }); setSheet({ t: 'cats', back: true }) }}/>
      {mineOnly ? (duo || !square) && <button className="link" onClick={() => dd({ shared: true })}>Split this with {who(them)}</button> :
        <div className="pp-split">
          <p>Who paid</p>
          <div className="pp-people" role="group" aria-label="Who paid">
            {AB.map(w => <button key={w} aria-pressed={d.paid === w} onClick={() => dd({ paid:w })}>{face(w, 29)}<span>{who(w)}</span></button>)}
          </div>
          <p>Who it was for</p>
          {choose<Exp['split']>(d.split, [['equal','Both · 50/50'], ['payer', 'Just ' + obj(who(d.paid))], ['other', 'Just ' + obj(who(d.paid === 'a' ? 'b' : 'a'))]], split => dd({ split }), 'Who it was for')}
          {!!amt && <div className="pp-split-note" aria-live="polite">{d.split === 'equal' ? `About ${fd(amtU / 2)} USD each` : `${who(d.split === 'payer' ? d.paid : d.paid === 'a' ? 'b' : 'a')} · ${fd(amtU)} USD`}</div>}
        </div>}
      {oneOffSwitch(d.oneOff, v => dd({ oneOff: v }))}
      <div className="pp-save">
      <div className="pp-before-save" aria-live="polite">
      {amt > 0 && (() => { const e = draftExp(), all = [...s.expenses, e]; return (['a', 'b'] as const).map(w => { if (share(e)[w] < .005) return null
        const st = standing(all, w, e.date).filter(x => x.budget), o = st.filter(x => x.over), least = [...st].sort((x, y) => x.left - y.left)[0]
        return o.length ? <p key={w} className="alert"><Warn /><span>{isYou(who(w)) ? 'This puts you' : `This puts ${who(w)}`} over budget for {list(o.map(x => `${x.name} (${fd(-x.left)} over)`))}.</span></p>
          : w === me && least ? <p key={w} className="mute small">Leaves {obj(who(w))} {fd(least.left)} {least.name.startsWith('th') || least.name === 'today' ? least.name : `for ${least.name}`}.</p> : null }) })()}
      </div>
      <button className="btn primary full" onClick={saveExpense}><WalletIcon k="save"/>Save expense</button>
      </div>
    </>
    if (sheet.t === 'exp') { const e = s.expenses.find(x => x.id === sheet.id); if (!e) return null
      return <>
        <div className="pp-ticket pp-proof">
          <div className="pp-proof-head"><CategoryArt name={C(e.cat).name} size={44}/><div className="grow"><b>{C(e.cat).name}</b><span>{long(e.date)} {e.date.slice(0,4)}</span></div></div>
          <div className="pp-perforation" />
          <div className="pp-price"><div><p className="pp-sum num">{inCur(e.cur,e.amount)}</p><p>{e.cur === 'USD' ? 'US dollars' : fd(toU(e)) + ' USD'}</p></div><ReceiptArt size={72}/></div>
          {!own(e) && <b>{splitText(e)}</b>}
        </div>
        <button className="btn full pp-again" onClick={() => {
          openExpense()
          dd({ amount: String(e.amount), cur: e.cur, cat: C(e.cat).id, title: e.title, oneOff: !!e.oneOff })
        }}><WalletIcon k="repeat"/>Use again</button>
        {oneOffSwitch(!!e.oneOff, v => up({ expenses: s.expenses.map(x => { if (x.id !== e.id) return x; const { oneOff: _o, ...rest } = x; return v ? { ...rest, oneOff: true as const } : rest }) }))}
        <div className="two"><button className="btn" onClick={() => { removeExpense(e); setSheet(null) }}>Delete</button><button className="btn primary" onClick={() => setSheet(null)}>Done</button></div>
      </> }
    if (sheet.t === 'buds') return <>
      <div className="bud-stage sky-day"><Nook date={sel} sky={sky} />{(duo ? AB : [me]).map(w => <button key={w} aria-label={`${who(w)}: ${BUDDIES[kindOf(w)].name}`} onClick={hop}><Buddy kind={kindOf(w)} who={w} size={104} wear={s.purse[w].wear} mood={cheer ? 'dance' : 'idle'} /></button>)}</div>
      {(duo ? [me, them] : [me]).map(w => <div key={w} className="bud-pick" role="group" aria-label={`Buddy for ${who(w)}`}><p className="pen">{who(w)}{w !== me && <span className="mute small"> joins on trip days</span>}</p>
        {w !== me && nickField}
        <div>{(Object.keys(BUDDIES) as BuddyKind[]).map(k => <button key={k} aria-pressed={kindOf(w) === k} onClick={() => { up({ buds: { ...s.buds, [w]: k } }); hop() }}><Buddy kind={k} who={w} size={44} head /><span>{BUDDIES[k].name}</span></button>)}</div></div>)}
      <div className="two"><button className="btn" onClick={() => setSheet({ t: 'wins' })}>Dress them up</button><button className="btn primary" onClick={() => setSheet(null)}>Done</button></div>
    </>
    if (sheet.t === 'prize') { const w = sheet.w, mine = s.purse[w], p = mine.prizes.find(x => x.id === sheet.id), o = p && wearOf(p.what); if (!p || !o) return null
      const on_ = mine.wear.includes(p.what)
      return <>
        <div className={'cap-open prize-open' + (o.rare === 3 ? ' gold' : '')} style={{ ['--c' as any]: RARE_COL[o.rare] }}><OpenCapsule c={RARE_COL[o.rare]} /><span><WearArt k={p.what} size={96} /></span>{CONF.map(([x, c, d_], n) => <em key={n} style={{ left: x + '%', background: c, animationDelay: d_ + 's' }} />)}</div>
        <p className="center-t cap-t">{o.name}</p>
        <p className="center-t mute small">{RARE[o.rare]}{mine.prizes.some(x => x !== p && x.what.split('-')[0] === p.what.split('-')[0]) ? ', in a new color' : ''}{players.length > 1 ? `, for ${obj(who(w))}` : ''}</p>
        <button className={'btn full try' + (on_ ? '' : ' primary')} aria-pressed={on_} onClick={() => putOnBuddy(w, o.slot, on_ ? null : p.what)}><Buddy kind={kindOf(w)} who={w} size={78} wear={[...mine.wear.filter(k => wearOf(k)!.slot !== o.slot), p.what]} mood={on_ ? 'dance' : 'idle'} />{on_ ? 'Take it off' : 'Put it on'}</button>
        <div className="two"><button className="btn" onClick={() => setSheet(null)}>Done</button><button className="btn" disabled={points < SPIN || owned.size >= ALL.length} onClick={() => { setSheet(null); setTimeout(() => spinRef.current(), 450) }}>Spin again</button></div>
      </> }
    if (sheet.t === 'wins') { const z = dressing && players.includes(dressing) ? dressing : me, wearing = s.purse[z].wear, on_ = wearing.find(k => wearOf(k)!.slot === rack), owned = new Set(s.purse[z].prizes.map(x => x.what)), here = Object.entries(WEARS).filter(([, o]) => o.slot === rack)
      return <>
        <div className="bud-stage closet sky-day"><Nook date={sel} sky={sky} /><button aria-label={`${who(z)}: ${BUDDIES[kindOf(z)].name}`} onClick={hop}><Buddy kind={kindOf(z)} who={z} size={116} wear={wearing} mood={cheer ? 'dance' : 'idle'} /></button></div>
        {players.length > 1 && choose(z, [['a', nA], ['b', nB]], v => setDressing(v), 'Whose buddy')}
        {choose(rack, SLOTS_W, v => setRack(v), 'Kind of outfit')}
        <p className="mute small">{owned.size ? 'Tap one to put it on. Tap again for its next color, then to take it off.' : 'Spin the machine to fill this up.'}</p>
        <div className="wins">{here.map(([k, o]) => { const mine = o.cols.map((_, n) => `${k}-${n}`).filter(x => owned.has(x)), cur = mine.indexOf(on_ || ''), show = cur >= 0 ? mine[cur] : mine[0] || k + '-0'
          return <button key={k} className={'win r' + o.rare + (mine.length ? '' : ' no')} disabled={!mine.length} aria-pressed={cur >= 0} aria-label={mine.length ? `${o.name}, ${mine.length} of ${o.cols.length} color${o.cols.length === 1 ? '' : 's'}` : `Not found yet, ${RARE[o.rare].toLowerCase()}`} onClick={() => putOnBuddy(z, rack, mine[cur + 1] || null)}>
            <WearArt k={show} size={50} /><span className="pen">{mine.length ? o.name : '?'}</span><span className="dots">{o.cols.length > 1 ? o.cols.map((c, n) => <i key={n} style={owned.has(`${k}-${n}`) ? { background: c } : undefined} className={(owned.has(`${k}-${n}`) ? 'got' : '') + (show === `${k}-${n}` && cur >= 0 ? ' now' : '')} />) : null}</span></button> })}</div>
        <p className="mute small">Purple border is rare, gold is super rare. {owned.size} of {ALL.length} found, counting every color.</p>
        <button className="btn full" onClick={() => setSheet(null)}>Done</button>
      </> }
    if (sheet.t === 'whose') { const here_ = !!sheet.here, f = here_ ? s : gift?.data; if (!f) return null
      const m = sideOf(f), o = m === 'a' ? 'b' : 'a', nameOf = (w: 'a' | 'b') => f.names[w].trim() || 'Partner', maker = isYou(nameOf(m)), out = onlyMine(f, m).length, pick_ = here_ ? side || 'same' : side
      const card = (k: 'same' | 'other', w: 'a' | 'b', title: string, sub_: string) => <button key={k} className="whose" aria-pressed={pick_ === k} onClick={() => setSide(k)}><Buddy kind={f.buds[w] as BuddyKind} who={w} size={74} wear={f.purse[w].wear} mood={pick_ === k ? 'dance' : 'idle'} /><span className="pen">{title}</span><span className="mute small">{sub_}</span></button>
      return <>
        <p className="small">{here_ ? 'The person this app belongs to is “You”, with their own days, points and outfits.' : 'This backup is from another phone or computer. The app needs to know who’s holding this one, so “You” means the right person.'}</p>
        <div className="two whose-two">{card('same', m, here_ ? maker ? 'Mine, as it is now' : nameOf(m) : maker ? 'Same person' : nameOf(m), here_ ? 'It’s set up for this buddy' : 'My other phone or computer')}{card('other', o, nameOf(o), here_ ? 'Switch it to them' : `This is ${poss(nameOf(o))} phone`)}</div>
        {pick_ === 'other' && <><label className="field">{maker ? 'What should this app call the other person?' : 'The other person'}<input value={callMe ?? (maker ? '' : nameOf(m))} placeholder="Their name" maxLength={30} onChange={e => setCallMe(e.target.value)} /></label>
          {here_ && out > 0 && <><span className="small">{out} thing{out === 1 ? '' : 's'} here {out === 1 ? 'isn’t' : 'aren’t'} part of a trip you share. Who added {out === 1 ? 'it' : 'them'}?</span>{chooseStack(strays, [['theirs', 'The other person. Take them off this phone'], ['mine', `${nameOf(o)}. Keep them here`]], v => setStrays(v), 'Who added them')}</>}
          <p className="mute small">{here_ ? `${nameOf(o)} becomes “You”, with their own buddy, points and outfits. You can undo this.` : `${nameOf(o)} becomes “You”, with the trips you share and their own buddy, points and outfits. The other person’s own days are left out, and anything ${nameOf(o)} added here stays.`}</p></>}
        {pick_ === 'same' && !here_ && <p className="mute small">Everything comes over as it was{s.items.length + s.expenses.length > 0 ? ', replacing what’s on this one. You can undo this. To add its spending to yours instead, use “Add a file from another phone”' : ''}.</p>}
        {(pick_ === 'other' || (pick_ === 'same' && !here_)) && <button className="btn primary full" onClick={() => saveSide(here_)}>{pick_ === 'same' ? 'Put everything here' : `Make this ${poss(nameOf(o))} app`}</button>}
        {here_ && pick_ === 'same' && <button className="btn full" onClick={() => setSheet(null)}>It’s right, leave it</button>}
      </> }
    if (sheet.t === 'gift') { const p = partnerCopy(s, me, ''), left = s.items.length - p.items.length, n = (k: number, w: string) => `${k} ${w}${k === 1 ? '' : 's'}`
      return <>
        <div className="gift-top"><Buddy kind={kindOf(them)} who={them} size={92} wear={s.purse[them].wear} mood="dance" /><p>A file that starts {who(them)} off with their own app, without starting from zero.</p></div>
        <ul className="gift-list"><li><b>{list(p.trips.map(t => t.name)) || 'No trips yet'}</b>, with {n(p.items.filter(i => i.date).length, 'plan')}, {n(p.items.filter(i => !i.date).length, 'idea')} and {n(p.bookings.length, 'booking')}</li><li><b>{n(pot(them), 'point')}</b> and <b>{n(s.purse[them].prizes.length, 'outfit')}</b> of their own</li><li>Trip and shared spending, {n(p.expenses.length, 'expense')}</li></ul>
        <p className="mute small">{left ? `${n(left, 'plan')} of your own ${left === 1 ? 'stays' : 'stay'} out of it, and so does` : 'It leaves out'} your spending on days that are just yours.</p>
        <label className="field">What should their app call you?<input value={callMe ?? (isYou(who(me)) ? '' : who(me))} placeholder="Your name" maxLength={30} onChange={e => setCallMe(e.target.value)} /></label>
        <button className="btn primary full" onClick={saveGift}>Save the file</button>
        <p className="small">Then send it to them. On their phone: open the app, tap ⋯, <b>Restore backup</b>, and pick the file.</p>
      </> }
    if (sheet.t === 'take' && gift) { const g = gift.data, { own: own_, wrong, kept: n_ } = takeIn(s, g, gift.left)
      return <>
        <div className="gift-top"><Buddy kind={g.buds.a as BuddyKind} who="a" size={92} wear={g.purse.a.wear} mood="dance" /><p>{g.names.b} made this for you. It has {list(g.trips.map(t => t.name)) || 'your shared plans'}, your buddy, {pointsIn(g.purse.a)} points and {g.purse.a.prizes.length} outfit{g.purse.a.prizes.length === 1 ? '' : 's'}.</p></div>
        <p className={wrong ? 'note-box' : 'mute small'}>{wrong ? `Right now this phone is set up as ${poss(g.names.b)}. This puts it right: what’s ${g.names.b === 'Partner' ? 'theirs' : poss(g.names.b)} comes off, and ${n_ ? `the ${n_} thing${n_ === 1 ? '' : 's'} you added yourself stay${n_ === 1 ? 's' : ''}` : 'you become “You”'}.` : own_ ? 'Everything you already have here stays. If a trip plan is in both, theirs is used.' : `From here on it’s your own app. ${g.names.b} shows up on trip days.`}</p>
        <button className="btn primary full" onClick={applyGift}>{own_ && !wrong ? 'Add it to my app' : 'Set up my app'}</button>
      </> }
    if (sheet.t === 'keep') { const i = itemOf(sheet.id); if (!i || !i.date) return null
      return <><div className="keep-big"><Keep k={keepFor(i)} id={i.id} size={150} /></div><p className="center-t">From <b>{i.text}</b>, {long(i.date)}</p>
        <button className="btn primary full" onClick={() => { setSheet(null); goDay(i.date!) }}>Go to that day</button></> }
    if (sheet.t === 'cats') return <>
      <p className="small">Name them however you like. New categories take the next chart colour; tap a colour to change it. The first eight colours are picked to stay distinct for colour-blind eyes too.</p>
      {s.cats.map(c => (
        <div key={c.id} className="inline">
          {swatch(slotColor(c.slot), `Change the colour of ${c.name || 'this category'}`, () => up({ cats: s.cats.map(x => x.id === c.id ? { ...x, slot: (x.slot + 1) % 8 } : x) }))}
          <label className="vh" htmlFor={'c' + c.id}>Category name</label><input id={'c' + c.id} value={c.name} onChange={e => up({ cats: s.cats.map(x => x.id === c.id ? { ...x, name: e.target.value } : x) })} />
          <button className="sq light" aria-label={`Delete ${c.name || 'this category'}`} onClick={() => act({ cats: s.cats.filter(x => x.id !== c.id) }, `Deleted ${c.name || 'category'}`)}><X /></button>
        </div>))}
      <div className="inline"><label className="vh" htmlFor="nc">New category</label><input id="nc" value={d.newCat} placeholder="New category, like Gifts" onChange={e => dd({ newCat: e.target.value })} />
        <button className="btn primary" onClick={() => { const n = d.newCat.trim(); if (!n) return; up({ cats: [...s.cats, { id: uid(), name: n.slice(0, 40), slot: freeSlot(s.cats) }] }); dd({ newCat: '' }) }}>Add</button></div>
      <button className="btn full" onClick={() => setSheet(sheet.back ? { t: 'expense' } : null)}>Done</button>
    </>
    if (sheet.t === 'journal') return <>
      {choose(jd.who, [['a', nA], ['b', nB]], v => { dd({ jWho: v }); setJd(sel, x => ({ ...x, who: v })) }, 'Who is writing')}
      <label className="field">What happened today?<textarea value={jd.text} placeholder="Best thing we ate, what made us laugh" onChange={e => { const v = e.target.value; setJd(sel, x => ({ ...x, text: v })) }} /></label>
      <label className="btn full dashed">Add photos<input type="file" accept="image/*" multiple className="vh" onChange={e => { addPhotos(e.currentTarget, ids => setJd(sel, x => ({ ...x, photos: [...x.photos, ...ids] }))) }} /></label>
      {!!jd.photos.length && <div className="photos">{jd.photos.map(p => <Photo key={p} id={p} alt="Photo to add" />)}</div>}
      <button className="btn primary full" onClick={() => { if (!hasDraft) { say('Write something or add a photo'); return } up({ journal: [...s.journal, { id: uid(), date: sel, who: jd.who, text: jd.text.trim(), photos: jd.photos } as Entry] }); dropDraft(sel); setSheet(null); say('Saved to your journal') }}>Save entry</button>
      {hasDraft && <><p className="mute small">You can close this and finish later. What you've written is kept.</p><button className="link" onClick={() => { if (confirm('Throw away this unfinished entry?')) { dropDraft(sel); setSheet(null) } }}>Throw it away</button></>}
    </>
    if (sheet.t === 'booking') return <>
      {choose(d.bKind, [['Train', 'Train'], ['Flight', 'Flight'], ['Hotel', 'Hotel'], ['Other', 'Other']], v => dd({ bKind: v }), 'Kind of booking')}
      <label className="field">What<input value={d.bTitle} placeholder="Train to Hong Kong West Kowloon" onChange={e => dd({ bTitle: e.target.value })} /></label>
      <div className="two"><label className="field">Time<input value={d.bTime} placeholder="10:15" onChange={e => dd({ bTime: e.target.value })} /></label><label className="field">Booking code<input value={d.bCode} placeholder="Optional" onChange={e => dd({ bCode: e.target.value })} /></label></div>
      <p className="mute small">It shows at the top of {short(sel)}.</p>
      <button className="btn primary full" onClick={() => { if (!d.bTitle.trim()) { say('Say what the booking is'); return } const id = uid(); up({ bookings: [...s.bookings, { id, date: sel, kind: d.bKind, title: d.bTitle.trim().slice(0, 120), time: d.bTime.trim(), code: d.bCode.trim(), photos: [] }] }); setSheet({ t: 'ticket', id }); say('Booking added') }}>Save booking</button>
    </>
    if (sheet.t === 'detail' && det) { const dr = directions(det), l = L(det.label); return <>
      <p className="mute small">{l ? l.name + ', ' : ''}{det.date ? `${short(det.date)}, ${slotName(det.slot).toLowerCase()}` : 'In your ideas'}</p>
      {via(det) && <p className="via-box"><span className="small">Getting there</span><span className="pen">{via(det)}</span></p>}
      {det.note && <p className="note-box">{det.note}</p>}
      {meta(det)}
      {!!det.steps && <div className="steps" role="group" aria-label="Checklist">{det.steps.map(x => <button key={x.id} role="checkbox" aria-checked={stepDone(det, x)} className="step-row" onClick={() => tickStep(det, x)}><span className={'check' + (stepDone(det, x) ? ' on' : '')} aria-hidden="true">{stepDone(det, x) && <svg width="14" height="14" viewBox="0 0 14 14"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>}</span><span>{x.text}</span></button>)}
        <form className="inline" onSubmit={e => { e.preventDefault(); const add = lines(stepText); if (!add.length) return; up({ items: setBase(det, i => ({ ...i, steps: [...(i.steps || []), ...add] })) }); setStepText('') }}><label className="vh" htmlFor="addstep">Add a step</label><input id="addstep" value={stepText} placeholder="Add a step" autoComplete="off" enterKeyHint="done" onChange={e => setStepText(e.target.value)} /><button className="btn" type="submit">Add</button></form></div>}
      {!!det.alerts && det.date && <div className="ringbox"><p className="pen"><Ic k="bell" size={18} />{det.alerts.map(alertText).join('. ')}</p>
        <button className="btn full" onClick={() => toCalendar([s.items.find(i => i.id === (det.of || det.id))!])}>Add to my phone’s calendar</button>
        <p className="mute small">It shows here when the app is open. Only your calendar can ring while it’s closed. If you change the reminder later, add it again and delete the old one there.</p></div>}
      {goes(det) && <a className="btn primary full" href={dr.url} target="_blank" rel="noopener">{dr.label}</a>}
      {det.of ? <div className="two">
        <button className="btn" onClick={() => openEdit(det)}>Edit every one</button><button className="btn" onClick={() => editOne(det)}>Change just this day</button>
        <button className="btn" onClick={() => skipDay(det)}>Skip this day</button><button className="btn" onClick={() => { act({ items: s.items.filter(x => x.id !== det.of) }, `Deleted every ${det.text}`); setSheet(null) }}>Delete every one</button>
      </div> : <div className="two">
        <button className="btn" onClick={() => openEdit(det)}>Edit</button>
        {det.date ? <button className="btn" onClick={() => { act({ items: s.items.map(x => { if (x.id !== det.id) return x; const y = { ...x, date: null, slot: null }; delete y.rep; return y }) }, 'Moved back to your ideas'); setSheet(null) }}>Back to ideas</button>
          : <button className="btn primary" onClick={() => openPlace(det)}>Put on a day</button>}
        <button className="btn" onClick={() => { const cp = { ...det, id: uid() }; up({ items: [...s.items, cp] }); setSheet(null); say('Copy added') }}>Duplicate</button>
        <button className="btn" onClick={() => { act({ items: s.items.filter(x => x.id !== det.id) }, `Deleted ${det.text}`); setSheet(null) }}>Delete</button>
      </div>}
    </> }
    if (sheet.t === 'edit' && ed) return <>
      <label className="field">What<input value={ed.text} onChange={e => setEd({ ...ed, text: e.target.value })} /></label>
      <span className="small">Label</span>
      <div className="chips">{[...s.labels, { id: '', name: 'None', color: '#8A94A3', tag: '' }].map(l => <button key={l.id || 'none'} aria-pressed={(ed.label || '') === l.id} onClick={() => setEd({ ...ed, label: l.id || null })} style={(ed.label || '') === l.id ? { background: `color-mix(in srgb, ${l.color} 24%, var(--card))`, borderColor: l.color } : { borderColor: l.color }}>{l.name}</button>)}</div>
      <div className="two">
        <label className="field">Day<input type="date" value={ed.date || ''} onChange={e => setEd({ ...ed, date: e.target.value || null, slot: ed.slot || 'am' })} /></label>
        <label className="field">Travel time<input value={ed.time} placeholder="35 min" onChange={e => setEd({ ...ed, time: e.target.value })} /></label>
      </div>
      {ed.date ? <SlotPicker slots={SLOTS} value={ed.slot || 'am'} change={slot => setEd({ ...ed, slot })} /> : <p className="mute small">No day set, so it stays in your ideas.</p>}
      {ed.date && !ed.of && <button className="link" onClick={() => setEd({ ...ed, date: null, slot: null })}>Take it off the day</button>}
      {editMore(ed)}
      <label className="field">How to get there<input value={ed.line} placeholder="MTR Island Line to Central" onChange={e => setEd({ ...ed, line: e.target.value })} /></label>
      <label className="field">Notes<textarea value={ed.note} placeholder="Exit, tickets, opening hours, what to eat" onChange={e => setEd({ ...ed, note: e.target.value })} /></label>
      <label className="field">Name to search in maps (optional)<input value={ed.local} placeholder="Local name or address, like 广州塔" onChange={e => setEd({ ...ed, local: e.target.value })} /></label>
      <button className="btn primary full" onClick={saveEdit}>Save</button>
    </>
    if (sheet.t === 'more') return <>
      <button className="btn full bud-more" onClick={() => setSheet({ t: 'buds' })}>{face(me, 30)}{duo && face(them, 30)}{duo ? 'Buddies and nickname' : 'Choose your buddy'}</button>
      <div className="more-group">
        <h3 className="date-h">Two phones</h3>
        <button className="btn full" onClick={() => { setSide(null); setCallMe(null); setStrays('theirs'); setSheet({ t: 'whose', here: true }) }}>{face(me, 28)}Whose phone is this?</button>
        {duo && <button className="btn full" onClick={() => setSheet({ t: 'gift' })}>{s.apart ? `Send ${who(them)} the trip again` : `Give ${who(them)} their own copy`}</button>}
        <p className="small">Once you each have the app, swap files to keep trip spending and points the same on both. Only trips and shared spending are sent, and nothing is counted twice.</p>
        <div className="two"><button className="btn primary" onClick={sendMine}>Send my entries</button><button className="btn" onClick={() => mergeIn.current?.click()}>Add a file from another phone</button></div>
      </div>
      <div className="more-group">
        <h3 className="date-h">Keep your data safe</h3>
        <p className="small">Everything is saved on this phone only. A backup file holds your plans, money and photos, and moves them to your next phone or your computer.{duo && !s.mirror && ` For ${poss(who(them))} phone, use the copy above instead.`}</p>
        {IOS && !INSTALLED && <p className="note-box">You’re in Safari. The app on your Home Screen keeps its own separate data, and Safari can clear a site you haven’t opened for a week. Add the app to your Home Screen and use it from there: save a backup here, then restore it there.</p>}
        <div className="two"><button className="btn primary" onClick={backup}>Save backup</button><button className="btn" onClick={() => fileIn.current?.click()}>Restore backup</button></div>
        <input ref={mergeIn} type="file" className="vh" onChange={e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) openMerge(f) }} />
        <input ref={fileIn} type="file" className="vh" onChange={e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) restore(f) }} />
      </div>
      {withAlerts.length > 0 && <div className="more-group">
        <h3 className="date-h">Reminders</h3>
        <p className="small">Your phone rings for these only once they’re in its calendar. {withAlerts.length} plan{withAlerts.length === 1 ? ' has' : 's have'} reminders.</p>
        <button className="btn full" onClick={() => toCalendar(withAlerts)}>Add {withAlerts.length === 1 ? 'it' : 'all of them'} to my phone’s calendar</button>
      </div>}
      <div className="more-group">
        <h3 className="date-h">Share the plan</h3>
        <button className="btn full" onClick={copyPlan}>{curTrip ? `Copy the ${curTrip.name} plan as text` : `Copy ${short(sel)} as text`}</button>
      </div>
      <div className="more-group">
        <h3 className="date-h">Trips</h3>
        <p className="small">A trip shades its days on the calendar and gets its own spending total.</p>
        {s.trips.map(t => (
          <div key={t.id} className="trip-edit">
            <div className="inline"><label className="vh" htmlFor={'tn' + t.id}>Trip name</label><input id={'tn' + t.id} value={t.name} onChange={e => up({ trips: s.trips.map(x => x.id === t.id ? { ...x, name: e.target.value } : x) })} />
              <button className="sq light" aria-label={`Delete trip ${t.name}`} onClick={() => act({ trips: s.trips.filter(x => x.id !== t.id) }, `Deleted ${t.name}`)}><X /></button></div>
            <div className="two">
              <label className="field">Starts<input type="date" value={t.start} onChange={e => { const v = e.target.value; if (isDate(v)) up({ trips: s.trips.map(x => x.id === t.id ? { ...x, start: v, end: x.end < v ? v : x.end } : x) }) }} /></label>
              <label className="field">Ends<input type="date" value={t.end} min={t.start} onChange={e => { const v = e.target.value; if (isDate(v)) up({ trips: s.trips.map(x => x.id === t.id ? { ...x, end: v < x.start ? x.start : v } : x) }) }} /></label>
            </div>
            <button className="switch" role="switch" aria-checked={!t.solo} onClick={() => up({ trips: s.trips.map(x => { if (x.id !== t.id) return x; const { solo: _s, ...y } = x; return x.solo ? y : { ...y, solo: true as const } }) })}><span className="grow"><span className="pen">{who(them)} is coming</span></span><i aria-hidden="true" /></button>
          </div>))}
        <button className="btn full" onClick={() => up({ trips: [...s.trips, { id: uid(), name: 'New trip', start: sel, end: addD(sel, 6) }] })}>Add a trip starting {short(sel)}</button>
      </div>
      {canInstall && <div className="more-group"><h3 className="date-h">Install</h3><button className="btn full" onClick={async () => { const p = window.__bip; if (!p) return; p.prompt(); try { await p.userChoice } catch { /* ignore */ } window.__bip = null; setCanInstall(false) }}>Install this app</button></div>}
    </>
    if (sheet.t === 'budget') { const cols = duo ? AB : [me] as const, n = (v: string) => { const x = Math.round((parseFloat((v || '').replace(/[$,]/g, '')) || 0) * 100) / 100; return x > 0 ? x : null }, day = n(bd.day?.[me])
      const rows: [string, string][] = [['day', 'Each day'], ['week', 'Each week'], ['month', 'Each month'], ...(curTrip ? [[tripKey, curTrip.name]] as [string, string][] : [])]
      return <>
        <p className="small">In US dollars. Leave any of them empty.{duo && ` A split expense counts half for each of you. ${poss(who(them))} day budget only matters on trip days.`}</p>
        <div className={'bud-grid' + (cols.length < 2 ? ' one' : '')} role="group" aria-label="Budgets">
          <span />{cols.map(w => <b key={w}>{who(w)}</b>)}
          {rows.map(([k, name]) => [<span key={k} className="bud-n">{name}</span>, ...cols.map(w => <input key={k + w} aria-label={`${poss(who(w))} budget, ${name.toLowerCase()}, US dollars`} inputMode="decimal" placeholder="None" value={bd[k]?.[w] || ''} onChange={e => { const v = e.target.value; setBd(o => ({ ...o, [k]: { ...(o[k] || { a: '', b: '' }), [w]: v } })) }} />)])}
        </div>
        <p className="conv">{day ? `${fd(day)} a day comes to ${fd(day * 7)} a week and about ${fd(Math.round(day * 365 / 12))} a month. In local money it's ${fy(day * s.rate)}, ${fh(day * s.hkd)} or ${inCur('MOP', day * s.mop)}.` : 'Weeks run Sunday to Saturday.'}</p>
        <button className="btn primary full" onClick={() => { const b = { ...s.budgets }; for (const [k] of rows) { const x = { a: n(bd[k]?.a), b: n(bd[k]?.b), cur: 'USD' as const }; if (x.a || x.b) b[k] = x; else delete b[k] } setSheet(null); act({ budgets: b }, 'Budgets saved') }}>Save budgets</button>
      </> }
    if (sheet.t === 'recap') return recapBody(sheet.m, sheet.w)
    if (sheet.t === 'place') { const it = s.items.find(i => i.id === sheet.id); if (!it) return null
      const tr = tripOf(sheet.date) || (curTrip && curTrip.end >= today ? curTrip : null), days: string[] = []
      if (tr) for (let x = tr.start; x <= tr.end && days.length < 32; x = addD(x, 1)) days.push(x)
      return <>
        {days.length > 0 && days.length < 32 && <><span className="small">{tr!.name}</span>
          <TripStrip date={sheet.date} name={tr!.name}>{days.map(x => { const n = on(x).length, l = L(s.dayLabels[x]); return (
            <button key={x} aria-pressed={x === sheet.date} aria-label={`${long(x)}${l ? `, ${l.name}` : ''}, ${n || 'no'} plan${n === 1 ? '' : 's'}`} onClick={() => setSheet({ ...sheet, date: x })}>
              <span>{WD[pd(x).getDay()]}</span><b>{pd(x).getDate()}</b><i style={{ background: l?.color || 'transparent' }} /><span>{n ? `${n} plan${n === 1 ? '' : 's'}` : 'free'}</span></button>) })}</TripStrip></>}
        <label className="field">{days.length && days.length < 32 ? 'Or any other date' : 'Date'}<input type="date" value={sheet.date} onChange={e => { if (isDate(e.target.value)) setSheet({ ...sheet, date: e.target.value }) }} /></label>
        <SlotPicker slots={SLOTS} items={on(sheet.date)} value={sheet.slot} change={slot => setSheet({ ...sheet, slot })} />
        <button className="btn primary full" onClick={() => putOn(it, sheet.date, sheet.slot)}>Put on {short(sheet.date)}, {slotName(sheet.slot).toLowerCase()}</button>
      </> }
    if (sheet.t === 'order') return <>
      <p className="small">Drag a handle or tap the arrows. Directions and the Google Maps route follow this order.</p>
      <Order items={onDay} move={moveItem} />
      <button className="btn primary full" onClick={() => setSheet(null)}>Done</button>
    </>
    if (sheet.t === 'ticket' && tk) return <>
      <p className="mute small">{tk.kind}, {long(tk.date)}{tk.time ? `, ${tk.time}` : ''}</p>
      {tk.code && <p className="via-box"><span className="small">Booking code</span><span className="ticket-code">{tk.code}</span></p>}
      {tk.photos.map((p, i) => (
        <div key={p} className="ticket">
          <button className="ticket-open" aria-label={`Show ticket ${i + 1} full screen`} onClick={() => setSheet({ t: 'photo', id: p, of: tk.id })}><Photo id={p} alt={`Ticket ${i + 1} for ${tk.title}`} /></button>
          <button className="link" onClick={() => act({ bookings: s.bookings.map(b => b.id === tk.id ? { ...b, photos: b.photos.filter(x => x !== p) } : b) }, 'Photo removed')}>Remove this photo</button>
        </div>))}
      {!!tk.photos.length && <p className="mute small">Tap a photo to show it full screen. It opens with no signal.</p>}
      <label className={'btn full dashed' + (tk.photos.length ? '' : ' primary')}>{tk.photos.length ? 'Add another photo' : 'Add a photo of the ticket'}<input type="file" accept="image/*" multiple className="vh" onChange={e => { addPhotos(e.currentTarget, ids => setS(o => ({ ...o, bookings: o.bookings.map(b => b.id === tk.id ? { ...b, photos: [...b.photos, ...ids].slice(0, 12) } : b) })), 2400, 0.92) }} /></label>
      {!tk.photos.length && <p className="mute small">A photo or screenshot of the QR code or confirmation. If your ticket is a PDF, open it and take a screenshot. Bring the original too, in case someone asks for it.</p>}
    </>
    if (sheet.t === 'photo') return <div className="full-photo"><Photo id={sheet.id} alt="Ticket, full screen" /></div>
    if (sheet.t === 'merge' && mg) { const m = merge(s, mg.data, mg.flip), first = m.expenses.find(e => !e.settle) || m.expenses[0], pics = m.journal.reduce((n, j) => n + j.photos.length, 0), th = mg.data, at = new Date(mg.saved)
      const same = th.rate === s.rate && th.hkd === s.hkd && th.mop === s.mop
      return <>
        <p className="mute small">{isNaN(+at) ? 'From another phone.' : `Made ${short(iso(at))} at ${at.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}.`} This only adds spending{s.journal.length + m.journal.length > 0 && ' and journal entries'}. Your plans, bookings and budgets stay as they are.</p>
        {!m.count ? <><p className="pen">You already have everything in this file.</p><button className="btn full" onClick={() => setSheet({ t: 'more' })}>Back</button></> : <>
          {!mg.sure && <><span className="small">Whose phone is this file from?</span>
            {choose(mg.flip ? 'b' : 'a', [['b', isYou(nB) ? 'The other person' : nB], ['a', isYou(nA) ? 'Mine' : nA]], v => setMg({ ...mg, flip: v === 'b' }), 'Whose phone is this file from')}
            {first && <p className="small">Check it looks right: {first.settle ? `${who(first.paid)} paid ${fd(toU(first))} back` : `${who(first.paid)} paid for ${first.title}, ${inCur(first.cur, first.amount)}`}. If that's the wrong person, switch it above.</p>}</>}
          {!!m.expenses.length && <><h3 className="date-h">{m.expenses.length} new expense{m.expenses.length > 1 ? 's' : ''}</h3>
            {m.expenses.slice(0, 5).map(e => <p key={e.id} className="mg-row"><span className="grow"><span className="pen">{e.settle ? 'Settled up' : e.title}</span><span className="mute small">{short(e.date)}, {splitText(e)}</span></span><span className="pen num">{inCur(e.cur, e.amount)}</span></p>)}
            {m.expenses.length > 5 && <p className="mute small">And {m.expenses.length - 5} more.</p>}</>}
          {!!m.journal.length && <p className="pen">{m.journal.length} new journal entr{m.journal.length > 1 ? 'ies' : 'y'}{pics ? `, with ${pics} photo${pics > 1 ? 's' : ''}` : ''}</p>}
          {m.points && <p className="pen">{poss(who(them))} latest points, outfits and buddy</p>}
          {!!(m.removed.length + m.removedEntries.length) && <p className="note-box">Deleted on that phone, so removed here too: {[...m.removed.map(e => e.title), ...m.removedEntries.map(j => `${who(j.who)}'s journal entry from ${short(j.date)}`)].join(', ')}.</p>}
          {!!(m.expenses.length + m.removed.length) && <p className="via-box"><span className="small">Balance</span><span className="pen">{balanceOf(oweOf(s.expenses))}, then {balanceOf(oweOf(m.data.expenses)).replace(/^You’re/, 'you’re')}</span></p>}
          {m.bothSettled && <p className="note-box">You've each logged a settle-up the other doesn't have. If it was the same payment, delete one of them after adding.</p>}
          {!same && <p className="mute small">That phone uses different exchange rates (RMB {th.rateStr}, HK$ {th.hkdStr}, MOP {th.mopStr}). Use the same ones on both, or your balances won't match.</p>}
          <button className="btn primary full" onClick={applyMerge}>Add to mine</button>
        </>}
      </> }
    if (sheet.t === 'copy') return <>
      <p className="small">Copying was blocked here. Select the text below and copy it.</p>
      <textarea className="copy-box" readOnly value={sheet.text} onFocus={e => e.currentTarget.select()} />
    </>
    return null
  }
  const titles: Record<string, string> = {
    add: `Add to ${long(sel)}`, label: sheet?.t === 'label' && sheet.edit ? 'Edit labels' : 'Label for this day', expense: 'Add expense', cats: 'Your categories',
    journal: `Journal, ${short(sel)}`, booking: 'Add a booking', detail: det?.text || '', edit: ed?.of ? 'Change just this day' : s.items.some(i => i.id === ed?.id) ? 'Edit plan' : 'New plan', more: 'More', order: `Reorder ${short(sel)}`, ticket: tk?.title || 'Booking', photo: tk?.title || 'Ticket', merge: 'Add from another phone', place: s.items.find(i => sheet?.t === 'place' && i.id === sheet.id)?.text || 'Put on a day', copy: 'Your plan as text', exp: s.expenses.find(x => sheet?.t === 'exp' && x.id === sheet.id)?.title || 'Expense', prize: 'You won a prize', wins: 'Closet', gift: `A copy for ${who(them)}`, take: 'Your own copy', whose: sheet?.t === 'whose' && !sheet.here && IOS ? 'Whose iPhone is this?' : 'Whose phone is this?', buds: 'Your buddies', keep: (() => { const i = sheet?.t === 'keep' ? itemOf(sheet.id) : null; return i ? keepName(keepFor(i)) : '' })(), budget: 'Budgets', recap: sheet?.t === 'recap' ? `${MONL[+sheet.m.slice(5) - 1]} ${sheet.m.slice(0, 4)}` : ''
  }

  const tabs = (wide ? [['day', 'Day'], ['ideas', 'Ideas'], ['money', 'Money'], ['play', 'Play']] : [['day', 'Day'], ['cal', 'Calendar'], ['ideas', 'Ideas'], ['money', 'Money'], ['play', 'Play']]) as [View, string][]
  const view = ui.view === 'cal' && wide ? 'day' : ui.view
  const stampy = view === 'day' || view === 'cal' || wide // the open sky with the day's stamp is on Day and Calendar; other tabs start higher
  const plannerSheet = sheet?.t === 'add' || sheet?.t === 'place' || sheet?.t === 'detail' || sheet?.t === 'edit'
  const main = view === 'day' ? dayView : view === 'cal' ? calView : view === 'ideas' ? ideasView : view === 'money' ? moneyView : view === 'play' ? playView : journalView

  return (
    <div className={'app pp-season-planner' + (stampy ? ' stamped' : '') + (compact ? ' scrolled' : '') + (view === 'money' ? ' pp-wallet-page' : '')} style={{ "--planner-head": headH + "px" } as React.CSSProperties}>
      <SeasonalBackdrop date={monthNav && !sel.startsWith(ui.month) ? ui.month + '-15' : sel} stamp={stampy} />
      {masthead}
      <div style={{ height: headH }} aria-hidden="true" />
      <div className={wide ? 'panes' : 'one'}>
        {wide && <aside className="left">{calView}<div className="mini-bill"><p className="mute small">Spent{folk().length > 1 ? ' together' : ''}, {periodName}</p><p className="pen big">{fd(total)}</p>{(!square || together) && <p className="small">{balance}</p>}</div></aside>}
        <main className="right">{main}</main>
      </div>
      <nav className="tabs" style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
        {tabs.map(([k, l]) => <button key={k} aria-current={view === k || (k === 'play' && view === 'journal') ? 'page' : undefined} aria-label={k === 'money' && overs.length ? 'Money, over budget' : k === 'play' && toCollect.length ? 'Play, points to collect' : k === 'day' && due.length ? `Day, ${due.length} reminder${due.length === 1 ? '' : 's'}` : undefined} className={k === 'money' && overs.length ? 'bad' : undefined} onClick={() => setUi(u => ({ ...u, view: k, month: k === 'cal' ? sel.slice(0, 7) : u.month }))}>{k === 'money' && overs.length > 0 && <span className="badge" aria-hidden="true">!</span>}{k === 'day' && due.length > 0 && <span className="badge calm" aria-hidden="true">{due.length}</span>}{k === 'play' && toCollect.length > 0 && <span className="badge coin-b" aria-hidden="true">★</span>}<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d={ICONS[k]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" /></svg>{l}</button>)}
      </nav>

      <Drawer open={!!sheet} onOpenChange={o => { if (!o) setSheet(null) }} shouldScaleBackground={false}>
        <DrawerContent className={'drawer' + (sheet?.t === 'photo' ? ' full' : '')} onPointerDownOutside={e => { if (onToast.current) e.preventDefault() }}>
          <div className={'drawer-in' + (sheet?.t === 'expense' || sheet?.t === 'exp' ? ' pp-receipt' : plannerSheet ? ' pp-planning' : '')} key={plannerSheet ? sheet.t : sheet?.t === 'wins' ? 'closet' : sheet?.t === 'expense' || sheet?.t === 'exp' ? sheet.t : 'drawer'}>
            {sheet?.t === 'expense' || sheet?.t === 'exp' ? <div className="pp-drawer-head">
              <DrawerTitle className="drawer-t">{titles[sheet.t]}</DrawerTitle>
              <button aria-label="Close expense" onClick={() => setSheet(null)}><WalletIcon k="close" /></button>
            </div> : plannerSheet ? <div className="jot-head">
              {sheet.t === 'add' ? <CalendarArt size={84} /> : <IdeaSticker kind={stickerFor(sheet.t === 'edit' ? ed?.text || '' : titles[sheet.t])} size={50} />}
              <div className="grow">
                {sheet.t === 'add' && <p>{lab?.name || selTrip?.name || 'Day planner'}</p>}
                {sheet.t === 'place' && <p>Put on a day</p>}
                <DrawerTitle className="drawer-t">{titles[sheet.t]}</DrawerTitle>
              </div>
              <button aria-label="Close" onClick={() => setSheet(null)}><IdeaIcon k="close" /></button>
            </div> : <DrawerTitle className="drawer-t">{sheet ? titles[sheet.t] : ''}</DrawerTitle>}
            <DrawerDescription className="vh">Make your choice, then close this panel.</DrawerDescription>
            {drawerBody()}
          </div>
        </DrawerContent>
      </Drawer>

      <div className={'toast' + (toast ? ' on' : '') + (sheet ? ' top' : '') + (toast?.bad ? ' bad' : '')} role="status" aria-live="polite">
        {toast?.bad && <Warn size={18} />}{toast?.keep && <span key={toast.keep.id} className="keep-pop"><Keep k={keepFor(toast.keep)} id={toast.keep.id} size={46} /></span>}<span>{toast?.m}</span>
        {toast?.open && s.items.some(i => i.id === toast.open!.split('@')[0]) && <button onClick={() => { const id = toast.open!, i = itemOf(id)!; setToast(null); if (toast.m.startsWith('Added')) openEdit(i); else setSheet({ t: 'detail', id }) }}>{toast.m.startsWith('Added') ? 'Add details' : 'Open'}</button>}
        {toast?.undo && <button onClick={() => { setToast(null); undo() }}>Undo</button>}
        {toast?.reload && <button onClick={() => location.reload()}>Reload</button>}
      </div>
    </div>
  )
}
