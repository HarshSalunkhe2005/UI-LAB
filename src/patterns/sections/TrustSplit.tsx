import type { CSSProperties } from 'react'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/geist'

/*
 * Trust and permissions split: on a 12-column grid, the explanation and one pill action take four columns on the left, and a
 * ruled list in a rounded surface takes eight on the right. Each row says what the product can reach and what it cannot, in the
 * visitor's words; the status is written as text (a dot is only decoration). Stacks to one column on small screens.
 */

const QS = {
  '--qs-bg': '#F6F7F9', '--qs-surface': '#FFFFFF', '--qs-sunken': '#EEF0F4', '--qs-ink': '#14171F', '--qs-ink-2': '#464D5B',
  '--qs-ink-3': '#6A7180', '--qs-ok': '#1F9D55', '--qs-link': '#0A66C2', '--qs-shadow': 'rgb(20 23 31 / .10)',
  fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif",
} as CSSProperties

export interface TrustRow {
  title: string
  body: string
  status: string
  /** true draws the green dot (something the product does); false draws a plain ring (something it never does) */
  does: boolean
}

export function TrustSplit({ title, intro, action, rows, onAction }: { title: string; intro: string; action: string; rows: TrustRow[]; onAction?: () => void }) {
  return (
    <section style={QS} aria-labelledby="trust-h" className="mx-auto grid max-w-[1200px] gap-10 px-5 py-16 text-[var(--qs-ink)] md:px-8 lg:grid-cols-12 lg:gap-12 lg:py-24">
      <div className="lg:col-span-4">
        <h2
          id="trust-h"
          style={{ fontFamily: "'Bricolage Grotesque Variable', 'Geist Variable', sans-serif" }}
          className="text-[clamp(1.85rem,3.2vw,2.6rem)] leading-[1.1] font-semibold tracking-[-0.015em] text-balance"
        >
          {title}
        </h2>
        <p className="mt-4 text-[17px] leading-relaxed text-[var(--qs-ink-2)]">{intro}</p>
        <button
          type="button"
          onClick={onAction}
          className="mt-7 inline-flex min-h-11 items-center rounded-full bg-[var(--qs-ink)] px-6 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-[var(--qs-ink-2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--qs-link)] motion-reduce:transition-none"
        >
          {action}
        </button>
      </div>
      <ul className="divide-y divide-[color:var(--qs-ink)]/10 rounded-2xl border border-[color:var(--qs-ink)]/10 bg-[var(--qs-surface)] shadow-[0_1px_3px_var(--qs-shadow)] lg:col-span-8">
        {rows.map((r) => (
          <li key={r.title} className="grid gap-2 px-6 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
            <div>
              <h3 className="text-[17px] font-semibold">{r.title}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-[var(--qs-ink-2)]">{r.body}</p>
            </div>
            <p className="inline-flex items-center gap-2 text-[14px] font-medium whitespace-nowrap text-[var(--qs-ink)]">
              <span aria-hidden className={`size-2 rounded-full ${r.does ? 'bg-[var(--qs-ok)]' : 'border border-[var(--qs-ink-3)]'}`} />
              {r.status}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

const ROWS: TrustRow[] = [
  { title: 'The page you are on', body: 'Read only when you press the toolbar button, so your note can sit next to the right paragraph.', status: 'Only when you press it', does: true },
  { title: 'Your notes', body: 'Stored in this browser. They are not sent anywhere unless you choose to export them.', status: 'On this device', does: true },
  { title: 'Your browsing history', body: 'Not requested. The extension cannot see which other sites you visit.', status: 'Never', does: false },
  { title: 'Your other tabs', body: 'Not requested. Notes on one page are invisible to every other page.', status: 'Never', does: false },
]

export default function TrustSplitDemo() {
  return <TrustSplit title="It only sees what you ask it to" intro="Every permission is listed here in plain words, with the browser setting that controls it, before you install anything." action="Read the privacy details" rows={ROWS} />
}
