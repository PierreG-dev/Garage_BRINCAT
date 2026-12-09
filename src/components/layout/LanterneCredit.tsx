import { SITE_CREDIT } from '@/lib/data'

/**
 * Signature « Site créé par Lanterne Web » : la lanterne pend au filet du footer
 * et se balance (animations dans globals.css, .lw-*). Le lien remonte de la hauteur du
 * padding de la barre (-mt-3.5) pour que le fil parte du filet.
 */
export default function LanterneCredit() {
  return (
    <a
      href={SITE_CREDIT.url}
      target="_blank"
      rel="noopener"
      className="lw-credit group -mt-3.5 flex shrink-0 flex-col-reverse items-center gap-0.5 text-brand-muted no-underline transition-colors hover:text-white sm:flex-row sm:items-start sm:gap-3"
    >
      <span className="flex flex-col text-center leading-tight sm:pt-[26px] sm:text-right">
        <span className="text-[11.5px] tracking-[0.14em] uppercase">Site créé par</span>
        <span className="font-display text-[17px] underline decoration-accent-light underline-offset-[3px] group-hover:decoration-2 group-focus-visible:decoration-2">
          {SITE_CREDIT.name}
        </span>
        <span className="sr-only"> (nouvel onglet)</span>
      </span>
      <LanterneSvg />
    </a>
  )
}

function LanterneSvg() {
  return (
    <svg
      width="49"
      height="72"
      viewBox="0 -60 200 292"
      aria-hidden="true"
      focusable="false"
      className="shrink-0 overflow-visible"
    >
      <defs>
        <radialGradient id="lw-halo">
          <stop offset="0%" className="lw-stop" stopOpacity="0.38" />
          <stop offset="100%" className="lw-stop" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lw-lueur">
          <stop offset="0%" className="lw-stop" stopOpacity="0.55" />
          <stop offset="60%" className="lw-stop" stopOpacity="0.12" />
          <stop offset="100%" className="lw-stop" stopOpacity="0" />
        </radialGradient>
        <clipPath id="lw-papier">
          <rect x="58" y="80" width="84" height="104" />
        </clipPath>
      </defs>
      <g className="lw-swing">
        <line
          x1="100"
          y1="-60"
          x2="100"
          y2="22"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
          className="stroke-accent-light"
        />
        <circle cx="100" cy="132" r="115" fill="url(#lw-halo)" />
        <rect
          x="91"
          y="22"
          width="18"
          height="18"
          strokeWidth="6"
          className="fill-transparent stroke-slate-300"
        />
        <rect x="96" y="40" width="8" height="10" className="fill-slate-300" />
        <rect x="80" y="50" width="40" height="8" className="fill-slate-300" />
        <rect x="64" y="58" width="72" height="8" className="fill-slate-300" />
        <rect x="48" y="66" width="104" height="8" className="fill-slate-300" />
        <rect
          x="54"
          y="76"
          width="92"
          height="112"
          strokeWidth="7"
          className="fill-lw-paper stroke-lw-rust"
        />
        <rect x="70" y="92" width="44" height="62" className="fill-lw-glass" />
        <g clipPath="url(#lw-papier)">
          <circle cx="92" cy="128" r="66" fill="url(#lw-lueur)" className="lw-lueur" />
        </g>
        <g className="lw-aplomb">
          <g className="lw-flamme">
            <rect x="83" y="116" width="18" height="26" className="fill-lw-rust" />
            <rect x="88" y="126" width="8" height="16" className="lw-coeur fill-lw-flame" />
          </g>
        </g>
        <rect x="48" y="190" width="104" height="8" className="fill-slate-300" />
        <rect x="64" y="198" width="72" height="8" className="fill-slate-300" />
        <rect x="80" y="206" width="40" height="8" className="fill-slate-300" />
      </g>
    </svg>
  )
}
