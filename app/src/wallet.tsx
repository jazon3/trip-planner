import { useState, type CSSProperties, type ReactNode } from 'react'
import type { Cat, Cur, Exp } from './store'
import { slotColor } from './store'
import { CategoryArt, ReceiptArt } from './money-art'

const glyphs = {
  add: 'M12 5v14M5 12h14',
  save: 'M4 13l5 5L20 6',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
  remove: 'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7',
  repeat: 'M6 7a8 8 0 1 1-1.7 8M6 2v6h6',
  next: 'm9 5 7 7-7 7',
  close: 'M6 6l12 12M18 6 6 18'
}
export function WalletIcon({ k, size = 20 }: { k: keyof typeof glyphs; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.15" strokeLinecap="round" strokeLinejoin="round"><path d={glyphs[k]} /></svg>
}

// The price stays in its original currency. Reject partial parses such as "12.3.4".
// A comma with one or two digits after it can be a decimal on phone keyboards.
export function expenseAmount(text: string) {
  const raw = text.trim()
  const local = /^\d*,\d{1,2}$/.test(raw) ? raw.replace(',', '.') : raw
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{0,2})?$|^\.\d{1,2}$/.test(local)) return 0
  const value = Number(local.replaceAll(',', ''))
  return Number.isSafeInteger(Math.round(value * 100)) ? value : 0
}

const signs = { USD: '$', CNY: '¥', HKD: 'HK$', MOP: 'MOP' }
export function PriceTicket({cur, label, amount, hint, change, children}: {
  cur: Cur; label: string; amount: string; hint: string
  change: (s: string) => void; children: ReactNode
}) {
  const invalid = !!amount.trim() && !expenseAmount(amount)
  return <div className="pp-ticket">
    {children}
    <div className="pp-price">
      <div>
        <label>
          <span className="vh">{label}</span>
          <span className="pp-amount"><b aria-hidden="true">{signs[cur]}</b>
            <input aria-invalid={invalid} aria-describedby="pp-conversion" className="amount" inputMode="decimal" autoComplete="off" placeholder="0.00" value={amount} onChange={e => change(e.target.value)} />
          </span>
        </label>
        <p id="pp-conversion" className={invalid ? 'pp-invalid' : ''} aria-live="polite">{invalid ? 'Use a positive amount with up to two decimal places.' : hint}</p>
      </div>
      <ReceiptArt size={81}/>
    </div>
  </div>
}

export function CategoryChoices({cats, value, select, edit}: {
  cats: Cat[]; value: string; select: (s: string) => void; edit: () => void
}) {
  return <div>
    <div className="pp-cats-title"><b>Category</b><button className="link" onClick={edit}>Edit categories</button></div>
    <div className="pp-categories" role="group" aria-label="Category">
      {cats.map(c => <button key={c.id} style={{'--cat':slotColor(c.slot)} as CSSProperties} aria-pressed={value === c.id} onClick={() => select(c.id)}>
        <CategoryArt name={c.name} size={33}/><span>{c.name || 'Unnamed'}</span>
        {value === c.id && <i><WalletIcon k="save" size={12}/></i>}
      </button>)}
    </div>
  </div>
}

export function Receipts({rows, info, shortDate, converted, original, open, remove}: {
  rows: Exp[]
  info: (e: Exp) => { category: string; color: string; detail: string }
  shortDate: (iso: string) => string
  converted: (e: Exp) => string
  original: (e: Exp) => string
  open: (e: Exp) => void
  remove: (e: Exp) => void
}) {
  const [query, setQuery] = useState('')
  const [finding, setFinding] = useState(false)
  const needle = query.trim().toLocaleLowerCase()
  const groups = new Map<string, Exp[]>()
  for (const e of rows) {
    if (needle && ![e.title, info(e).category, e.cur, e.date, shortDate(e.date)].some(x => x.toLocaleLowerCase().includes(needle))) continue
    if (!groups.has(e.date)) groups.set(e.date, [])
    groups.get(e.date)!.push(e)
  }
  if (!rows.length) return <div className="pp-empty"><ReceiptArt size={80}/><div><b>No expenses yet</b><p className="mute small">Add an expense to start your travel log.</p></div></div>
  return <section className="pp-list" aria-label="Expense history">
    <div className="pp-find">
      {finding ? <input type="search" autoFocus aria-label="Find an expense" placeholder="Search by name, category or currency" value={query} onChange={e=>setQuery(e.target.value)}/> : <h2 className="plain">Expenses</h2>}
      <button aria-label={finding ? 'Close search' : 'Find an expense'} onClick={() => { setQuery(''); setFinding(!finding) }}><WalletIcon k={finding ? 'close' : 'search'} size={18}/></button>
    </div>
    {!groups.size && <p className="mute" role="status">No matching expenses in this period.</p>}
    {[...groups.keys()].sort().reverse().map(date => <div key={date} className="pp-group">
      <h3 className="date-h">{shortDate(date)} {date.slice(0,4)}</h3>
      {groups.get(date)!.slice().reverse().map(e => {
        const { category, color, detail } = info(e)
        return <div key={e.id} className="pp-row">
          <button disabled={e.settle} onClick={() => open(e)} className="pp-line">
            <span className="pp-symbol" style={{'--cat':color} as CSSProperties}><CategoryArt name={category} size={31}/></span>
            <span className="grow"><b>{e.settle ? 'Settled up' : e.title}</b><span className="mute">{detail}</span>{e.oneOff && <span className="one-tag">One-off</span>}</span>
            <span className="num-col"><b className="num">{converted(e)}</b>{e.cur !== 'USD' && <span className="mute num">{original(e)}</span>}</span>
          </button>
          <button className="pp-trash" aria-label={`Delete ${e.title}`} onClick={() => remove(e)}><WalletIcon k="remove" size={17}/></button>
        </div>
      })}
    </div>)}
  </section>
}
