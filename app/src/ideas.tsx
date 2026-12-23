import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { NotebookArt, SkyArt } from './idea-art'
import { IdeaSticker, stickerFor } from './idea-stickers'
import type { Item, Label } from './store'

const paths = {
  write: 'M4 16 16.8 3.2a2 2 0 0 1 2.8 0l1.2 1.2a2 2 0 0 1 0 2.8L8 20l-5 1zM15 5l4 4M4 16l4 4',
  plus: 'M5 12h14M12 5v14', tick: 'm5 12 5 5 9-10', close: 'm6 6 12 12m0-12L6 18',
  find: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0zm-2 5 6 6',
  filter: 'M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0m6 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  calendar: 'M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3ZM3 10h18M8 3v4m8-4v4m-6 8.5h4m-2-2v4',
  flag: 'M5 21V4q3-2 7 0t7 0v10q-3 2-7 0t-7 0',
  down: 'm6 9 6 6 6-6', list: 'm3 6 2 2 3-4m-5 12 2 2 3-4M12 7h9m-9 10h9'
}

export function IdeaIcon({ k, size = 19 }: { k: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={paths[k]} /></svg>
}

// undefined follows the current suggestion. An explicit null keeps an idea unlabelled.
export type Jot = { text: string; label?: string | null; note: string; steps: string; high: boolean }
export const blankJot: Jot = { text: '', note: '', steps: '', high: false }

export function IdeaEntry({ plan, draft, change, labels, suggested, save }: {
  plan?: boolean; draft: Jot; change: (d: Jot) => void; labels: Label[]; suggested: string | null
  save: (label: string | null) => void
}) {
  const [more, setMore] = useState(false)
  const set = (v: Partial<Jot>) => change({ ...draft, ...v })
  const label = labels.find(l => l.id === (draft.label === undefined ? suggested : draft.label))
  const auto = labels.find(l => l.id === suggested)
  const title = draft.text.trim(), hasDetails = !!(draft.steps.trim() || draft.note.trim() || draft.high)
  const id = plan ? 'idea' : 'newidea'
  const submit = <button className="btn primary jot-save" disabled={!title}>{plan ? 'Add' : 'Save'}</button>
  return <form className={'jot' + (plan ? ' jot-day' : ' jot-book')} onSubmit={e => {
    e.preventDefault()
    if (!title) return
    save(label?.id || null)
    setMore(false)
  }}>
    {!plan && <div className="jot-cover">
      <div><h2>Idea notebook</h2><p>Save now. Pick a day later.</p></div>
      <NotebookArt size={112} />
    </div>}
    <div className="jot-line">
      <div className="jot-field">
        <span key={title ? stickerFor(title) : 'write'}>{title ? <IdeaSticker kind={stickerFor(title)} size={32} /> : <IdeaIcon k="write" />}</span>
        <label className="vh" htmlFor={id}>{plan ? 'New plan' : 'New idea'}</label>
        <input id={id} value={draft.text} placeholder={plan ? 'Type a new plan' : 'Add an idea'} maxLength={200}
          enterKeyHint="done" autoComplete="off" onChange={e => set({ text: e.target.value })} />
      </div>
      {!more && submit}
    </div>
    <div className="jot-tools">
      {!!labels.length && <label className="jot-label">
        <i style={{ background: label?.color || 'var(--mute)' }} />
        <select value={draft.label === undefined && !plan ? '@auto' : label?.id || ''} aria-label={plan ? 'Plan label' : 'Idea label'}
          onChange={e => set({ label: e.target.value === '@auto' ? undefined : e.target.value || null })}>
          {!plan && <option value="@auto">{auto ? `Auto · ${auto.tag}` : 'Auto label'}</option>}
          {labels.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
          <option value="">No label</option>
        </select>
        <IdeaIcon k="down" size={15} />
      </label>}
      <button type="button" className="jot-more" aria-expanded={more} aria-controls={id + '-extras'} onClick={() => setMore(!more)}>
        <IdeaIcon k={hasDetails ? 'tick' : 'list'} size={18} />{more ? 'Hide details' : 'Details'}
      </button>
    </div>
    <div className="jot-extras" id={id + '-extras'} hidden={!more}>
      <label>Notes<textarea value={draft.note} rows={2} maxLength={1000} placeholder="Opening hours, tickets, what to try…" onChange={e => set({ note: e.target.value })} /></label>
      <label>Checklist<textarea value={draft.steps} rows={2} placeholder="One step per line" onChange={e => set({ steps: e.target.value })} /></label>
      <div className="jot-tools">
        <button type="button" className="jot-flag" aria-pressed={draft.high} onClick={() => set({ high: !draft.high })}><IdeaIcon k="flag" size={17} /> High priority</button>
        {more && submit}
      </div>
    </div>
  </form>
}

export function IdeaSearch({ value, set, day = false, children }: {
  value: string; set: (value: string) => void; day?: boolean; children?: ReactNode
}) {
  const name = day ? 'Search saved ideas' : 'Search ideas and plans'
  return <div className="jot-search">
    <div className="jot-field"><span><IdeaIcon k="find" size={18} /></span>
      <input type="search" id={day ? 'pickidea' : 'findidea'} value={value} onChange={e => set(e.target.value)} placeholder={day ? name : 'Find ideas or plans'} aria-label={name} />
    </div>
    {children}
  </div>
}

export function IdeaSlip({ item, label, when, meta, open, plan, slot }: {
  item: Item; label: Label | null; when?: string; meta: ReactNode; open: () => void; plan?: () => void; slot?: string
}) {
  const how = [item.line, item.time].filter(Boolean).join(', ')
  return <div className={'jot-slip' + (slot ? ' jot-pick' : '')}>
    <button className="jot-body" onClick={open} aria-label={slot ? `Add ${item.text} to ${slot.toLowerCase()}` : undefined}>
      <span className="jot-sticker"><IdeaSticker kind={stickerFor(item.text)} /></span>
      <span className="grow">
        <span className="jot-name">{item.text}</span>
        {(label || when) && <span className="jot-where">{label && <><i style={{ background: label.color }} />{label.name}</>}{label && when && ' · '}{when}</span>}
        {how && <span className="mute small">{how}</span>}
        {item.note && <span className="mute small idea-note">{item.note}</span>}
        {meta}
      </span>
      {slot && <span className="jot-plus"><IdeaIcon k="plus" /></span>}
    </button>
    {plan && <button className="jot-plan" aria-label={`Put ${item.text} on a day`} onClick={plan}>
      <IdeaIcon k="calendar" size={21} />Plan
    </button>}
  </div>
}

// Bring the selected date into the strip without moving the drawer or the page.
export function TripStrip({ date, name, children }: { date: string; name: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const strip = ref.current, day = strip?.querySelector<HTMLButtonElement>('[aria-pressed=true]')
    if (strip && day) strip.scrollLeft = day.offsetLeft - (strip.clientWidth - day.clientWidth) / 2
  }, [date])
  return <div ref={ref} className="days-pick jot-days" role="group" aria-label={`Days in ${name}`}>{children}</div>
}

export function SlotPicker({ slots, items, value, change }: {
  slots: [string, string][]; items?: Item[]; value: string; change: (key: string) => void
}) {
  const here = items?.filter(i => i.slot === value) || []
  return <div className="jot-times">
    <div className="jot-skies" role="group" aria-label="When in the day">
      {slots.map(([key, name]) => {
        const n = items?.filter(i => i.slot === key).length
        return <button key={key} className={'jot-' + key} aria-pressed={value === key} onClick={() => change(key)}>
          <SkyArt slot={key} size={84} />
          <strong>{name}</strong>
          {n !== undefined && <span>{n ? n + (n === 1 ? ' plan' : ' plans') : 'Free'}</span>}
          {key === value && <i><IdeaIcon k="tick" size={15} /></i>}
        </button>
      })}
    </div>
    {here.length === 1 && <p className="jot-there"><b>Already planned</b> {here[0].text}</p>}
    {here.length > 1 && <details className="jot-there" key={value}>
      <summary>See {here.length} plans already here</summary>
      {here.map(i => <p key={i.id}>{i.text}</p>)}
    </details>}
  </div>
}
