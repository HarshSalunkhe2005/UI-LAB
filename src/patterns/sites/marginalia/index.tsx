import { useRef, useState } from 'react'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/geist'
import './styles.css'
import { useSiteScroll } from '../_shared'
import { VariantSwitcher } from '../../sections/VariantSwitcher'
import { TrustSplit } from '../../sections/TrustSplit'
import { SpecGrid } from '../../sections/SpecGrid'
import { SupportBand } from '../../sections/SupportBand'
import { ExportView, HighlightView, MarginView } from './art'

/*
 * MARGINALIA: a product page for a fictional browser extension that adds private margin notes to any web page.
 * World 25, Quiet Showcase: a calm indie-product page. The page is nearly colourless on purpose (cool off-white, ink, tinted
 * shadows); the only colour is inside the pictures, where the product's own marks are. Motion is a short crossfade and
 * colour changes on hover, nothing else, and the scroll is the browser's. The four sections are the reusable patterns in
 * sections/: variant switcher, spec grid, trust split and support band. Everything here is invented: the product does not
 * exist, the copy is ours and the pictures are drawn.
 */

const VARIANTS = [
  { id: 'margin', label: 'Margin notes', caption: 'Write beside the paragraph you mean, not in a separate app.', view: <MarginView /> },
  { id: 'highlight', label: 'Highlights', caption: 'Mark a sentence once and it is marked every time you return.', view: <HighlightView /> },
  { id: 'export', label: 'Export', caption: 'Take everything out as plain text whenever you like.', view: <ExportView /> },
]

const SPECS = [
  { title: 'Works offline', body: 'Notes are written and read without a connection; there is nothing to sync until you ask.' },
  { title: 'One keyboard shortcut', body: 'Open the note pane on any page with a single key, and close it with Escape.' },
  { title: 'Plain-text export', body: 'Every note leaves as a text file you can open in any editor, with the page address above it.' },
  { title: 'No account', body: 'There is nothing to sign up for. Remove the extension and your notes go with it.' },
  { title: 'Respects the page', body: 'Notes sit in the margin without moving the text, and print cleanly with the page.' },
  { title: 'Small and quick', body: 'Under a megabyte, and it does nothing until you open it.' },
]

const TRUST = [
  { title: 'The page you are on', body: 'Read only when you press the toolbar button, so your note can sit next to the right paragraph.', status: 'Only when you press it', does: true },
  { title: 'Your notes', body: 'Stored in this browser. They are not sent anywhere unless you choose to export them.', status: 'On this device', does: true },
  { title: 'Your browsing history', body: 'Not requested. The extension cannot see which other sites you visit.', status: 'Never', does: false },
  { title: 'Your other tabs', body: 'Not requested. Notes on one page are invisible to every other page.', status: 'Never', does: false },
]

export default function MarginaliaSite() {
  const root = useRef<HTMLDivElement>(null)
  useSiteScroll(root, { smooth: false })
  const [note, setNote] = useState('')
  const demo = (msg: string) => setNote(msg)

  return (
    <div className="site-marginalia" ref={root}>
      <header className="top">
        <a href="#top" className="logo">Marginalia</a>
        <nav aria-label="Sections">
          <a href="#how">How it works</a>
          <a href="#privacy">Privacy</a>
          <a href="#help">Help</a>
        </nav>
        <button type="button" className="pill dark" onClick={() => demo('Marginalia is a demonstration, so there is nothing to install.')}>Add to browser</button>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="h1">
          <h1 id="h1">Notes that stay beside the words they are about.</h1>
          <p className="lede">Marginalia lets you write private notes in the margin of any web page. They are saved on your device, appear when you come back, and leave as plain text.</p>
          <div className="row">
            <button type="button" className="pill dark" onClick={() => demo('Marginalia is a demonstration, so there is nothing to install.')}>Add to browser</button>
            <a href="#how" className="pill">See how it works</a>
          </div>
          <p className="status" role="status">{note}</p>
        </section>

        <section id="how" className="show" aria-label="What it looks like">
          <VariantSwitcher variants={VARIANTS} url="reader.example/an-essay-on-slow-software" label="What it looks like" />
        </section>

        <SpecGrid heading="What it does" specs={SPECS} />

        <div id="privacy">
          <TrustSplit
            title="It only sees what you ask it to"
            intro="Every permission is listed here in plain words, with the browser setting that controls it, before you install anything."
            action="Read the privacy details"
            rows={TRUST}
            onAction={() => demo('Marginalia is a demonstration, so there is no privacy page to open.')}
          />
        </div>

        <div id="help">
          <SupportBand
            title="Something not working?"
            body="A person reads every message and replies within two working days. Bring the page address and what you expected."
            actions={[
              { label: 'Email support', href: 'mailto:help@marginalia.example', primary: true },
              { label: 'Report a problem', href: 'mailto:help@marginalia.example?subject=Problem%20report' },
            ]}
          />
        </div>
      </main>

      <footer className="foot">
        <p>Marginalia is a fictional product, made to demonstrate the Quiet Showcase design world. Nothing here can be installed, and the addresses do not exist.</p>
      </footer>
    </div>
  )
}
