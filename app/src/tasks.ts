/* What a plan can carry besides its name: a checklist, a repeat, reminders, a priority and tags.
   A plan that repeats on dates is saved once. Each day it falls on gets its own copy, made on the fly, with the id
   "<plan>@<date>", so ticking one day's copy (or its steps, "<copy>#<step>") says nothing about the others. */
import { addD, pd, type Alert, type Item, type Repeat } from './store'

const WDS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], BY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'], MS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const p2 = (n: number) => String(n).padStart(2, '0')
export const apart = (a: string, b: string) => Math.round((+pd(b) - +pd(a)) / 864e5)
const monthEnd = (y: number, m: number) => new Date(y, m + 1, 0).getDate()
const nth = (n: number) => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th')
const daysOf = (i: Item) => i.rep!.days?.length ? i.rep!.days : [pd(i.date!).getDay()]

/* True for a plan with a copy on each of its dates. One that counts from when it was last done has a single live copy instead. */
export const runs = (i: Item) => !!(i.date && i.rep && i.rep.from === 'date')

export function occursOn(i: Item, x: string): boolean {
  const r = i.rep, start = i.date
  if (!r || !start || x < start || (r.until && x > r.until) || r.skip?.includes(x)) return false
  if (r.unit === 'day') return apart(start, x) % r.every === 0
  if (r.unit === 'week') { const sun = (y: string) => addD(y, -pd(y).getDay()); return daysOf(i).includes(pd(x).getDay()) && apart(sun(start), sun(x)) / 7 % r.every === 0 }
  const a = pd(start), b = pd(x), months = (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth()
  return months % r.every === 0 && b.getDate() === Math.min(a.getDate(), monthEnd(b.getFullYear(), b.getMonth())) // the 31st becomes the last day of a shorter month
}
export function nextRun(i: Item, from: string): string | null {
  let x = from > i.date! ? from : i.date!
  for (let n = 0; n < 1500; n++, x = addD(x, 1)) { if (i.rep!.until && x > i.rep!.until) return null; if (occursOn(i, x)) return x }
  return null
}
export const copyOn = (i: Item, x: string): Item => ({ ...i, id: `${i.id}@${x}`, date: x, slot: i.rep?.at?.[x] || i.slot, of: i.id })
export const itemsOn = (items: Item[], x: string, today: string, done: Record<string, boolean>): Item[] => items.flatMap(i =>
  !i.date ? [] : runs(i) ? (occursOn(i, x) ? [copyOn(i, x)] : [])
    : i.rep && i.date < today && !done[i.id] ? (x === today ? [i] : []) // "every 3 days after it's done" waits on today until it is
      : i.date === x ? [i] : [])
/* The next date for a plan that counts from when it was last done. */
export function afterDone(i: Item, x: string): string | null {
  const r = i.rep!; let y: string
  if (r.unit === 'month') { const a = pd(x), m = a.getMonth() + r.every, yy = a.getFullYear() + Math.floor(m / 12), mm = m % 12; y = `${yy}-${p2(mm + 1)}-${p2(Math.min(a.getDate(), monthEnd(yy, mm)))}` }
  else y = addD(x, r.every * (r.unit === 'week' ? 7 : 1))
  return r.until && y > r.until ? null : y
}
/* Move ticks (a plan's own and its steps') from one id to another. */
export function rekey(done: Record<string, boolean>, from: string, to: string) {
  const out: Record<string, boolean> = {}
  for (const k in done) out[k === from ? to : k.startsWith(from + '#') ? to + k.slice(from.length) : k] = done[k]
  return out
}

export function ruleText(i: Item, brief = false): string {
  const r = i.rep; if (!r || !i.date) return ''
  const n = r.every, unit = (x: string) => n === 1 ? `Every ${x}` : `Every ${n} ${x}s`, end = r.until && !brief ? `, until ${pd(r.until).getDate()} ${MS[pd(r.until).getMonth()]}` : ''
  if (r.from === 'done') return `${n} ${r.unit}${n === 1 ? '' : 's'} after it’s done${end}`
  if (r.unit === 'day') return unit('day') + end
  if (r.unit === 'month') return `${unit('month')} on the ${nth(pd(i.date).getDate())}${end}`
  const ds = [...daysOf(i)].sort((a, b) => (a + 6) % 7 - (b + 6) % 7), key = [...ds].sort().join('')
  const names = key === '0123456' ? 'day' : key === '12345' ? 'weekday' : key === '06' ? 'weekend' : ds.map(d => WDS[d]).join(', ')
  return (n === 1 ? `Every ${names}` : `Every ${n} weeks on ${names === 'day' ? 'every day' : names === 'weekday' ? 'weekdays' : names === 'weekend' ? 'the weekend' : names}`) + end
}

/* ---------- reminders ---------- */
export const clock = (at: string) => { const [h, m] = at.split(':').map(Number); return new Date(2000, 0, 1, h, m).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) }
export const alertText = (a: Alert) => `${a.days === 0 ? 'That day' : a.days === 1 ? 'The day before' : a.days % 7 === 0 ? `${a.days / 7} week${a.days === 7 ? '' : 's'} before` : `${a.days} days before`} at ${clock(a.at)}`
const fires = (a: Alert, x: string) => { const d = pd(addD(x, -a.days)), [h, m] = a.at.split(':').map(Number); d.setHours(h, m, 0, 0); return +d }
export type Due = { key: string; item: Item; alert: Alert; at: number }
/* Every reminder for plans from today on: `due` have gone off and still matter, `next` is when the soonest other one will. */
export function reminders(items: Item[], done: Record<string, boolean>, today: string, now: number, seen: Record<string, string>): { due: Due[]; next: number | null } {
  const with_ = items.filter(i => i.date && i.alerts?.length), due: Due[] = []; let next: number | null = null
  if (!with_.length) return { due, next }
  const far = Math.max(...with_.flatMap(i => i.alerts!.map(a => a.days))) + 1
  for (let n = 0, x = today; n <= far; n++, x = addD(x, 1)) for (const item of itemsOn(with_, x, today, done)) {
    if (done[item.id]) continue
    let last: Due | null = null // only the latest one that has gone off: "a week before" is noise once "the day before" has, seen or not
    for (const alert of item.alerts!) { const at = fires(alert, item.date!); if (at > now) { if (next === null || at < next) next = at } else if (!last || at > last.at) last = { key: `${item.id}|${alert.days}|${alert.at}|${item.date}`, item, alert, at } }
    if (last && !seen[last.key]) due.push(last)
  }
  return { due: due.sort((a, b) => a.item.date!.localeCompare(b.item.date!) || a.at - b.at), next }
}

/* ---------- calendar file ----------
   One event per reminder, at the moment it should ring, so it still shows at the right time in a calendar app that drops alarms.
   Times have no time zone on purpose: 9:00 means 9:00 wherever you are. */
const esc = (t: string) => t.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/[,;]/g, c => '\\' + c)
const fold = (l: string) => { const out: string[] = []; let cur = '', size = 0; for (const ch of l) { const b = new TextEncoder().encode(ch).length; if (size + b > 73) { out.push(cur); cur = ' '; size = 1 } cur += ch; size += b } return [...out, cur].join('\r\n') }
const day = (x: string) => x.replace(/-/g, '')
export function calendarFile(items: Item[], today: string, now = new Date()): string {
  const stamp = now.toISOString().replace(/[-:]|\.\d+/g, ''), out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Trip Planner//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH']
  for (const i of items) for (const a of i.alerts || []) {
    const k = a.days, time = `T${a.at.replace(':', '')}00`, name = i.text + (k === 0 ? '' : k === 1 ? ' (tomorrow)' : ` (in ${k} days)`)
    const about = [ruleText(i), ...(i.steps || []).map(x => '- ' + x.text), i.line && 'Getting there: ' + i.line, i.note].filter(Boolean).join('\n')
    const add = (x: string, uid: string, more: string[] = []) => out.push('BEGIN:VEVENT', `UID:${uid}@trip-planner`, `DTSTAMP:${stamp}`, `DTSTART:${day(addD(x, -k))}${time}`, 'DURATION:PT15M', ...more, 'SUMMARY:' + esc(name), ...(about ? ['DESCRIPTION:' + esc(about)] : []), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(name), 'TRIGGER:PT0S', 'END:VALARM', 'END:VEVENT')
    const id = `${i.id}-${k}-${a.at.replace(':', '')}`
    if (!runs(i)) { if (i.date) add(i.date < today && i.rep ? today : i.date, id); continue }
    const r = i.rep!, first = nextRun(i, today); if (!first) continue
    const dom = pd(i.date!).getDate(), simple = r.unit !== 'month' || (k === 0 && dom <= 28)
    if (simple) {
      const back = (d: number) => BY[(d - k % 7 + 7) % 7]
      const rule = r.unit === 'day' ? 'FREQ=DAILY' : r.unit === 'week' ? `FREQ=WEEKLY;WKST=${back(0)};BYDAY=${daysOf(i).map(back).join(',')}` : `FREQ=MONTHLY;BYMONTHDAY=${dom}`
      const skips = (r.skip || []).filter(x => x > first).map(x => `EXDATE:${day(addD(x, -k))}${time}`)
      add(first, id, [`RRULE:${rule};INTERVAL=${r.every}${r.until ? `;UNTIL=${day(addD(r.until, -k))}T235959` : ''}`, ...skips])
    } else for (let x: string | null = first, n = 0; x && n < 12; n++, x = nextRun(i, addD(x, 1))) add(x, `${id}-${day(x)}`) // month ends: calendar apps disagree on those, so spell out the next 12
  }
  return [...out, 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n'
}

/* ---------- reading saved data ---------- */
const isDay = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(+pd(v))
export const tidyTag = (t: string) => t.replace(/[#,|]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 24)
export function extras(i: any, dated: boolean, newId: () => string): Partial<Item> {
  const out: Partial<Item> = {}, list = (v: unknown): any[] => Array.isArray(v) ? v : []
  const steps = list(i.steps).filter(x => x && typeof x.text === 'string' && x.text.trim()).slice(0, 100).map(x => ({ id: typeof x.id === 'string' && /^[\w-]{1,40}$/.test(x.id) ? x.id : newId(), text: x.text.slice(0, 200) }))
  if (steps.length) out.steps = steps
  if ([1, 2, 3].includes(i.pri)) out.pri = i.pri
  const tags = list(i.tags).filter(t => typeof t === 'string').map(tidyTag).filter((t, n, all) => t && all.findIndex(x => x.toLowerCase() === t.toLowerCase()) === n).slice(0, 10)
  if (tags.length) out.tags = tags
  const alerts = list(i.alerts).filter(a => a && Number.isInteger(a.days) && a.days >= 0 && a.days <= 60 && /^([01]\d|2[0-3]):[0-5]\d$/.test(a.at)).slice(0, 8).map(a => ({ days: a.days, at: a.at }))
  if (alerts.length) out.alerts = alerts
  if (typeof i.src === 'string' && /^[\w-]{1,40}$/.test(i.src)) out.src = i.src
  const r = i.rep
  if (dated && r && ['day', 'week', 'month'].includes(r.unit) && Number.isInteger(r.every) && r.every >= 1 && r.every <= 365) {
    const rep: Repeat = { every: r.every, unit: r.unit, from: r.from === 'done' ? 'done' : 'date' }
    const days = [...new Set(list(r.days).filter(d => Number.isInteger(d) && d >= 0 && d <= 6))]; if (days.length && r.unit === 'week') rep.days = days
    if (isDay(r.until)) rep.until = r.until
    const skip = list(r.skip).filter(isDay).slice(0, 1000); if (skip.length) rep.skip = skip
    const at = Object.fromEntries(Object.entries(r.at || {}).filter(([k, v]) => isDay(k) && ['am', 'pm', 'eve'].includes(v as string))) as Record<string, string>; if (Object.keys(at).length) rep.at = at
    out.rep = rep
  }
  return out
}
