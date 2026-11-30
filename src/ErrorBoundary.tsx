import { Component, type ErrorInfo, type ReactNode } from 'react'

/*
 * Contains a crash in one demo so it cannot blank the whole app. Without this, a WebGL pattern on a browser where WebGL is off
 * (hardware acceleration disabled, a blocklisted GPU) throws while React is rendering, React unmounts the whole tree, and the
 * visitor sees a black page. With it, only the demo is replaced, by a message that says what happened and what to try.
 */

type Props = { children: ReactNode; /** 'silent' renders nothing (small card previews); 'card' renders a message. */ mode?: 'silent' | 'card' | 'page'; label?: string }
type State = { error: Error | null }

const isWebGL = (e: Error) => /webgl|gl context|context lost/i.test(`${e.name} ${e.message}`)

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[${this.props.label ?? 'demo'}] failed to render:`, error, info.componentStack)
  }

  render() {
    const { error } = this.state
    if (!error) return this.props.children
    const mode = this.props.mode ?? 'card'
    if (mode === 'silent') return null
    const webgl = isWebGL(error)
    const box = mode === 'page' ? 'grid min-h-dvh place-items-center bg-bg p-8 text-fg' : 'rounded-xl border border-border bg-surface p-6 text-fg'
    return (
      <div role="alert" className={box}>
        <div className="max-w-xl">
          <p className="font-medium">{webgl ? 'This demo needs WebGL, and your browser has it turned off.' : 'This demo could not be shown.'}</p>
          <p className="mt-2 text-sm text-fg-muted">
            {webgl
              ? 'In Chrome, open Settings, then System, and switch on "Use graphical acceleration when available", then restart the browser. In Edge the setting has the same name. The rest of the page works without it.'
              : 'Something went wrong while drawing it. The rest of the page still works; reload to try again.'}
          </p>
        </div>
      </div>
    )
  }
}
