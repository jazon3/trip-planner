import { memo, useDeferredValue, useEffect, useMemo, useState } from 'react'
import { describe, overlaySVG } from '../source/art.mjs'
import './SeasonalBackdrop.css'

export interface SeasonalBackdropProps {
  /** Selected local YYYY-MM-DD, e.g. 2028-02-29. */
  date: string
  /** Directory containing the WebP paintings, relative to the current page. */
  assetBase?: string
  /** Leave the day's stamp off, where there's no open sky to show it in. */
  stamp?: boolean
  /** Omit to follow the app's root data-theme, then the device preference. */
  dark?: boolean
}

export const SeasonalBackdrop = memo(function SeasonalBackdrop({
  date: wanted, assetBase = './assets/seasons/', stamp = true, dark,
}: SeasonalBackdropProps) {
  const date = useDeferredValue(wanted) // the plans change first, then the picture behind them
  const { painting, theme } = describe(date)
  const folder = assetBase && !assetBase.endsWith('/') ? assetBase + '/' : assetBase
  const src = folder + painting + '.webp'
  const [on, setOn] = useState(false) // the app opens on a plain sky color, and the painting fades in right after
  useEffect(() => { const t = setTimeout(() => setOn(true), 60); return () => clearTimeout(t) }, [])
  const { svg, marks } = useMemo(() => { if (!on) return { svg: '', marks: '' }; const svg = overlaySVG(date, { stamp }); return { svg, marks: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) } }, [date, on, stamp])
  if (!on) return <div className="pp-season" aria-hidden="true" data-dark={dark} style={{ backgroundColor: theme.light }} />
  const at = svg.match(/data-stamp="(\d+) (\d+)"/)
  const layers = (
    <>
      <img alt="" decoding="async" src={src} />
      <img alt="" decoding="async" src={marks} />
    </>
  )
  return (
    <div className="pp-season" aria-hidden="true" data-dark={dark} style={{ backgroundColor: theme.light, ['--stamp-x' as string]: at?.[1], ['--stamp-y' as string]: at?.[2] }}>
      <img alt="" decoding="async" className="pp-season__bleed" src={src} />
      <div className="pp-season__page">
        {layers}
        <div className="pp-season__foot">{layers}</div>
      </div>
    </div>
  )
})
