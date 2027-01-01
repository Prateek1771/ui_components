"use client"
import * as React from "react"
import { SquiggleCurtainMenu } from "@/components/ui/squiggle-curtain-menu"

// Each Lemon Pop swatch is independently editable in the 21st.dev controls.
const settings = {
  firstLink: "Studio",
  secondLink: "Sessions",
  office: "Creative Office",
  pageBackground: "#ffefa4",
  pageForeground: "#181738",
  surface: "#3346cf",
  foreground: "#fff9e8",
  highlight: "#fff28c",
  triggerColor: "#3346cf",
  triggerInk: "#ffefa4",
  outline: "#181738",
  fur: "#fff9e8",
  clothing: "#ff5639",
  detailsColor: "#ffbb21",
  trim: "#45dac0",
  shadows: "#6176ff",
  blush: "#ffab99",
  speed: 1,
  showDetails: true,
}
export default function Demo(props: Partial<typeof settings>) {
  const s = { ...settings, ...props }
  const { motion, control, embedded } = usePreviewMotion()
  const [page, setPage] = React.useState(0)
  return (
    <SquiggleCurtainMenu
      className={embedded ? "font-sans sc-embedded" : "font-sans"}
      palette={{
        line: s.outline,
        cream: s.fur,
        hot: s.clothing,
        gold: s.detailsColor,
        cool: s.trim,
        blue: s.shadows,
        blush: s.blush,
      }}
      pageBackground={s.pageBackground}
      pageForeground={s.pageForeground}
      surface={s.surface}
      foreground={s.foreground}
      highlight={s.highlight}
      triggerColor={s.triggerColor}
      triggerInk={s.triggerInk}
      style={{ "--control-icon": s.surface } as React.CSSProperties}
      items={[
        { label: s.firstLink, onSelect: () => setPage(0) },
        { label: s.secondLink, onSelect: () => setPage(1) },
      ]}
      motion={motion}
      speed={s.speed}
      details={
        s.showDetails ? (
          <div>
            <strong>{s.office}</strong>
            <div style={{ display: "grid", gridTemplateColumns: "97px auto" }}>
              <span>Drawing</span>
              <span>Ink on paper</span>
              <span>Sound</span>
              <span>Live sessions</span>
            </div>
          </div>
        ) : null
      }
      footer={control}
    >
      <div className="sc-studio" aria-live="polite">
        <style>{`.sc-studio{height:100%;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2cqh;letter-spacing:-.047em;font-weight:700;font-size:min(7cqw,6.11cqh);line-height:1.1}
       @container curtain (width < 1600px){
          .sc-embedded.sc-menu .sc-layer{padding-top:106px}
       }
       @container curtain (height < 440px){
          .sc-embedded.sc-menu .sc-layer{padding-top:63px}
       }
       .sc-studio svg{width:auto;height:min(54cqw,44.445cqh)}`}</style>
        {page === 0 ? <Illustrator /> : <Musician />}
        <div>{page === 0 ? "The " + s.firstLink : s.secondLink}</div>
      </div>
    </SquiggleCurtainMenu>
  )
}

function usePreviewMotion() {
  const [full, setFull] = React.useState(false)
  const [embedded, setEmbedded] = React.useState(false)
  const [ready, setReady] = React.useState(false)
  const key = "wave-demos:motion"
  React.useEffect(() => {
    setEmbedded(window.parent !== window)
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    function sync() {
      let value = null
      try {
        value = localStorage.getItem(key)
      } catch {}
      setFull(value ? value === "play" : !mq.matches)
      setReady(true)
    }
    sync()
    mq.addEventListener("change", sync)
    window.addEventListener("storage", sync)
    return () => {
      mq.removeEventListener("change", sync)
      window.removeEventListener("storage", sync)
    }
  }, [])
  const text = full ? "Pause animation" : "Play full animation"
  return {
    embedded,
    motion: (ready ? (full ? "full" : "reduced") : "auto") as "auto" | "full" | "reduced",
    control: (
      <button
        type="button"
        title={text}
        aria-label={text}
        onClick={() => {
          try {
            localStorage.setItem(key, full ? "pause" : "play")
          } catch {}
          setFull(!full)
        }}
        style={{
          background: "transparent",
          width: 44,
          height: 44,
          padding: 7,
          border: 0,
          cursor: "pointer",
          display: "grid",
          placeItems: "center",
          color: "inherit",
          borderRadius: "50%",
        }}
      >
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <circle cx="15" cy="15" r="15" fill="currentColor" />
          <path
            fill="var(--control-icon,CanvasText)"
            d={full ? "M11 9h2v12h-2zM17 9h2v12h-2z" : "M11 8.5 22 15 11 21.5Z"}
          />
        </svg>
      </button>
    ),
  }
}

function Illustrator() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 340 380"
      preserveAspectRatio="xMidYMax meet"
      fill="var(--mascot-fill,var(--art-cream,white))"
      stroke="var(--mascot-line,var(--art-line,black))"
      strokeWidth="4.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <g data-pose="open">
        <g data-part="tail">
          <path d="M96 240C91 211 65 205 55 222C31 218 26 245 39 254C37 273 62 282 77 266Q95 264 96 240Z" />
          <g stroke="none">
            <path
              d="M42 253Q59 263 76 246L80 260Q55 281 42 253Z"
              fill="var(--art-blush,white)"
            />
          </g>
          <path d="M51 240Q54 229 66 234" fill="none" />
        </g>
        <g data-part="legs">
          <path d="M114 264Q102 304 85 344L119 353Q152 328 157 296Q181 303 186 341L220 347Q242 308 203 267Z" />
          <path
            d="M90 321L131 331L120 353L79 344ZM181 322L226 328L221 347L184 344Z"
            fill="var(--art-gold,white)"
          />
          <path
            d="M96 337C86 334 79 340 76 351L71 369H161C163 349 141 341 120 349Q117 338 96 337ZM191 337Q182 335 180 349L177 369H267C268 348 244 338 221 347Q217 336 191 337Z"
            fill="var(--art-hot,black)"
          />
          <path
            d="M126 349L122 355M137 348L133 354M227 348L223 354M238 347L234 353"
            stroke="var(--mascot-fill,var(--art-cream,white))"
            strokeWidth="3.5"
          />
          <path d="M72 364H160Q165 364 165 369V374H68L69 367ZM180 364H266Q271 364 271 370V374H175L176 367Z" />
        </g>
        <g data-part="body">
          <path
            d="M145 174C107 171 83 210 84 250C84 271 101 289 140 285C176 282 204 263 202 235Q201 196 178 175Z"
            fill="var(--mascot-fill,var(--art-cream,white))"
          />
          <path
            d="M111 196Q161 220 188 204M98 212Q152 240 192 225M92 232Q136 260 193 244"
            strokeWidth="8"
            fill="none"
            stroke="var(--art-cool,black)"
          />
          <path
            d="M85 239Q128 271 202 238L212 277Q150 319 91 286Z"
            fill="var(--art-blue,black)"
          />
          <path
            d="M114 176C87 147 62 179 43 163Q54 203 112 184Q84 188 81 209Q106 211 129 177Z"
            fill="var(--art-hot,white)"
          />
          <path
            d="M116 164Q147 187 177 172L184 189Q151 204 113 179Z"
            fill="var(--art-hot,black)"
          />
        </g>
        <g data-part="head">
          <g data-part="ears">
            <path d="M99 111C76 89 4 66 29 33C51 5 104 68 125 101ZM126 84C105 64 70 14 99 6C128 -2 146 51 149 83Z" />
            <path
              d="M45 47Q72 59 98 93M105 26Q119 41 130 70"
              strokeWidth="9"
              fill="none"
              stroke="var(--art-blush,black)"
            />
          </g>
          <path d="M190 90C211 97 216 124 215 136C254 147 219 182 186 183Q169 193 145 183C118 181 99 165 101 141C94 113 112 88 132 84Z" />
          <g stroke="none">
            <ellipse
              cx="139"
              cy="146"
              rx="13"
              ry="8"
              fill="var(--art-blush,white)"
              transform="rotate(-14 139 146)"
            />
          </g>
          <path
            d="M113 117C93 123 69 115 69 98C68 76 95 62 131 57C136 43 148 42 155 44L156 51Q144 50 142 57C199 54 220 81 194 94Z"
            fill="var(--art-hot,black)"
          />
          <g stroke="none">
            <path
              d="M76 106Q88 115 108 109Q148 91 196 87Q180 89 143 89Q122 88 76 106Z"
              fill="var(--mascot-line,var(--art-line,black))"
              opacity=".17"
            />
          </g>
          <path
            d="M83 97Q88 78 118 73"
            fill="none"
            strokeWidth="4"
            stroke="var(--art-gold,white)"
          />
          <path
            d="M103 112Q139 98 192 88L195 96Q154 100 108 121Z"
            fill="var(--art-gold,white)"
          />
          <path d="M154 121Q158 112 166 114M190 109Q197 103 203 111" fill="none" />
          <g fill="var(--mascot-line,var(--art-line,black))" stroke="none">
            <path d="M179 130L172 135L180 136C181 154 164 154 163 136C162 117 174 116 179 130Z" />
            <path d="M208 124L202 128L209 130C209 146 196 145 194 129C192 113 205 111 208 124Z" />
          </g>
          <path
            d="M158 153Q175 162 205 147Q196 181 176 173Q166 169 158 153Z"
            fill="var(--mascot-line,var(--art-line,black))"
          />
          <path
            d="M165 156L170 165Q182 166 192 161L193 152Q177 159 165 156Z"
            strokeWidth="2.8"
          />
          <path
            d="M178 156L181 164M152 157Q151 149 160 147M124 146L90 139M126 154L94 160"
            fill="none"
            strokeWidth="3.5"
          />
          <path
            d="M207 139C202 132 226 123 226 133Q225 140 216 144Q211 145 207 139Z"
            fill="var(--mascot-line,var(--art-line,black))"
          />
        </g>
        <g data-part="arms">
          <path
            d="M199 211Q229 228 235 190L263 185Q270 241 210 249Z"
            fill="var(--art-cool,black)"
          />
          <g transform="translate(180 246) rotate(-30)">
            <path
              d="M-132 -24H115L170 0L115 24H-132Q-145 24 -145 11V-11Q-145 -24 -132 -24Z"
              fill="var(--art-gold,white)"
            />
            <g stroke="none">
              <path
                d="M-117 -22H-132Q-143 -22 -143 -11V11Q-143 22 -132 22H-117Z"
                fill="var(--art-blush,white)"
              />
              <path d="M-94 8H111Q103 18 113 22H-94Z" fill="var(--art-hot,white)" />
              <path
                d="M114 -22Q102 -17 111 -8Q101 0 111 8Q103 18 114 22L164 0Z"
                fill="var(--mascot-fill,var(--art-cream,white))"
              />
              <path d="M-117 -22H-106V22H-117Z" fill="var(--art-cool,white)" />
              <path
                d="M-83 -16H-40"
                fill="none"
                stroke="var(--mascot-fill,var(--art-cream,white))"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
            <path
              d="M114 -24Q102 -17 111 -8Q101 0 111 8Q103 18 114 24M111 -8H-103M111 8H-103"
              fill="none"
            />
            <path
              d="M144 -11Q136 -2 144 11L170 0ZM-106 -24H-94V24H-106Z"
              fill="var(--mascot-line,var(--art-line,black))"
            />
            <path d="M-117 -24V24M-129 -16V16" />
            <g transform="translate(10 0)">
              <path d="M32 -24C33 -44 49 -48 52 -33Q63 -48 73 -33Q83 -40 90 -26L88 -12Q82 0 71 -10Q62 1 51 -11C41 -5 29 -13 32 -24Z" />
              <path d="M51 -11L52 -27M71 -10L73 -25" />
            </g>
          </g>
          <path
            d="M122 202C94 198 72 222 83 250C94 279 128 279 156 260L143 232Q121 244 119 237Q114 231 126 225"
            fill="var(--art-cool,black)"
          />
          <g stroke="none">
            <path
              d="M87 245Q98 263 119 258L127 270Q93 270 87 245Z"
              fill="var(--mascot-line,var(--art-line,black))"
              opacity=".2"
            />
          </g>
          <path
            d="M125 236C113 239 122 280 142 276L157 270L141 230Z"
            fill="var(--art-gold,white)"
          />
          <path d="M139 241C133 224 134 212 143 209Q153 206 156 227L174 216C183 211 194 223 184 231C199 227 203 241 193 247C207 245 207 262 195 266C187 271 169 275 157 270Q144 263 139 241Z" />
          <g stroke="none">
            <path d="M148 257Q162 269 190 262Q170 280 148 257Z" fill="var(--art-blush,white)" />
          </g>
          <path
            d="M184 231L174 237M193 247L181 252M154 244L161 253"
            fill="none"
            strokeWidth="3.5"
          />
          <path
            d="M296 114Q296 131 283 132Q295 132 296 150Q298 133 309 132Q297 130 296 114ZM315 126L322 115M323 139L333 135"
            fill="var(--art-gold,white)"
          />
        </g>
      </g>
    </svg>
  )
}

function Musician() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 340 380"
      preserveAspectRatio="xMidYMax meet"
      fill="var(--mascot-fill,var(--art-cream,white))"
      stroke="var(--mascot-line,var(--art-line,black))"
      strokeWidth="4.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <g data-pose="open">
        <g data-part="tail">
          <path
            d="M236 265C310 281 340 224 317 183C301 154 271 170 285 193C302 225 275 245 238 231Z"
            fill="var(--mascot-fill,var(--art-cream,white))"
          />
          <g stroke="none">
            <path
              d="M286 194C275 173 301 161 315 183Q306 190 286 194Z"
              fill="var(--art-gold,white)"
            />
          </g>
          <path
            d="M289 202Q306 199 320 188L316 181Q306 191 285 194ZM290 221Q305 228 325 219L321 232Q300 239 283 231ZM263 235Q271 248 264 265H251Q258 252 250 234Z"
            fill="var(--mascot-line,var(--art-line,black))"
          />
        </g>
        <g data-part="legs">
          <path
            d="M218 258Q254 291 250 348L216 350Q195 314 178 309L151 349L111 343Q108 288 147 259Z"
            fill="var(--art-blue,white)"
          />
          <path
            d="M117 310L164 325L148 351L107 341ZM203 323L251 312L253 344L212 349Z"
            fill="var(--art-gold,white)"
          />
          <path d="M113 320L158 333M208 332L251 322" fill="none" />
          <path
            d="M96 341C71 336 49 347 48 367H146Q154 361 149 334Q142 330 132 338Q114 342 96 330Q88 325 85 331Z"
            fill="var(--art-cool,white)"
          />
          <g stroke="none">
            <path
              d="M51 361Q53 346 78 343Q85 349 87 361Z"
              fill="var(--mascot-fill,var(--art-cream,white))"
            />
          </g>
          <path
            d="M79 341Q90 350 89 364M101 339L93 349M112 342L106 352M138 345L136 355"
            fill="none"
          />
          <path
            d="M208 341C182 333 163 345 162 366H268Q269 352 253 330Q247 327 238 336Q228 342 207 330Q198 325 195 331Z"
            fill="var(--art-cool,white)"
          />
          <g stroke="none">
            <path
              d="M165 361Q168 345 189 342Q197 348 199 361Z"
              fill="var(--mascot-fill,var(--art-cream,white))"
            />
          </g>
          <path
            d="M190 339Q203 348 201 363M212 340L205 349M224 342L219 351M247 345L245 355"
            fill="none"
          />
          <rect x="44" y="363" width="107" height="11" rx="4" />
          <rect x="158" y="363" width="114" height="11" rx="4" />
        </g>
        <g data-part="body">
          <path
            d="M150 157C123 166 122 216 120 246Q114 275 109 290L171 309L179 295L189 311L253 293Q241 267 242 223Q244 167 209 153Z"
            fill="var(--mascot-line,var(--art-line,black))"
          />
          <path d="M150 166L171 208L214 159L194 151Z" fill="var(--art-hot,white)" />
          <path
            d="M121 185Q102 209 89 208L82 201L76 233Q111 259 139 207Z"
            fill="var(--mascot-line,var(--art-line,black))"
          />
          <path
            d="M112 198L122 206M105 206L115 213"
            strokeWidth="4"
            stroke="var(--art-cool,white)"
          />
          <path
            fill="var(--art-gold,white)"
            d="M201 167L185 210L202 199L197 221L226 188L209 193L219 167Z"
          />
        </g>
        <g data-part="head">
          <rect x="94" y="86" width="45" height="57" rx="20" fill="var(--art-hot,white)" />
          <path
            d="M98 96C107 -22 264 -27 266 106L245 102C239 -3 122 7 115 112Z"
            fill="var(--art-hot,white)"
          />
          <path d="M117 87L105 31Q104 19 115 24L154 46Q179 39 205 47L239 20Q250 12 248 28L241 91Q257 141 213 162Q181 180 139 168Q105 158 108 128Q104 109 117 87Z" />
          <g stroke="none">
            <ellipse
              cx="202"
              cy="117"
              rx="13"
              ry="8"
              fill="var(--art-blush,white)"
              transform="rotate(7 202 117)"
            />
          </g>
          <path
            d="M119 41L141 54L124 69ZM216 54L236 36L233 72Z"
            fill="var(--art-blush,black)"
          />
          <path
            d="M145 49L159 67L159 46L171 64L180 44Q162 42 145 49Z"
            fill="var(--art-gold,black)"
          />
          <path d="M116 90Q121 82 133 86M153 81Q168 74 178 83" fill="none" />
          <path
            d="M118 101L125 105L118 108C118 122 132 119 132 104C132 89 121 88 118 101ZM158 101L166 105L158 109C159 127 177 121 175 104C173 87 161 85 158 101Z"
            fill="var(--mascot-line,var(--art-line,black))"
            stroke="none"
          />
          <path
            d="M133 118Q133 114 146 115Q153 115 142 124Q139 126 133 118Z"
            fill="var(--mascot-line,var(--art-line,black))"
          />
          <path
            d="M140 125C137 136 128 137 120 135M140 125Q146 144 185 121Q180 141 156 153Q137 161 128 135"
            fill="var(--mascot-line,var(--art-line,black))"
          />
          <path
            d="M138 151Q141 142 163 143L174 133Q153 168 138 151Z"
            strokeWidth="2.5"
            fill="var(--art-blush,white)"
          />
          <path d="M155 132L163 141L168 129Z" strokeWidth="2.5" />
          <path
            d="M182 116Q191 117 192 126M194 131L223 126M195 140L221 146M117 126L86 116M117 134L87 139"
            fill="none"
            strokeWidth="3.5"
          />
          <g transform="rotate(-8 245 119)">
            <rect x="223" y="86" width="49" height="70" rx="22" fill="var(--art-cool,white)" />
            <rect x="233" y="87" width="44" height="67" rx="20" fill="var(--art-hot,white)" />
            <g stroke="none">
              <path
                d="M241 102Q244 94 257 94"
                fill="none"
                stroke="var(--mascot-fill,var(--art-cream,white))"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
            <path
              d="M253 103L241 127L253 124L249 139L266 113L253 118L259 102Z"
              strokeWidth="3"
              fill="var(--art-gold,black)"
            />
          </g>
        </g>
        <g data-part="arms">
          <g transform="translate(169 239) rotate(30)">
            <path
              d="M-27 -32L-1 -29L59 -61L67 -43L144 -65L87 -5L128 26L-35 54L-13 21L-28 20Z"
              fill="var(--art-gold,white)"
            />
            <g stroke="none">
              <path
                d="M-16 47L115 22L107 17Z"
                fill="var(--mascot-fill,var(--art-cream,white))"
              />
            </g>
            <path
              d="M-4 -18L52 -50L56 -30L108 -46L65 3L92 19L-7 37L11 9Z"
              fill="var(--art-hot,black)"
            />
            <path
              d="M-113 -12L7 -17V15L-113 12Z"
              fill="var(--mascot-fill,var(--art-cream,white))"
            />
            <path d="M-93 -12V12M-74 -13V13M-56 -13V14M-39 -14V14M-23 -14V15M-10 -15V15" />
            <path
              d="M-180 -19Q-183 -32 -172 -31L-108 -17V17L-128 12L-136 18L-167 14Q-180 14 -180 5Z"
              fill="var(--art-gold,white)"
            />
            <path
              d="M-162 -28V-35M-144 -25V-32M-126 -20V-27M-165 12V20M-147 15V22M-128 13V20"
              stroke="var(--mascot-line,var(--art-line,black))"
              strokeWidth="9"
            />
            <path
              d="M-162 -28V-35M-144 -25V-32M-126 -20V-27M-165 12V20M-147 15V22M-128 13V20"
              strokeWidth="4.5"
              stroke="var(--art-hot,white)"
            />
            <path
              d="M-165 -11L-125 -7M-165 0L-125 3M-108 -5H59M-108 5H59"
              strokeWidth="2.5"
              fill="none"
            />
            <rect x="1" y="-22" width="13" height="44" rx="3" fill="var(--art-line,white)" />
            <rect x="45" y="-19" width="12" height="38" rx="3" fill="var(--art-line,white)" />
            <path d="M-99 23Q-113 5 -102 -8C-98 -14 -92 -13 -88 -9Q-86 -22 -73 -14Q-63 -24 -57 -14C-47 -15 -45 -6 -47 4C-48 32 -60 44 -79 39Z" />
            <path
              d="M-88 -9L-89 5M-73 -14L-74 2M-57 -14L-59 -3"
              fill="none"
              strokeWidth="3.5"
            />
          </g>
          <path
            d="M226 178C272 164 296 228 258 260Q235 280 202 267L210 234Q242 234 225 211"
            fill="var(--art-cool,white)"
          />
          <g stroke="none">
            <path
              d="M225 262Q258 259 268 230Q265 257 225 267Z"
              fill="var(--mascot-line,var(--art-line,black))"
              opacity=".22"
            />
          </g>
          <path
            d="M249 177L238 212Q251 213 265 232L276 201Q268 184 249 177Z"
            fill="var(--mascot-line,var(--art-line,black))"
          />
          <path
            d="M222 233C231 234 222 278 209 276L196 272L205 229Z"
            fill="var(--art-gold,white)"
          />
          <path d="M187 273L165 280L166 259Z" fill="var(--art-blush,black)" />
          <path d="M212 236C207 217 189 206 177 212C173 214 172 219 177 226C158 222 151 233 159 242C148 246 151 258 163 259C155 272 178 275 193 271Q208 268 212 236Z" />
          <path
            d="M159 242L170 243M163 259L173 258M177 226L187 230M192 243L198 239"
            fill="none"
            strokeWidth="3.5"
          />
          <path
            d="M32 89L19 76M48 83L43 62M64 86L70 74"
            strokeWidth="6"
            stroke="var(--art-gold,white)"
          />
        </g>
      </g>
    </svg>
  )
}
