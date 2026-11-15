import type { ReactNode } from 'react'

/* Drawn stand-ins for screenshots of the (fictional) extension, built from real text so they stay sharp at any size. */

const PARAS = [
  'The best tools are the ones you stop noticing. A good notebook disappears into the work, and what is left is the thinking.',
  'Software tends to grow the other way. Each release adds a corner of the screen that wants attention, until the page you came to read is the quietest thing on it.',
  'A margin is the oldest interface there is. It sits beside the text, asks for nothing, and is there when you want to argue with the author.',
]

function Article({ mode, children }: { mode: string; children?: ReactNode }) {
  return (
    <div className={`art ${mode}`} aria-hidden>
      <div className="art-page">
        <p className="art-kicker">An essay on slow software</p>
        <h3>Leave room in the margin</h3>
        {PARAS.map((p, i) => (
          <p key={i} className="art-p">
            {i === 0 ? <><span className="hl">{p.slice(0, 63)}</span>{p.slice(63)}</> : i === 1 ? <><span className="hl2">{p.slice(0, 58)}</span>{p.slice(58)}</> : p}
          </p>
        ))}
      </div>
      {children}
    </div>
  )
}

export function MarginView() {
  return (
    <Article mode="margin">
      <aside className="note n1"><b>Check this.</b> Is it true of notebooks I actually keep?</aside>
      <aside className="note n2"><b>Quote for Friday.</b> Margins as the oldest interface.</aside>
    </Article>
  )
}

export function HighlightView() {
  return (
    <Article mode="highlight">
      <aside className="legend"><span className="sw a" />Keep <span className="sw b" />Question</aside>
    </Article>
  )
}

export function ExportView() {
  return (
    <Article mode="export">
      <aside className="panel">
        <b>Export</b>
        <pre>{`reader.example/an-essay-on-slow-software

- The best tools are the ones you stop noticing.
- Check this: is it true of notebooks I keep?
- Margins as the oldest interface.`}</pre>
        <span className="chip">Save as text</span>
      </aside>
    </Article>
  )
}
