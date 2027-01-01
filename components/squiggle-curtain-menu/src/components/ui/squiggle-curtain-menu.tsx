"use client"
import * as React from "react"

/** Any subset of the Lemon Pop palette. Accepts CSS colors and variables. */
export type WavePalette = {
  left?: string
  right?: string
  highlight?: string
  line?: string
  cream?: string
  hot?: string
  gold?: string
  cool?: string
  blue?: string
  blush?: string
}

export type CurtainLink = {
  label: string
  href?: string
  current?: boolean
  onSelect?: () => void
}
export type SquiggleCurtainMenuProps = {
  items: readonly CurtainLink[]
  /** The page behind the menu. */
  children?: React.ReactNode
  brand?: React.ReactNode
  details?: React.ReactNode
  footer?: React.ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Override the default accessible labels for translation. */
  labels?: { open?: string; close?: string; navigation?: string }
  /** Shared palette. left is the page and right is the curtain. */
  palette?: WavePalette
  /** Closed page background and text color. */
  pageBackground?: string
  pageForeground?: string
  /** Open menu background, link text and active link/underline. */
  surface?: string
  foreground?: string
  highlight?: string
  /** Closed button background and icon. */
  triggerColor?: string
  triggerInk?: string
  speed?: number
  motion?: "auto" | "full" | "reduced"
  className?: string
  style?: React.CSSProperties
}

function useQuiet(motion: SquiggleCurtainMenuProps["motion"]) {
  const [reduce, setReduce] = React.useState(false)
  React.useEffect(() => {
    if (motion !== "auto") return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduce(mq.matches)
    sync()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [motion])
  return motion === "reduced" || (motion === "auto" && reduce)
}

// Sample a downward sweep. Both ends lead the middle during opening.
function curtainPath(
  progress: number,
  w: number,
  h: number,
  amplitude: number,
  period: number,
  bow: number,
) {
  const base = (h + 2 * amplitude) * progress - amplitude
  const bend = h * bow * (1 - progress)
  const segments = Math.min(240, Math.max(48, Math.ceil(w / 8)))
  let d = "M0 0"
  for (let j = 0; j <= segments; j++) {
    const x = (w * j) / segments
    const y =
      base -
      bend * Math.sin((Math.PI * j) / segments) +
      0.5 * amplitude * Math.sin(Math.PI * (x / period + 0.5 - progress))
    d += "L" + x.toFixed(2) + " " + y.toFixed(2)
  }
  return d + "H" + w + "V0Z"
}

function Curtain({ open, quiet, speed }: { open: boolean; quiet: boolean; speed: number }) {
  const path = React.useRef<SVGPathElement>(null)
  const value = React.useRef(open ? 1 : 0)
  const [initiallyOpen] = React.useState(open)
  const wave = React.useRef({ height: 140, period: 320, bow: 0.6 })
  React.useEffect(() => {
    const el = path.current
    if (!el) return
    const target = Number(open)
    const from = value.current
    const svg = el.ownerSVGElement!
    const finish = () => {
      value.current = target
      svg.style.background = open ? "currentColor" : ""
      el.removeAttribute("d")
    }
    if (quiet || from === target) {
      finish()
      return
    }
    svg.style.background = ""
    let { width: w, height: h } = svg.getBoundingClientRect()
    if (!from && open) {
      const height = Math.min(h * 0.26, 100 + Math.random() * 100)
      wave.current = { height, period: height * (1 + Math.random() * 5), bow: 0.6 }
    } else if (from === 1) wave.current.bow = 0.2
    const { height, period, bow } = wave.current
    const started = performance.now()
    const duration = (open ? 750 : 975) / speed
    let id = 0
    const draw = () =>
      el.setAttribute("d", curtainPath(value.current, w, h, height, Math.max(1, period), bow))
    const tick = (time: number) => {
      const t = Math.max(0, Math.min(1, (time - started) / duration))
      value.current = from + (target - from) * (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2)
      if (t >= 1) {
        finish()
        resize.disconnect()
        return
      }
      draw()
      id = requestAnimationFrame(tick)
    }
    const resize = new ResizeObserver(([entry]) => {
      w = entry.contentRect.width
      h = entry.contentRect.height
      draw()
    })
    resize.observe(svg)
    tick(started)
    return () => {
      cancelAnimationFrame(id)
      resize.disconnect()
    }
  }, [open, quiet, speed])
  return (
    <svg
      className="sc-wave"
      aria-hidden="true"
      style={{ background: initiallyOpen ? "currentColor" : undefined }}
    >
      <path ref={path} />
    </svg>
  )
}

function Trail({ active, quiet, speed }: { active: boolean; quiet: boolean; speed: number }) {
  const line = React.useRef<SVGPathElement>(null)
  const loc = React.useRef({ x: 0, y: 0, alpha: 0 })
  React.useEffect(() => {
    const path = line.current
    if (!path || (!active && loc.current.alpha === 0)) return
    const svg = path.ownerSVGElement!
    let w = svg.getBoundingClientRect().width
    const offset = (Math.random() - 0.5) * 200
    const from = active ? { x: w + 400, y: offset, alpha: 0 } : loc.current
    const duration = (active ? 1000 : 700) / speed
    const start = performance.now()
    let id = 0
    const paint = () => {
      const { x, y, alpha } = loc.current
      let d = ""
      for (let i = 0, n = Math.max(4, Math.ceil(w / 4)); i <= n; i++) {
        const t = i / n
        const dy =
          y * (1 + (active ? 0.5 : -0.48) * t) + 1.85 * Math.sin((2 * Math.PI * t * w) / 34)
        d += (i ? "L" : "M") + (x + t * w).toFixed(1) + " " + dy.toFixed(1)
      }
      path.style.opacity = String(alpha)
      path.setAttribute("d", d)
    }
    const tick = (time: number) => {
      const t = quiet ? 1 : Math.min(1, Math.max(0, (time - start) / duration))
      const f = 1 - (1 - t) ** 4
      const x = from.x * (1 - f) + (active ? 0 : -300) * f
      loc.current = {
        x,
        y: active
          ? from.y * (Math.max(0, x - w) / Math.max(1, from.x - w)) ** 2
          : from.y * (1 - f) + (offset - 24) * f,
        alpha: from.alpha * (1 - f) + Number(active) * f,
      }
      paint()
      if (t < 1) id = requestAnimationFrame(tick)
    }
    const resize = new ResizeObserver(([entry]) => {
      w = entry.contentRect.width
      paint()
    })
    resize.observe(svg)
    tick(start)
    return () => {
      cancelAnimationFrame(id)
      resize.disconnect()
    }
  }, [active, speed, quiet])
  return (
    <svg aria-hidden="true" className="sc-swoop">
      <path ref={line} opacity="0" />
    </svg>
  )
}

function MenuItem({
  item,
  close,
  quiet,
  speed,
}: {
  item: CurtainLink
  close: () => void
  quiet: boolean
  speed: number
}) {
  const [hover, setHover] = React.useState(false)
  const [focus, setFocus] = React.useState(false)
  const active = hover || focus || !!item.current
  const events = {
    onPointerEnter: (event: React.PointerEvent) => {
      if (event.pointerType !== "touch") setHover(true)
    },
    onPointerDown: () => setHover(true),
    onPointerLeave: () => setHover(false),
    onFocus: (e: React.FocusEvent<HTMLElement>) =>
      setFocus(e.currentTarget.matches(":focus-visible")),
    onBlur: () => setFocus(false),
    onClick: () => {
      setHover(false)
      item.onSelect?.()
      close()
    },
  }
  const content = (
    <span>
      {item.label}
      <Trail active={active} speed={speed} quiet={quiet} />
    </span>
  )
  return item.href ? (
    <a
      className="sc-item"
      data-active={active}
      aria-current={item.current ? "page" : undefined}
      href={item.href}
      {...events}
    >
      {content}
    </a>
  ) : (
    <button
      className="sc-item"
      data-active={active}
      aria-current={item.current ? "page" : undefined}
      type="button"
      {...events}
    >
      {content}
    </button>
  )
}

/** Contained page navigation with a liquid curtain and ink trails. */
export function SquiggleCurtainMenu({
  items,
  children,
  brand,
  details,
  footer,
  open: controlled,
  defaultOpen = false,
  onOpenChange,
  labels,
  palette = {},
  pageBackground = palette.left ?? "var(--color-wave-left, #ffefa4)",
  pageForeground = palette.line ?? "var(--color-wave-line, #181738)",
  surface = palette.right ?? "var(--color-wave-right, #3346cf)",
  foreground = palette.cream ?? "var(--color-wave-cream, #fff9e8)",
  highlight = palette.highlight ?? "var(--color-wave-highlight, #fff28c)",
  triggerColor = surface,
  triggerInk = pageBackground,
  speed = 1,
  motion = "auto",
  className = "",
  style,
}: SquiggleCurtainMenuProps) {
  const [internal, set] = React.useState(defaultOpen)
  const open = controlled ?? internal
  const [over, hover] = React.useState<boolean | null>(null)
  const quiet = useQuiet(motion)
  const button = React.useRef<HTMLButtonElement>(null)
  const id = React.useId()
  const rate = Number.isFinite(speed) ? Math.max(0.25, Math.min(3, speed)) : 1
  const change = (next: boolean) => {
    if (controlled === undefined) set(next)
    onOpenChange?.(next)
    if (!next) button.current?.focus({ preventScroll: true })
  }
  const colors = {
    background: pageBackground,
    color: pageForeground,
    "--art-line": palette.line ?? "var(--color-wave-line, #181738)",
    "--art-cream": palette.cream ?? "var(--color-wave-cream, #fff9e8)",
    "--art-hot": palette.hot ?? "var(--color-wave-hot, #ff5639)",
    "--art-gold": palette.gold ?? "var(--color-wave-gold, #ffbb21)",
    "--art-cool": palette.cool ?? "var(--color-wave-cool, #45dac0)",
    "--art-blue": palette.blue ?? "var(--color-wave-blue, #6176ff)",
    "--art-blush": palette.blush ?? "var(--color-wave-blush, #ffab99)",
    "--sc-bg": surface,
    "--sc-fg": foreground,
    "--sc-hi": highlight,
    "--sc-button": triggerColor,
    "--sc-mark": triggerInk,
    "--sc-time": 1 / rate,
  } as React.CSSProperties
  return (
    <div
      className={"sc-menu " + className}
      style={{ ...colors, ...style }}
      data-open={open}
      data-quiet={quiet}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.preventDefault()
          change(false)
        }
      }}
    >
      <style>{menuStyles}</style>
      <div className="sc-page" inert={open}>
        {children}
      </div>
      <Curtain open={open} speed={rate} quiet={quiet} />
      <div className="sc-brand" aria-hidden={open} inert={open}>
        {brand}
      </div>
      <button
        className="sc-trigger"
        ref={button}
        type="button"
        aria-controls={id}
        aria-expanded={open}
        aria-label={open ? (labels?.close ?? "Close menu") : (labels?.open ?? "Open menu")}
        data-over={over === null ? undefined : over}
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch") hover(true)
        }}
        onPointerLeave={() => hover(false)}
        onClick={() => change(!open)}
      >
        <span className="sc-disk" />
        <svg key={String(open)} width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          {[0, 1].map((i) => (
            <g
              key={i}
              className={"sc-stroke sc-stroke-" + i}
              transform={
                open
                  ? "rotate(" + (i ? -45 : 45) + " 15 15)"
                  : "translate(0 " + (i ? 3 : -3) + ")"
              }
            >
              <path className="sc-base" d="M7 15H23" />
              <path className="sc-ink" d="M7 15Q11 16 15 14.5T23 15" />
            </g>
          ))}
        </svg>
      </button>
      <nav
        className="sc-layer"
        id={id}
        aria-label={labels?.navigation ?? "Main navigation"}
        inert={!open}
        aria-hidden={!open}
      >
        <div className="sc-logo">{brand}</div>
        <div className="sc-details">{details}</div>
        <div className="sc-links">
          {items.map((item, index) => (
            <MenuItem
              key={index}
              item={item}
              close={() => change(false)}
              quiet={quiet}
              speed={rate}
            />
          ))}
        </div>
        {footer && <div className="sc-footer">{footer}</div>}
      </nav>
    </div>
  )
}
export default SquiggleCurtainMenu

const menuStyles = `
.sc-menu {
 --surface:var(--sc-bg,var(--color-foreground,CanvasText));
 --highlight:var(--sc-hi,var(--color-background,Canvas));
 --text:var(--sc-fg,color-mix(in srgb,var(--highlight) 78%,var(--surface)));
 position:relative;isolation:isolate;overflow:hidden;width:100%;height:100svh;min-height:270px;container:curtain / size
}
.sc-menu *{box-sizing:border-box}
.sc-menu .sc-wave,.sc-menu .sc-layer,.sc-menu .sc-page{position:absolute;inset:0;width:100%;height:100%}
.sc-menu .sc-page{overflow:auto}
.sc-menu .sc-wave{fill:currentColor;color:var(--surface);pointer-events:none}
.sc-menu .sc-brand,.sc-menu .sc-logo{position:absolute;left:8%;top:30px;transform:translateY(-50%);display:flex;align-items:center;font-size:clamp(14px,4.05cqw,18px)}
.sc-menu .sc-brand{transition:opacity calc(.5s * var(--sc-time)) ease-out calc(.2s * var(--sc-time))}
.sc-menu[data-open=true] .sc-brand{opacity:0;transition:opacity calc(.2s * var(--sc-time)) ease-out}
.sc-menu .sc-trigger{appearance:none;position:absolute;z-index:3;top:8px;right:calc(8% - 7px);width:44px;height:44px;padding:0;display:grid;place-items:center;cursor:pointer;border:none;border-radius:50%;background:transparent;outline-offset:2px;color:var(--sc-mark,var(--color-background,Canvas))}
.sc-menu .sc-disk{position:absolute;inset:7px;border-radius:50%;background:var(--sc-button,var(--color-foreground,CanvasText));transition:transform calc(.5s * var(--sc-time)) cubic-bezier(.333,1.567,.667,1),background-color calc(.1s * var(--sc-time))}
.sc-menu[data-open=true] .sc-disk{background:var(--highlight);transition-duration:calc(.2s * var(--sc-time))}
.sc-menu[data-open=true] .sc-trigger{color:var(--surface)}
.sc-menu .sc-trigger:focus-visible{outline:2px dashed var(--sc-button,CanvasText)}
.sc-menu[data-open=true] .sc-trigger:focus-visible{outline-color:var(--highlight)}
.sc-menu .sc-trigger svg{position:relative;stroke:currentColor;stroke-width:2;fill:none;overflow:visible;pointer-events:none}
.sc-menu .sc-trigger[data-over=true] .sc-disk{transform:scale(1.2);transition-duration:calc(.2s * var(--sc-time))}
.sc-menu .sc-stroke{--dir:1}
.sc-menu .sc-stroke-1{--dir:-1}
.sc-menu .sc-ink{opacity:0}
.sc-menu .sc-trigger[data-over=true] .sc-ink,.sc-menu .sc-trigger[data-over=false] .sc-base{animation:sc-fly-in calc(1s * var(--sc-time)) cubic-bezier(.16,1,.3,1) both}
.sc-menu .sc-trigger[data-over=true] .sc-base,.sc-menu .sc-trigger[data-over=false] .sc-ink{animation:sc-fly-out calc(.5s * var(--sc-time)) cubic-bezier(.39,.575,.565,1) both}
@keyframes sc-fly-in{
  0%{transform:translate(calc(100px * var(--dir)),calc(20px * var(--dir))) skewY(-12deg);opacity:0}
  100%{transform:none;opacity:1}
}
@keyframes sc-fly-out{
  0%{transform:none;opacity:1}
  100%{transform:translate(calc(-50px * var(--dir)),calc(-12px * var(--dir))) skewY(13deg);opacity:0}
}
.sc-menu .sc-layer{color:var(--highlight);opacity:0;pointer-events:none;overflow:auto;overflow-x:hidden;overscroll-behavior:contain;transition:opacity calc(.2s * var(--sc-time)) cubic-bezier(.39,.575,.565,1);display:flex;flex-direction:column;align-items:flex-end;padding:76px 8% min(100px,13.89cqh)}
.sc-menu[data-open=true] .sc-layer{opacity:1;pointer-events:auto;transition:opacity calc(.7s * var(--sc-time)) cubic-bezier(.39,.575,.565,1) calc(.5s * var(--sc-time))}
.sc-menu .sc-details strong{color:var(--highlight)}
.sc-menu .sc-details{color:var(--text);align-self:flex-start;font-size:14px;line-height:18px;margin-bottom:18px}
.sc-menu .sc-links{display:flex;flex-direction:column;align-items:flex-end;max-width:100%;margin-top:auto}
.sc-menu .sc-item{display:block;position:relative;cursor:pointer;text-align:right;max-width:100%;text-decoration:none;background:transparent;border:none;padding:0;margin:0;color:var(--text);font:inherit;font-size:clamp(36px,min(7.3cqw,9.73cqh),86px);line-height:1.257;letter-spacing:-.05em;font-weight:700;overflow-wrap:anywhere}
.sc-menu .sc-item:focus-visible{outline:2px dashed currentColor;outline-offset:4px}
.sc-menu .sc-item>span{position:relative;display:inline-block;max-width:100%}
.sc-menu .sc-item[data-active=true]{color:var(--highlight)}
.sc-menu .sc-swoop{width:100%;height:1px;position:absolute;left:0;bottom:.02em;display:block;overflow:visible;pointer-events:none;stroke:var(--highlight);stroke-width:3;stroke-linecap:round;stroke-linejoin:round;fill:none}
.sc-menu .sc-footer{position:absolute;bottom:calc(min(100px,13.89cqh) - 7px);left:calc(8% - 7px);display:flex;align-items:center}
@container curtain (width < 640px) or (height < 500px){
 .sc-menu .sc-layer{padding-bottom:26px}
 .sc-menu .sc-footer{bottom:19px}
 .sc-menu .sc-item{font-size:clamp(28px,min(10.8cqw,10.4cqh),58px)}
 .sc-menu .sc-links{max-width:calc(100% - 54px)}
}
.sc-menu[data-quiet=true] :is(.sc-layer,.sc-brand,.sc-disk){transition:none;transform:none}
.sc-menu[data-quiet=true] .sc-brand{transform:translateY(-50%)}
.sc-menu[data-quiet=true] .sc-trigger[data-over] .sc-stroke path{animation:none}
.sc-menu[data-quiet=true] .sc-trigger[data-over] .sc-disk{transition:none;transform:none}
.sc-menu[data-open=false] .sc-layer{visibility:hidden;transition-property:opacity,visibility}
.sc-menu[data-quiet=true][data-open=false] .sc-layer{transition:none}

`
