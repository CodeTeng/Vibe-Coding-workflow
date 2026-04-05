import { Link } from 'react-router-dom'
import { WorkflowDiagram } from '../components/WorkflowDiagram'
import { steps } from '../content/workflow'

export function HomePage() {
  return (
    <article className="page home-page">
      <header className="page-header">
        <h1 className="page-header__title">Vibe Coding 流程可视化（中文）</h1>
        <p className="page-header__lead">
          把「<strong>想法 → 调研 → PRD → 技术方案 → 智能体文档 → MVP</strong>」拆成可执行的五步。每一步下方都有
          <strong>完整 Prompt</strong>，复制到常用 AI 对话或 IDE 里的编程助手即可按与上游模板一致的节奏推进。
        </p>
      </header>

      <WorkflowDiagram />

      <section className="step-cards" aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="section-title">
          五步怎么走
        </h2>
        <ul className="step-cards__list">
          {steps.map((s) => (
            <li key={s.slug}>
              <Link to={`/step/${s.slug}`} className="step-card">
                <span className="step-card__id">{s.id}</span>
                <span className="step-card__body">
                  <span className="step-card__title">{s.title}</span>
                  <span className="step-card__meta">{s.duration}</span>
                </span>
                <span className="step-card__cta" aria-hidden>
                  查看
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-aside" aria-labelledby="aside-heading">
        <h2 id="aside-heading" className="section-title">
          补充参考
        </h2>
        <p>
          本仓库根目录另有 <code>vibe-coding-checklist.md</code>（「7 步开发前清单」），与这里的「KhazP 五步」叙事不同，可按需对照阅读。
        </p>
      </section>
    </article>
  )
}
