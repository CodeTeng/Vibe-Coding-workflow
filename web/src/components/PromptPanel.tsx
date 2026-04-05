import ReactMarkdown from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import { CopyButton } from './CopyButton'

type Props = {
  markdown: string
}

export function PromptPanel({ markdown }: Props) {
  return (
    <section className="prompt-panel" aria-labelledby="prompt-heading">
      <div className="prompt-panel__toolbar">
        <h2 id="prompt-heading" className="prompt-panel__title">
          本步 Prompt（可复制）
        </h2>
        <CopyButton text={markdown} />
      </div>
      <div className="prompt-panel__scroll">
        <ReactMarkdown
          rehypePlugins={[rehypeRaw]}
          components={{
            pre({ children }) {
              return <pre className="prompt-panel__pre">{children}</pre>
            },
            code({ className, children, ...props }) {
              const isBlock = className?.includes('language-')
              if (isBlock) {
                return (
                  <code className={className} {...props}>
                    {children}
                  </code>
                )
              }
              return (
                <code className="prompt-panel__inline-code" {...props}>
                  {children}
                </code>
              )
            },
          }}
        >
          {markdown}
        </ReactMarkdown>
      </div>
    </section>
  )
}
