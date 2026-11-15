import type { CSSProperties } from 'react'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/geist'

/*
 * Support band: one quiet row on a sunken surface with rounded corners. The question and a sentence of reassurance sit on the
 * left; the ways to reach a person sit on the right as pill buttons (real links, so they work without script). On small screens
 * the actions drop under the text. No illustration, no gradient: the page ends calmly, not with another sales pitch.
 */

const QS = {
  '--qs-ink': '#14171F', '--qs-ink-2': '#464D5B', '--qs-surface': '#FFFFFF', '--qs-sunken': '#EEF0F4', '--qs-link': '#0A66C2',
  fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif",
} as CSSProperties

export interface Action {
  label: string
  href: string
  primary?: boolean
}

export function SupportBand({ title, body, actions }: { title: string; body: string; actions: Action[] }) {
  return (
    <section style={QS} aria-labelledby="support-h" className="mx-auto max-w-[1200px] px-5 py-12 md:px-8 lg:py-16">
      <div className="flex flex-col gap-6 rounded-2xl bg-[var(--qs-sunken)] px-6 py-8 text-[var(--qs-ink)] md:flex-row md:items-center md:justify-between md:px-10">
        <div className="max-w-xl">
          <h2 id="support-h" style={{ fontFamily: "'Bricolage Grotesque Variable', 'Geist Variable', sans-serif" }} className="text-[22px] leading-tight font-semibold tracking-[-0.015em]">{title}</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[var(--qs-ink-2)]">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {actions.map((a) => (
            <a
              key={a.label}
              href={a.href}
              className={`inline-flex min-h-11 items-center rounded-full px-6 text-[15px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--qs-link)] motion-reduce:transition-none ${a.primary ? 'bg-[var(--qs-ink)] text-white hover:bg-[var(--qs-ink-2)]' : 'border border-[color:var(--qs-ink)]/20 bg-[var(--qs-surface)] hover:border-[color:var(--qs-ink)]/40'}`}
            >
              {a.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function SupportBandDemo() {
  return (
    <SupportBand
      title="Something not working?"
      body="A person reads every message and replies within two working days. Bring the page address and what you expected."
      actions={[
        { label: 'Email support', href: 'mailto:help@marginalia.example', primary: true },
        { label: 'Report a problem', href: 'mailto:help@marginalia.example?subject=Problem%20report' },
      ]}
    />
  )
}
