// Public API of art.mjs. Date strings are local calendar dates in YYYY-MM-DD format.
export type Holiday =
  | 'newyear' | 'valentines' | 'lunar' | 'lantern' | 'qingming' | 'easter'
  | 'earth' | 'mother' | 'dragon' | 'father' | 'handover' | 'qixi'
  | 'midautumn' | 'national' | 'chungyeung' | 'halloween' | 'solstice'
  | 'eve' | 'christmas' | 'boxing' | 'countdown' | 'leap'

export type MonthTheme = {
  id: string
  month: string
  title: string
  accent: string
  light: string
  color: string
  motif: string
}
export type DayArt = {
  date: string
  year: number
  month: number
  day: number
  theme: MonthTheme
  painting: string
  holidays: Holiday[]
  names: string[]
  souvenir: string
  object: number
  accent: string
  seed: number
}
export type OverlayOptions = {
  stamp?: boolean
  celebrate?: boolean
  drift?: boolean
  painted?: boolean
}
export const months: readonly MonthTheme[]
export const dailyNames: readonly string[]
export const holidayNames: Readonly<Record<Holiday, string>>
export const holidayPaintings: Readonly<Partial<Record<Holiday, string>>>
export function holidaysFor(iso: string): Holiday[]
export function describe(date: string): DayArt
export function overlaySVG(iso: string, options?: OverlayOptions): string
export function stampSVG(date: string): string
export function holidaySVG(key: Holiday): string
