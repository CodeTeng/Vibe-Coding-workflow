import { Link, Navigate, useParams } from 'react-router-dom'
import { PromptPanel } from '../components/PromptPanel'
import { getStepBySlug, steps } from '../content/workflow'

export function StepPage() {
  const { slug } = useParams<{ slug: string }>()
  const step = slug ? getStepBySlug(slug) : undefined

  if (!slug || !step) {
    return <Navigate to="/" replace />
  }

  const idx = steps.findIndex((s) => s.slug === slug)
  const prev = idx > 0 ? steps[idx - 1] : null
  const next = idx < steps.length - 1 ? steps[idx + 1] : null

  return (
    <article className="page step-page">
      <nav className="step-breadcrumb" aria-label="面包屑">
        <Link to="/">首页</Link>
        <span aria-hidden> / </span>
        <span>{step.shortTitle}</span>
      </nav>

      <header className="page-header">
        <p className="step-page__kicker">
          第 {step.id} 步 · 建议耗时 {step.duration}
        </p>
        <h1 className="page-header__title">{step.title}</h1>
        <p className="step-page__upstream">
          对应上游文件：<code>{step.upstreamRef}</code>
        </p>
      </header>

      <section className="checklist-section" aria-labelledby="checklist-heading">
        <h2 id="checklist-heading" className="section-title">
          操作建议
        </h2>
        <ol className="checklist">
          {step.checklist.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      </section>

      <PromptPanel markdown={step.promptMarkdown} />

      <nav className="step-pager" aria-label="上一步与下一步">
        {prev ? (
          <Link to={`/step/${prev.slug}`} className="step-pager__link step-pager__link--prev">
            ← {prev.shortTitle}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/step/${next.slug}`} className="step-pager__link step-pager__link--next">
            {next.shortTitle} →
          </Link>
        ) : (
          <Link to="/" className="step-pager__link step-pager__link--next">
            回到首页
          </Link>
        )}
      </nav>
    </article>
  )
}
