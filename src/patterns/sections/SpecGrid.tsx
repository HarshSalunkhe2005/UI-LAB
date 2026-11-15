import type { CSSProperties } from 'react'
import '@fontsource-variable/geist'

/*
 * Spec grid: the features as plain facts in three columns. No cards, no icons, no borders: a 17px semibold title and a 15px muted
 * sentence each, with generous gaps. It works because every title is a concrete claim ("Works offline", not "Powerful"), so the
 * grid reads like a spec sheet. One column on small screens, two on medium.
 */

const QS = {
  '--qs-ink': '#14171F', '--qs-ink-2': '#464D5B', '--qs-link': '#0A66C2',
  fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif",
} as CSSProperties

export interface Spec {
  title: string
  body: string
}

export function SpecGrid({ heading, specs }: { heading: string; specs: Spec[] }) {
  return (
    <section style={QS} aria-labelledby="specs-h" className="mx-auto max-w-[1200px] px-5 py-16 text-[var(--qs-ink)] md:px-8 lg:py-24">
      <h2 id="specs-h" className="sr-only">{heading}</h2>
      <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {specs.map((s) => (
          <li key={s.title}>
            <h3 className="text-[17px] leading-snug font-semibold">{s.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--qs-ink-2)]">{s.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

const SPECS: Spec[] = [
  { title: 'Works offline', body: 'Notes are written and read without a connection; there is nothing to sync until you ask.' },
  { title: 'One keyboard shortcut', body: 'Open the note pane on any page with a single key, and close it with Escape.' },
  { title: 'Plain-text export', body: 'Every note leaves as a text file you can open in any editor, with the page address above it.' },
  { title: 'No account', body: 'There is nothing to sign up for. Remove the extension and your notes go with it.' },
  { title: 'Respects the page', body: 'Notes sit in the margin without moving the text, and print cleanly with the page.' },
  { title: 'Small and quick', body: 'Under a megabyte, and it does nothing until you open it.' },
]

export default function SpecGridDemo() {
  return <SpecGrid heading="What it does" specs={SPECS} />
}
