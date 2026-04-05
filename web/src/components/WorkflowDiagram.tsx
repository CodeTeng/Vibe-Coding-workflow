import { useEffect, useRef, useState } from 'react'

const SOURCE = `flowchart LR
  idea[想法] --> research[深度调研]
  research --> prd[PRD]
  prd --> tech[技术方案]
  tech --> agents[AGENTS与配置]
  agents --> mvp[MVP构建]
`

let mermaidSeq = 0

export function WorkflowDiagram() {
  const hostRef = useRef<HTMLDivElement>(null)
  const renderIdRef = useRef(`mermaid-${++mermaidSeq}`)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    const el = hostRef.current
    if (!el) return
    let cancelled = false
    const rid = renderIdRef.current

    import('mermaid')
      .then((mermaidMod) => {
        const mermaid = mermaidMod.default
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'loose',
          theme: 'base',
          themeVariables: {
            background: '#1a1216',
            primaryColor: '#c45c28',
            primaryTextColor: '#f5e6d3',
            primaryBorderColor: '#e07a3a',
            secondaryColor: '#2a1c22',
            tertiaryColor: '#26181f',
            lineColor: '#d4a574',
            textColor: '#e8d4c4',
            mainBkg: '#2a1c22',
            nodeBorder: '#e07a3a',
            clusterBkg: '#26181f',
            edgeLabelBackground: '#26181f',
            titleColor: '#f0d4c4',
          },
          fontFamily: 'var(--font-body)',
        })
        return mermaid.render(rid, SOURCE)
      })
      .then(({ svg }) => {
        if (!cancelled && el) {
          el.innerHTML = svg
          setErr(null)
        }
      })
      .catch(() => {
        if (!cancelled) setErr('流程图加载失败，请刷新页面重试。')
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <figure className="workflow-diagram">
      <figcaption className="workflow-diagram__caption">整体流程一览</figcaption>
      {err ? <p className="workflow-diagram__error">{err}</p> : null}
      <div
        ref={hostRef}
        className="workflow-diagram__host"
        role="img"
        aria-label="从想法到 MVP 的流程图"
      />
    </figure>
  )
}
