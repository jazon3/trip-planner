/* Everything the app keeps on the phone: the plan, money, journal and settings.
   Saved in localStorage under KEY; journal photos are saved in IndexedDB.
   The first version of the app saved under OLD_KEY: load() moves that plan over. */

import { extras } from './tasks'
import { cleanPurse } from './prizes'

export type Item = { id: string; text: string; label: string | null; date: string | null; slot: string | null; line: string; time: string; note: string; local: string
  steps?: Step[]; pri?: 1 | 2 | 3; tags?: string[]; alerts?: Alert[]; rep?: Repeat
  src?: string   // for a finished copy of a plan that repeats after it's done: the plan it came from
  of?: string }  // only while running: the repeating plan this day's copy belongs to (see tasks.ts)
export type Step = { id: string; text: string }
/* Ring `days` before the plan's day, at a time like "09:00". */
export type Alert = { days: number; at: string }
export type Repeat = { every: number; unit: 'day' | 'week' | 'month'; days?: number[]; from: 'date' | 'done'; until?: string; skip?: string[]; at?: Record<string, string> }  // days: 0 is Sunday; at: another part of the day on one date
/* One person's points, earned by keeping to their day budget, and the outfits they spent them on. `since`: days before this don't count. */
export type Prize = { id: string; what: string; date: string; cost: number }
export type Purse = { since: string; got: Record<string, number>; prizes: Prize[]; wear: string[] }
export type Label = { id: string; name: string; color: string; tag: string }
/* A category's colour is one of 8 chart colours (slot 0-7, see --s0..--s7 in index.css), checked for colour-blind readers. */
export type Cat = { id: string; name: string; slot: number }
export type Cur = 'CNY' | 'HKD' | 'MOP' | 'USD'
export const CURS: Cur[] = ['CNY', 'HKD', 'MOP', 'USD']
/* Budgets are in US dollars (cur: 'USD'). The first budgets were in RMB; clean() converts those. */
export type Budget = { a: number | null; b: number | null; cur?: 'USD' }
export type Exp = { id: string; date: string; title: string; cat: string | null; amount: number; cur: Cur; paid: 'a' | 'b'; split: 'equal' | 'payer' | 'other'; settle?: boolean
  /* Once settled up, an expense keeps the rate it was settled at (fx, per US dollar), so a later rate change can't reopen the debt. */
  fx?: number; lockedBy?: string
  /* A big one-off, like a hotel: counts toward the month and trip, but not day and week budgets. */
  oneOff?: true }
export type Entry = { id: string; date: string; who: 'a' | 'b'; text: string; photos: string[] }
export type Booking = { id: string; date: string; kind: string; title: string; time: string; code: string; photos: string[] }
export type Trip = { id: string; name: string; start: string; end: string; solo?: true }  // solo: only one of you is going
export type Period = 'day' | 'week' | 'month' | 'trip' | 'all'
export type Data = {
  v: 2; items: Item[]; labels: Label[]; dayLabels: Record<string, string>; done: Record<string, boolean>
  bookings: Booking[]; cats: Cat[]; expenses: Exp[]; names: { a: string; b: string }; buds: { a: string; b: string }
  rate: number; rateStr: string; hkd: number; hkdStr: string; mop: number; mopStr: string; period: Period
  budgets: Record<string, Budget>  // 'day', 'week' and 'month' for every one of those, 'trip:<id>' for a trip
  journal: Entry[]; trips: Trip[]
  purse: { a: Purse; b: Purse }
  mirror?: true    // written from the other person's side: set in the copy one of you makes for the other, so files know which way round they are
  apart?: true     // the other person has their own copy of the app, which looks after their points and outfits
  gone: string[]   // ids of deleted expenses and entries, so adding someone's file can't bring them back
  locks: true      // settled expenses have their rates locked (older data gets this once, in clean())
}

export const KEY = 'planner-v2', OLD_KEY = 'china-trip-planner-v1'
export const SLOT_KEYS = ['am', 'pm', 'eve']
export const PAL = ['#C0605E', '#3F7CB8', '#B7853F', '#6B7A8F', '#4A978B', '#7B6BB5', '#B2668F', '#4F8FB0']
export const DEFAULT_LABELS: Label[] = [
  { id: 'hk', name: 'Hong Kong', color: '#C0605E', tag: 'HK' }, { id: 'sz', name: 'Shenzhen', color: '#3F7CB8', tag: 'SZ' },
  { id: 'gz', name: 'Guangzhou', color: '#B7853F', tag: 'GZ' }, { id: 'tr', name: 'Travel day', color: '#6B7A8F', tag: 'Travel' }]
export const DEFAULT_CATS: Cat[] = [
  { id: 'food', name: 'Food', slot: 0 }, { id: 'trans', name: 'Transport', slot: 1 }, { id: 'shop', name: 'Shopping', slot: 2 },
  { id: 'fun', name: 'Activities', slot: 3 }, { id: 'stay', name: 'Hotels', slot: 4 }]
export const slotColor = (slot: number) => slot >= 0 && slot < 8 ? `var(--s${slot})` : 'var(--s-other)'
export const freeSlot = (cats: Cat[]) => [0, 1, 2, 3, 4, 5, 6, 7].find(n => !cats.some(c => c.slot === n)) ?? -1

let seq = 0
export const uid = () => 'x' + Date.now().toString(36) + (seq++).toString(36) + Math.random().toString(36).slice(2, 5)
const p2 = (n: number) => String(n).padStart(2, '0')
export const iso = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`
export const pd = (s: string) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d) }
export const addD = (s: string, n: number) => { const d = pd(s); d.setDate(d.getDate() + n); return iso(d) }
export const isDate = (s: unknown): s is string => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(+pd(s))
export const tagOf = (n: string) => n.length <= 7 ? n : n.split(/\s+/).map(w => w[0]).join('').slice(0, 3).toUpperCase()

export const rateOf = (d: Data, c: Cur) => (c === 'CNY' ? d.rate : c === 'HKD' ? d.hkd : c === 'MOP' ? d.mop : 1) || 1

const newPurse = (): Purse => ({ since: iso(new Date()), got: {}, prizes: [], wear: [] })
export function blank(): Data {
  return {
    v: 2, items: [], labels: DEFAULT_LABELS.map(l => ({ ...l })), dayLabels: {}, done: {}, bookings: [],
    cats: DEFAULT_CATS.map(c => ({ ...c })), expenses: [], names: { a: 'You', b: 'Partner' }, buds: { a: 'cat', b: 'bunny' },
    rate: 7.1, rateStr: '7.10', hkd: 7.8, hkdStr: '7.80', mop: 8.03, mopStr: '8.03', period: 'trip', journal: [], trips: [], budgets: {}, gone: [], locks: true,
    purse: { a: newPurse(), b: newPurse() }
  }
}

const str = (v: unknown, n: number) => typeof v === 'string' ? v.slice(0, n) : ''
const arr = (v: unknown): any[] => Array.isArray(v) ? v : []
const okId = (v: unknown): v is string => typeof v === 'string' && /^[\w-]{1,40}$/.test(v)
const color = (v: unknown, f: string) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : f

/* Turn the first version's saved plan ({start, end, items with day numbers}) into this version's data. */
export function fromOld(o: any): Data | null {
  if (!o || typeof o !== 'object' || !Array.isArray(o.items) || !isDate(o.start)) return null
  const d = blank(), start = o.start, end = isDate(o.end) && o.end >= start ? o.end : start
  for (const i of o.items) {
    if (!i || typeof i.text !== 'string' || !i.text.trim()) continue
    const ok = Number.isInteger(i.day) && i.day >= 0 && i.day < 30 && SLOT_KEYS.includes(i.slot)
    d.items.push({ id: typeof i.id === 'string' && /^[\w-]{1,40}$/.test(i.id) ? i.id : uid(), text: i.text.slice(0, 200), label: ['hk', 'sz', 'gz', 'tr'].includes(i.city) ? i.city : 'tr',
      date: ok ? addD(start, i.day) : null, slot: ok ? i.slot : null, line: str(i.line, 120), time: str(i.time, 40), note: str(i.note, 1000), local: '' })
  }
  d.trips = [{ id: 't1', name: 'China trip', start, end }]; d.names.b = 'Girlfriend'
  // Label each planned day with the city most of its plans are in.
  const by: Record<string, Record<string, number>> = {}
  for (const i of d.items) if (i.date && i.label && i.label !== 'tr') { by[i.date] = by[i.date] || {}; by[i.date][i.label] = (by[i.date][i.label] || 0) + 1 }
  for (const [date, counts] of Object.entries(by)) d.dayLabels[date] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]
  return d
}

/* Check data read from storage or a backup file, keeping what is valid and filling in the rest. */
export function clean(o: any): Data | null {
  if (!o || typeof o !== 'object' || o.v !== 2) return null
  const d = blank(), seen = new Set<string>()
  const id = (v: unknown) => { let x = typeof v === 'string' && /^[\w-]{1,40}$/.test(v) ? v : uid(); if (seen.has(x)) x = uid(); seen.add(x); return x }
  d.labels = arr(o.labels).filter(l => l && typeof l.name === 'string').map(l => ({ id: id(l.id), name: l.name.slice(0, 40), color: color(l.color, PAL[3]), tag: str(l.tag, 8) || tagOf(l.name) }))
  if (!d.labels.length && !Array.isArray(o.labels)) d.labels = DEFAULT_LABELS.map(l => ({ ...l }))
  const lids = new Set(d.labels.map(l => l.id))
  d.items = arr(o.items).filter(i => i && typeof i.text === 'string' && i.text.trim()).slice(0, 2000).map(i => {
    const dated = isDate(i.date) && SLOT_KEYS.includes(i.slot)
    return { id: id(i.id), text: i.text.slice(0, 200), label: lids.has(i.label) ? i.label : null, date: dated ? i.date : null, slot: dated ? i.slot : null, line: str(i.line, 120), time: str(i.time, 40), note: str(i.note, 1000), local: str(i.local, 120), ...extras(i, dated, uid) }
  })
  for (const [k, v] of Object.entries(o.dayLabels || {})) if (isDate(k) && lids.has(v as string)) d.dayLabels[k] = v as string
  for (const [k, v] of Object.entries(o.done || {})) if (v === true) d.done[k] = true
  d.bookings = arr(o.bookings).filter(b => b && isDate(b.date) && typeof b.title === 'string').map(b => ({ id: id(b.id), date: b.date, kind: str(b.kind, 20) || 'Other', title: b.title.slice(0, 120), time: str(b.time, 40), code: str(b.code, 60), photos: arr(b.photos).filter(okId).slice(0, 12) }))
  const DEF_SLOT: Record<string, number> = { food: 0, trans: 1, shop: 2, fun: 3, stay: 4 }, used = new Set<number>()
  d.cats = arr(o.cats).filter(c => c && typeof c.name === 'string').map(c => {
    let slot = Number.isInteger(c.slot) && c.slot >= -1 && c.slot < 8 ? c.slot : DEF_SLOT[c.id] ?? -2
    if (slot === -2) { slot = [0, 1, 2, 3, 4, 5, 6, 7].find(n => !used.has(n)) ?? -1 }
    if (slot >= 0) used.add(slot)
    return { id: id(c.id), name: c.name.slice(0, 40), slot }
  })
  if (!d.cats.length && !Array.isArray(o.cats)) d.cats = DEFAULT_CATS.map(c => ({ ...c }))
  d.expenses = arr(o.expenses).filter(e => e && isDate(e.date) && typeof e.amount === 'number' && isFinite(e.amount) && e.amount > 0).map(e => ({
    id: id(e.id), date: e.date, title: str(e.title, 120), cat: typeof e.cat === 'string' ? e.cat : null, amount: Math.round(e.amount * 100) / 100,
    cur: CURS.includes(e.cur) ? e.cur : 'CNY', paid: e.paid === 'b' ? 'b' : 'a', split: ['equal', 'payer', 'other'].includes(e.split) ? e.split : 'equal', ...(e.settle ? { settle: true } : {}), ...(e.oneOff === true && !e.settle ? { oneOff: true as const } : {}),
    ...(typeof e.fx === 'number' && isFinite(e.fx) && e.fx > 0 && typeof e.lockedBy === 'string' ? { fx: e.fx, lockedBy: e.lockedBy } : {}) }))
  const bud = (k: any, or: string) => ['cat', 'shiba', 'bunny', 'bear', 'panda', 'penguin', 'frog', 'capy'].includes(k) ? k as string : or
  d.buds = { a: bud(o.buds?.a, 'cat'), b: bud(o.buds?.b, 'bunny') }
  d.names = { a: str(o.names?.a, 30) || 'You', b: str(o.names?.b, 30) || 'Girlfriend' }
  const num = (v: unknown, f: number) => typeof v === 'number' && v > 0 && isFinite(v) ? v : f
  d.rate = num(o.rate, 7.1); d.rateStr = str(o.rateStr, 12) || String(d.rate)
  d.hkd = num(o.hkd, 7.8); d.hkdStr = str(o.hkdStr, 12) || String(d.hkd)
  d.mop = num(o.mop, 8.03); d.mopStr = str(o.mopStr, 12) || String(d.mop)
  // Debts settled before rates were locked: lock them now, at the current rates.
  let by = ''
  if (o.locks !== true) for (let i = d.expenses.length - 1; i >= 0; i--) { const e = d.expenses[i]; if (e.settle) by = e.id; if (by && !e.fx) d.expenses[i] = { ...e, fx: rateOf(d, e.cur), lockedBy: by } }
  d.period = ['day', 'week', 'month', 'trip', 'all'].includes(o.period) ? o.period : 'trip'
  d.journal = arr(o.journal).filter(j => j && isDate(j.date)).map(j => ({ id: id(j.id), date: j.date, who: j.who === 'b' ? 'b' : 'a', text: str(j.text, 5000), photos: arr(j.photos).filter(okId).slice(0, 24) }))
  for (const [k, v] of Object.entries(o.budgets || {})) {
    if (!['day', 'week', 'month'].includes(k) && !/^trip:[\w-]{1,40}$/.test(k)) continue
    const n = (x: any) => typeof x === 'number' && isFinite(x) && x > 0 ? Math.round(x * 100) / 100 : null
    const inUsd = (v as any)?.cur === 'USD', conv = (x: number | null) => x === null ? null : inUsd ? x : Math.round(x / d.rate * 100) / 100
    const b: Budget = { a: conv(n((v as any)?.a)), b: conv(n((v as any)?.b)), cur: 'USD' }; if (b.a || b.b) d.budgets[k] = b
  }
  d.purse = { a: cleanPurse(o.purse?.a, iso(new Date()), okId), b: cleanPurse(o.purse?.b, iso(new Date()), okId) }
  if (o.apart === true) d.apart = true
  if (o.mirror === true) d.mirror = true
  d.gone = [...new Set(arr(o.gone).filter(okId))].slice(-3000)
  d.trips = arr(o.trips).filter(t => t && isDate(t.start) && isDate(t.end)).map(t => ({ id: id(t.id), name: str(t.name, 60) || 'Trip', start: t.start, end: t.end >= t.start ? t.end : t.start, ...(t.solo === true ? { solo: true as const } : {}) }))
  return d
}

export function load(): { data: Data; note: string } {
  let raw: string | null = null
  try { raw = localStorage.getItem(KEY) } catch { return { data: blank(), note: 'This browser is blocking storage, so changes won’t be kept.' } }
  if (raw) { try { const d = clean(JSON.parse(raw)); if (d) return { data: d, note: '' } } catch { /* fall through */ } }
  try {
    const old = localStorage.getItem(OLD_KEY)
    if (old) { const d = fromOld(JSON.parse(old)); if (d) { save(d); return { data: d, note: `Your plan moved over: ${d.items.length} ideas.` } } }
  } catch { /* nothing to move */ }
  return { data: blank(), note: '' }
}

/* Journal entries still being written, by day. Kept apart from the plan so closing the panel, or the app, never loses one. */
export type Draft = { who: 'a' | 'b'; text: string; photos: string[] }
const DRAFTS = 'planner-journal-drafts'
export function loadDrafts(): Record<string, Draft> {
  const out: Record<string, Draft> = {}
  try {
    for (const [k, v] of Object.entries(JSON.parse(localStorage.getItem(DRAFTS) || '{}') as Record<string, any>))
      if (isDate(k) && v) out[k] = { who: v.who === 'b' ? 'b' : 'a', text: str(v.text, 5000), photos: arr(v.photos).filter(p => typeof p === 'string') }
  } catch { /* no drafts */ }
  return out
}
export function saveDrafts(d: Record<string, Draft>) { try { localStorage.setItem(DRAFTS, JSON.stringify(d)) } catch { /* storage full: save() says so */ } }

export function save(d: Data): boolean {
  try { localStorage.setItem(KEY, JSON.stringify(d)); return true } catch { return false }
}

/* ---------- journal photos, in IndexedDB ---------- */
let dbp: Promise<IDBDatabase> | null = null
function db(): Promise<IDBDatabase> {
  if (!dbp) dbp = new Promise((res, rej) => { const r = indexedDB.open('planner-photos', 1); r.onupgradeneeded = () => r.result.createObjectStore('photos'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error) })
  return dbp
}
const tx = async <T,>(mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>) => { const d = await db(); return new Promise<T>((res, rej) => { const r = f(d.transaction('photos', mode).objectStore('photos')); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error) }) }
/* Photos stored since the app opened. The tidy-up leaves these alone: what they belong to may not be saved yet. */
export const fresh = new Set<string>()
export const putPhoto = async (blob: Blob, id = uid()) => { fresh.add(id); await tx('readwrite', s => s.put(blob, id)); return id }
export const getPhoto = (id: string) => tx<Blob | undefined>('readonly', s => s.get(id))
export const delPhoto = (id: string) => tx('readwrite', s => s.delete(id))
export const allPhotoKeys = () => tx<IDBValidKey[]>('readonly', s => s.getAllKeys())

/* Shrink a photo to a JPEG at most `max` px on its long side, so photos don't fill the phone. Tickets use a gentler setting to keep QR codes sharp. */
export async function compress(file: File, max = 1600, quality = 0.82): Promise<Blob> {
  try {
    const bmp = await createImageBitmap(file), k = Math.min(1, max / Math.max(bmp.width, bmp.height))
    const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k)
    const g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height) // see-through images would turn black
    g.drawImage(bmp, 0, 0, c.width, c.height)
    return await new Promise<Blob>((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('no blob')), 'image/jpeg', quality))
  } catch { return file }
}
const toDataURL = (b: Blob) => new Promise<string>((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result as string); r.onerror = () => rej(r.error); r.readAsDataURL(b) })

/* ---------- backup files ---------- */
/* A name for this phone, so a file can say which phone it came from. Not part of the data, so a backup never copies it. */
export function phoneId(): string {
  try { let p = localStorage.getItem('planner-phone'); if (!okId(p)) { p = uid(); localStorage.setItem('planner-phone', p) } return p } catch { return '' }
}

export async function makeBackup(d: Data, left?: string[]): Promise<string> { // left: this is a copy for the other person, and these are the ids of what was left out of it
  const photos: Record<string, string> = {}
  for (const p of new Set([...d.journal, ...d.bookings].flatMap(x => x.photos))) { try { const b = await getPhoto(p); if (b) photos[p] = await toDataURL(b) } catch { /* skip a photo that can't be read */ } }
  return JSON.stringify({ app: 'planner', v: 2, from: phoneId(), saved: new Date().toISOString(), ...(left ? { gift: true, left } : {}), data: d, photos })
}

export type Backup = { data: Data; photos: Record<string, string>; from: string; saved: string; gift?: boolean; left?: string[] }  // gift: made for the other person's phone, by partnerCopy()
/* Read a backup from this version, or from the first version of the app (its plan is moved over). Photos aren't stored until storePhotos(). */
export function parseBackup(text: string): Backup | null {
  let o: any; try { o = JSON.parse(text) } catch { return null }
  if (!o || typeof o !== 'object') return null
  if (o.v === 2 && o.data) {
    const data = clean(o.data); if (!data) return null
    const photos: Record<string, string> = {}
    for (const [id, url] of Object.entries(o.photos || {})) if (okId(id) && typeof url === 'string' && url.startsWith('data:image/')) photos[id] = url
    return { data, photos, from: okId(o.from) ? o.from : '', saved: str(o.saved, 40), gift: o.gift === true, left: arr(o.left).filter(okId) }
  }
  const data = fromOld(o.plan && typeof o.plan === 'object' ? o.plan : o)
  return data && { data, photos: {}, from: '', saved: '' }
}
/* Store a file's photos on this phone, leaving ones it already has. Returns how many couldn't be stored. */
export async function storePhotos(photos: Record<string, string>, ids: string[]): Promise<number> {
  let failed = 0
  for (const id of new Set(ids)) {
    if (!photos[id]) continue
    fresh.add(id)
    try { if (!await getPhoto(id)) await putPhoto(await (await fetch(photos[id])).blob(), id) } catch { failed++ }
  }
  return failed
}

/* ---------- two phones, one set of expenses and journal entries ---------- */
/* Remove an expense. Removing a settle-up frees the rates it locked, unless a later settle-up takes them over. */
export function dropExpense(list: Exp[], id: string): Exp[] {
  const at = list.findIndex(e => e.id === id); if (at < 0) return list
  const later = list[at].settle ? list.slice(at + 1).find(e => e.settle) : undefined
  return list.filter(e => e.id !== id).map(e => e.lockedBy !== id ? e : later ? { ...e, lockedBy: later.id } : unlock(e))
}
const unlock = (e: Exp): Exp => { const { fx: _f, lockedBy: _l, ...rest } = e; return rest }

/* "You" is a different person on each phone. Entries both phones have show whether the file is written the other way round; null if there are none. */
export function sameSide(mine: Data, theirs: Data): boolean | null {
  const m = new Map<string, string>([...mine.expenses.map(e => [e.id, e.paid] as [string, string]), ...mine.journal.map(j => [j.id, j.who] as [string, string])])
  let same = 0, other = 0
  for (const [id, w] of [...theirs.expenses.map(e => [e.id, e.paid]), ...theirs.journal.map(j => [j.id, j.who])]) if (m.has(id)) m.get(id) === w ? same++ : other++
  return same === other ? null : same > other
}

export const joinPurse = (x: Purse, y: Purse): Purse => {
  const got = { ...x.got }; for (const k in y.got) got[k] = Math.max(got[k] || 0, y.got[k])
  const prizes = [...x.prizes]; for (const p of y.prizes) if (!prizes.some(z => z.id === p.id || z.what === p.what)) prizes.push(p)
  return { since: x.since < y.since ? x.since : y.since, got, prizes, wear: x.wear }
}

/* ---------- what the two of you share ---------- */
/* The other person is around on the days of a trip you're both on. Every other day is yours alone. */
export const bothOn = (d: Data, x: string) => d.trips.some(t => !t.solo && x >= t.start && x <= t.end)
/* The part of my data that is about both of us: those trips, and any spending that was shared. My own days stay out of it. */
export function sharedPart(d: Data, me: 'a' | 'b'): Data {
  const on = (x: string) => bothOn(d, x), trips = d.trips.filter(t => !t.solo), dayLabels = Object.fromEntries(Object.entries(d.dayLabels).filter(([x]) => on(x))), used = new Set(Object.values(dayLabels))
  const items = d.items.filter(i => i.date ? on(i.date) : !!i.label && used.has(i.label)).map(i => { if (!i.rep) return i; const end = trips.filter(t => i.date! >= t.start && i.date! <= t.end)[0].end; return { ...i, rep: { ...i.rep, until: i.rep.until && i.rep.until < end ? i.rep.until : end } } })
  const ids = new Set(items.map(i => i.id)), expenses = d.expenses.filter(e => e.settle || on(e.date) || e.split !== 'payer' || e.paid !== me)
  return { ...d, items, dayLabels, trips, expenses, labels: d.labels.filter(l => used.has(l.id) || items.some(i => i.label === l.id)), done: Object.fromEntries(Object.entries(d.done).filter(([k]) => ids.has(k.split(/[@#]/)[0]))),
    bookings: d.bookings.filter(b => on(b.date)), journal: d.journal.filter(j => on(j.date)), budgets: Object.fromEntries(Object.entries(d.budgets).filter(([k]) => k === 'day' || trips.some(t => k === 'trip:' + t.id))) }
}
/* Whose app this is: the side called "You". */
export const sideOf = (d: Data): 'a' | 'b' => d.names.b.trim().toLowerCase() === 'you' && d.names.a.trim().toLowerCase() !== 'you' ? 'b' : 'a'
/* Everything that is only mine, by id: what sharedPart() leaves out. */
export function onlyMine(d: Data, me: 'a' | 'b'): string[] {
  const p = sharedPart(d, me), out: string[] = []
  for (const k of ['items', 'expenses', 'journal', 'bookings', 'trips'] as const) { const have = new Set((p[k] as { id: string }[]).map(x => x.id)); for (const x of d[k] as { id: string }[]) if (!have.has(x.id)) out.push(x.id) }
  return out
}
/* A start for the other person's own copy of the app: the shared part, written from their side, so on their phone they are "You". */
export function partnerCopy(d: Data, me: 'a' | 'b', myName: string): Data {
  const p = sharedPart(d, me), them = me === 'a' ? 'b' : 'a', side = (w: 'a' | 'b'): 'a' | 'b' => w === them ? 'a' : 'b', budgets: Record<string, Budget> = {}
  for (const k of ['day', 'week', 'month', ...Object.keys(p.budgets)]) { const b = d.budgets[k]; if (b) { const x: Budget = { a: b[them], b: k === 'week' || k === 'month' ? null : b[me], cur: 'USD' }; if (x.a || x.b) budgets[k] = x } }
  const { mirror, ...rest } = p
  return { ...rest, ...(mirror ? {} : { mirror: true as const }), budgets, names: { a: 'You', b: myName.trim().slice(0, 30) || 'Partner' }, buds: { a: d.buds[them], b: d.buds[me] }, purse: { a: d.purse[them], b: d.purse[me] }, apart: true, period: 'trip',
    expenses: p.expenses.map(e => ({ ...e, paid: side(e.paid) })), journal: p.journal.map(j => ({ ...j, who: side(j.who) })) }
}
/* Turn a phone that was set up as one person's into the other's, on the spot. `keep`: what's on days outside the trips was added by its new owner. */
export function switchSide(d: Data, myName: string, keep: boolean): Data {
  const me = sideOf(d), c = partnerCopy(d, me, myName); if (!keep) return c
  const mine = new Set(onlyMine(d, me)), only = <T extends { id: string }>(l: T[]) => l.filter(x => mine.has(x.id))
  return { ...c, items: [...c.items, ...only(d.items)], expenses: [...c.expenses, ...only(d.expenses).map(e => ({ ...e, paid: 'a' as const }))], journal: [...c.journal, ...only(d.journal).map(j => ({ ...j, who: 'a' as const }))], bookings: [...c.bookings, ...only(d.bookings)], trips: [...c.trips, ...only(d.trips)], labels: d.labels, dayLabels: d.dayLabels, done: d.done }
}
/* Open such a copy. A phone that already has its own things keeps them, and gets the trip, points and outfits added.
   A phone that was set up with the sender's own backup is put right first: what is the sender's comes off, and only what was added since stays. */
export function takeIn(was: Data, theirs: Data, left: string[] = []) {
  const notMine = new Set(left), given = new Set([...theirs.items, ...theirs.expenses].map(x => x.id)), have = [...was.items, ...was.expenses, ...was.journal, ...was.bookings]
  const wrong = have.some(x => notMine.has(x.id)) || sameSide(was, theirs) === false || (!was.apart && !was.mirror && have.some(x => given.has(x.id)))
  let mine = was
  if (wrong) {
    const off = new Set([...left, ...[...theirs.items, ...theirs.expenses, ...theirs.journal, ...theirs.bookings, ...theirs.trips].map(x => x.id)]), keep = <T extends { id: string }>(l: T[]) => l.filter(x => !off.has(x.id)), items = keep(was.items), h = theirs.purse.b
    const prizes = was.purse.a.prizes.filter(p => !h.prizes.some(z => z.id === p.id)), used = new Set(items.map(i => i.label))
    mine = { ...was, items, expenses: keep(was.expenses), journal: keep(was.journal), bookings: keep(was.bookings), trips: keep(was.trips), labels: was.labels.filter(l => used.has(l.id)), dayLabels: {}, budgets: {}, gone: [], done: Object.fromEntries(Object.entries(was.done).filter(([k]) => items.some(i => i.id === k.split(/[@#]/)[0]))),
      purse: { a: { ...was.purse.a, prizes, got: Object.fromEntries(Object.entries(was.purse.a.got).filter(([k]) => !(k in h.got))), wear: [] }, b: newPurse() } }
  }
  const kept = mine.items.length + mine.expenses.length + mine.journal.length + mine.bookings.length, own = kept + mine.trips.length + mine.purse.a.prizes.length > 0
  if (!own) return { data: { ...theirs }, own, wrong, kept }
  const add = <T extends { id: string }>(x: T[], y: T[]) => { const n = new Map(y.map(z => [z.id, z])); return [...x.map(z => n.get(z.id) || z), ...y.filter(z => !x.some(q => q.id === z.id))] }
  const m = merge(mine, theirs, false).data, untouched = wrong || !mine.purse.a.prizes.length
  return { own, wrong, kept, data: { ...m, items: add(mine.items, theirs.items), trips: add(mine.trips, theirs.trips), labels: add(mine.labels, theirs.labels), bookings: add(mine.bookings, theirs.bookings), dayLabels: { ...mine.dayLabels, ...theirs.dayLabels }, done: { ...theirs.done, ...mine.done },
    budgets: { ...theirs.budgets, ...mine.budgets }, names: { a: 'You', b: wrong || ['', 'partner', 'girlfriend'].includes(mine.names.b.trim().toLowerCase()) ? theirs.names.b : mine.names.b }, // a nickname already given here stays
    buds: { a: untouched ? theirs.buds.a : mine.buds.a, b: theirs.buds.b }, apart: true as const, ...(theirs.mirror ? { mirror: true as const } : {}),
    purse: { a: { ...m.purse.a, wear: untouched ? theirs.purse.a.wear : mine.purse.a.wear }, b: { ...m.purse.b, wear: theirs.purse.b.wear } } } as Data }
}

/* Add the expenses and journal entries in someone's file to mine, matching by id so nothing is added twice.
   What either of us deleted stays deleted. Plans, bookings, budgets, names and rates stay as they are here. */
export function merge(mine: Data, theirs: Data, flip: boolean) {
  const side = (w: 'a' | 'b'): 'a' | 'b' => flip ? (w === 'a' ? 'b' : 'a') : w
  const mineGone = new Set(mine.gone), theirGone = new Set(theirs.gone)
  const isNew = (list: { id: string }[]) => { const have = new Set(list.map(x => x.id)); return (x: { id: string }) => !have.has(x.id) && !mineGone.has(x.id) }
  const cats = [...mine.cats], swap: Record<string, string> = {}
  const expenses = theirs.expenses.filter(isNew(mine.expenses)).map(e => ({ ...e, paid: side(e.paid) }))
  for (const e of expenses) {
    if (!e.cat || e.settle || swap[e.cat] || cats.some(c => c.id === e.cat)) continue
    const t = theirs.cats.find(c => c.id === e.cat); if (!t) continue
    const twin = cats.find(c => c.name.trim().toLowerCase() === t.name.trim().toLowerCase())
    if (twin) swap[e.cat] = twin.id; else cats.push({ ...t, slot: freeSlot(cats) })
  }
  for (const e of expenses) if (e.cat && swap[e.cat]) e.cat = swap[e.cat]
  const journal = theirs.journal.filter(isNew(mine.journal)).map(j => ({ ...j, who: side(j.who) }))
  const removed = mine.expenses.filter(e => theirGone.has(e.id)), removedEntries = mine.journal.filter(j => theirGone.has(j.id))

  // An expense settled on the other phone takes on the rate it was settled at there.
  const other = new Map(theirs.expenses.map(e => [e.id, e]))
  let all: Exp[] = [...mine.expenses.map(e => { const t = other.get(e.id); return !e.fx && t?.fx ? { ...e, fx: t.fx, lockedBy: t.lockedBy } : e }), ...expenses]
  for (const e of removed) all = dropExpense(all, e.id)
  const settles = new Set(all.filter(e => e.settle).map(e => e.id))
  all = all.map(e => e.lockedBy && !settles.has(e.lockedBy) ? unlock(e) : e)

  const data: Data = { ...mine, cats, expenses: all, journal: [...mine.journal.filter(j => !theirGone.has(j.id)), ...journal], gone: [...new Set([...mine.gone, ...theirs.gone])].slice(-3000) }
  // Points and outfits: keep everything either phone knows about. What someone wears, and which animal they are, comes from their own phone.
  const ps = { a: theirs.purse[side('a')], b: theirs.purse[side('b')] }, was = JSON.stringify([mine.purse, mine.buds])
  data.purse = { a: joinPurse(mine.purse.a, ps.a), b: joinPurse(mine.purse.b, ps.b) }
  if (flip) { data.purse.b = { ...data.purse.b, wear: ps.b.wear }; data.buds = { ...mine.buds, b: theirs.buds.a }; data.apart = true }
  const points = JSON.stringify([data.purse, data.buds]) !== was
  const bothSettled = expenses.some(e => e.settle) && mine.expenses.some(e => e.settle && !other.has(e.id) && !theirGone.has(e.id))
  return { data, expenses, journal, removed, removedEntries, bothSettled, points, count: expenses.length + journal.length + removed.length + removedEntries.length + (points ? 1 : 0) }
}
