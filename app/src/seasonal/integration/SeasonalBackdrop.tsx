import { memo, useDeferredValue, useEffect, useMemo, useState } from 'react'
import { describe, overlaySVG } from '../source/art.mjs'
import './SeasonalBackdrop.css'

export interface SeasonalBackdropProps {
  /** Selected local YYYY-MM-DD, e.g. 2028-02-29. */
  date: string
  /** Directory containing the WebP paintings, relative to the current page. */
  assetBase?: string
  /** Omit to follow the app's root data-theme, then the device preference. */
  dark?: boolean
}

export const SeasonalBackdrop = memo(function SeasonalBackdrop({
  date: wanted, assetBase = './assets/seasons/', dark,
}: SeasonalBackdropProps) {
  const date = useDeferredValue(wanted) // the plans change first, then the picture behind them
  const { painting, theme } = describe(date)
  const folder = assetBase && !assetBase.endsWith('/') ? assetBase + '/' : assetBase
  const src = folder + painting + '.webp'
  const [on, setOn] = useState(false) // the app opens on a plain sky color, and the painting fades in right after
  useEffect(() => { const t = setTimeout(() => setOn(true), 60); return () => clearTimeout(t) }, [])
  const { svg, marks } = useMemo(() => { if (!on) return { svg: '', marks: '' }; const svg = overlaySVG(date); return { svg, marks: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) } }, [date, on])
  if (!on) return <div className="pp-season" aria-hidden="true" data-dark={dark} style={{ backgroundColor: theme.light }} />
  const layers = (
    <>
      <img alt="" decoding="async" src={src} />
      <img alt="" decoding="async" src={marks} />
    </>
  )
  return (
    <div className="pp-season" aria-hidden="true" data-dark={dark} style={{ backgroundColor: theme.light, ['--stamp-y' as string]: svg.match(/data-stamp="(\d+)"/)?.[1] }}>
      <img alt="" decoding="async" className="pp-season__bleed" src={src} />
      <div className="pp-season__page">
        {layers}
        <div className="pp-season__foot">{layers}</div>
      </div>
    </div>
  )
})
