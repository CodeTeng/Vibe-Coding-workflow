import { useCallback, useState } from 'react'

type Props = {
  text: string
  label?: string
}

export function CopyButton({ text, label = '复制全部' }: Props) {
  const [done, setDone] = useState(false)

  const onCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text)
      setDone(true)
      window.setTimeout(() => setDone(false), 2000)
    } catch {
      setDone(false)
    }
  }, [text])

  return (
    <button
      type="button"
      className="copy-button"
      onClick={onCopy}
      aria-label={done ? '已复制到剪贴板' : `${label}，将 Prompt 复制到剪贴板`}
    >
      {done ? '已复制' : label}
    </button>
  )
}
