import { useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'

/*
 * Variant switcher: a fake browser frame (with a URL bar) that shows one picture at a time, and a row of tabs that swaps it with a
 * short crossfade and a one-line caption. A soft blurred glow sits behind the frame. The tabs are a real tablist: one tab stop
 * (roving tabindex), Left/Right/Home/End move and select, and the pictures that are not showing leave the accessibility tree.
 * Under reduced motion the swap is instant. The pictures here are drawn stand-ins; pass real screenshots as `view`.
 */

// Quiet Showcase tokens (world 25). A site that already sets these on a parent simply overrides them.
const QS = {
  '--qs-bg': '#F6F7F9', '--qs-surface': '#FFFFFF', '--qs-sunken': '#EEF0F4', '--qs-ink': '#14171F', '--qs-ink-2': '#464D5B',
  '--qs-ink-3': '#6A7180', '--qs-ok': '#1F9D55', '--qs-link': '#0A66C2', '--qs-shadow': 'rgb(20 23 31 / .10)',
} as CSSProperties

export interface Variant {
  id: string
  label: string
  caption: string
  view: ReactNode
}

export function VariantSwitcher({ variants, url, label }: { variants: Variant[]; url: string; label: string }) {
  const uid = useId()
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const move = (to: number) => {
    const next = (to + variants.length) % variants.length
    setActive(next)
    tabs.current[next]?.focus()
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(active + 1) }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(active - 1) }
    else if (e.key === 'Home') { e.preventDefault(); move(0) }
    else if (e.key === 'End') { e.preventDefault(); move(variants.length - 1) }
  }

  return (
    <div style={QS} className="relative isolate mx-auto w-full max-w-[1000px]">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-6 -top-4 -bottom-10 -z-10 rounded-[3rem] bg-[radial-gradient(60%_60%_at_30%_30%,#8fb8ff,transparent_70%),radial-gradient(50%_60%_at_75%_70%,#ffd9a8,transparent_70%)] opacity-40 blur-3xl"
      />
      <div className="overflow-hidden rounded-xl border border-[color:var(--qs-ink)]/10 bg-[var(--qs-surface)] shadow-[0_18px_48px_-16px_var(--qs-shadow),0_2px_6px_var(--qs-shadow)]">
        <div className="flex items-center gap-3 border-b border-[color:var(--qs-ink)]/10 bg-[var(--qs-sunken)] px-4 py-2.5">
          <span aria-hidden className="flex gap-1.5">
            <i className="size-2.5 rounded-full bg-[var(--qs-ink)]/15" />
            <i className="size-2.5 rounded-full bg-[var(--qs-ink)]/15" />
            <i className="size-2.5 rounded-full bg-[var(--qs-ink)]/15" />
          </span>
          <span className="min-w-0 flex-1 truncate rounded-md bg-[var(--qs-surface)] px-3 py-1 text-center text-[13px] text-[var(--qs-ink-2)]">{url}</span>
          <span aria-hidden className="w-10" />
        </div>
        <div className="relative aspect-[16/10] bg-[var(--qs-surface)]">
          {variants.map((v, i) => (
            <div
              key={v.id}
              id={`${uid}-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`${uid}-tab-${i}`}
              className={`absolute inset-0 transition-[opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${i === active ? 'visible opacity-100' : 'invisible opacity-0'}`}
            >
              {v.view}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center gap-3">
        <div role="tablist" aria-label={label} onKeyDown={onKey} className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-[var(--qs-sunken)] p-1">
          {variants.map((v, i) => (
            <button
              key={v.id}
              ref={(el) => { tabs.current[i] = el }}
              id={`${uid}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls={`${uid}-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`min-h-11 rounded-full px-4 text-[15px] font-medium transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--qs-link)] ${i === active ? 'bg-[var(--qs-surface)] text-[var(--qs-ink)] shadow-[0_1px_3px_var(--qs-shadow)]' : 'text-[var(--qs-ink-2)] hover:text-[var(--qs-ink)]'}`}
            >
              {v.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="min-h-6 text-center text-[15px] text-[var(--qs-ink-2)]">{variants[active].caption}</p>
      </div>
    </div>
  )
}

/* A drawn stand-in for a page: bars for text, with optional marks. Replace with a screenshot. */
function Page({ marks }: { marks: ReactNode }) {
  return (
    <svg viewBox="0 0 640 400" className="size-full" role="img" aria-label="Drawn stand-in for a web page">
      <rect width="640" height="400" fill="#fff" />
      <rect x="48" y="40" width="300" height="22" rx="4" fill="#14171F" opacity=".85" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((r) => (
        <rect key={r} x="48" y={92 + r * 26} width={r % 4 === 3 ? 200 : 360} height="9" rx="4" fill="#14171F" opacity=".14" />
      ))}
      {marks}
    </svg>
  )
}

const DEMO: Variant[] = [
  {
    id: 'margin',
    label: 'Margin notes',
    caption: 'Write beside the paragraph you mean, not in a separate app.',
    view: (
      <Page marks={<><rect x="440" y="88" width="160" height="62" rx="8" fill="#FFF3C4" /><rect x="454" y="104" width="120" height="8" rx="4" fill="#14171F" opacity=".5" /><rect x="454" y="122" width="90" height="8" rx="4" fill="#14171F" opacity=".3" /><rect x="440" y="192" width="160" height="62" rx="8" fill="#FFF3C4" /><rect x="454" y="208" width="110" height="8" rx="4" fill="#14171F" opacity=".5" /></>} />
    ),
  },
  {
    id: 'highlight',
    label: 'Highlights',
    caption: 'Mark a sentence once and it is marked every time you return.',
    view: (
      <Page marks={<><rect x="48" y="118" width="250" height="14" rx="3" fill="#BFE8C9" opacity=".8" /><rect x="48" y="196" width="320" height="14" rx="3" fill="#BFE8C9" opacity=".8" /></>} />
    ),
  },
  {
    id: 'export',
    label: 'Export',
    caption: 'Take everything out as plain text whenever you like.',
    view: (
      <Page marks={<><rect x="400" y="70" width="200" height="250" rx="10" fill="#EEF0F4" /><rect x="418" y="92" width="120" height="9" rx="4" fill="#14171F" opacity=".5" />{[0, 1, 2, 3, 4].map((r) => <rect key={r} x="418" y={122 + r * 30} width={r % 2 ? 140 : 164} height="8" rx="4" fill="#14171F" opacity=".2" />)}</>} />
    ),
  },
]

export default function VariantSwitcherDemo() {
  return <VariantSwitcher variants={DEMO} url="reader.example/an-essay-on-slow-software" label="What it looks like" />
}
