import { useRef, type KeyboardEvent } from 'react'
import styles from './Editor.module.css'

interface EditorProps {
  value: string
  onChange: (v: string) => void
  onRun: () => void
}

export default function Editor({ value, onChange, onRun }: EditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // Tab indent
    if (e.key === 'Tab') {
      e.preventDefault()
      const ta = textareaRef.current!
      const start = ta.selectionStart
      const end = ta.selectionEnd
      const newVal = value.substring(0, start) + '  ' + value.substring(end)
      onChange(newVal)
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + 2
      })
    }
    // Ctrl+Enter / Cmd+Enter to run
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault()
      onRun()
    }
  }

  const byteCount = new TextEncoder().encode(value).length

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <span className={styles.label}>✏️ CSS エディタ</span>
        <span className={styles.byteCount}>{byteCount} bytes</span>
        <span className={styles.hint}>Tab=インデント　Ctrl+Enter=採点</span>
      </div>
      <div className={styles.editorWrap}>
        <div className={styles.lineNums} aria-hidden="true">
          {(value + '\n').split('\n').slice(0, -1).map((_, i) => (
            <div key={i} className={styles.lineNum}>{i + 1}</div>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          className={styles.textarea}
          value={value}
          onChange={e => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          placeholder="/* ここにCSSを書いてください */&#10;/* Ctrl+Enter で採点 */&#10;&#10;body { background: #1a1a2e; ... }&#10;.shape { width: 200px; ... }"
          aria-label="CSSエディタ"
        />
      </div>
      <div className={styles.footer}>
        <button
          className={styles.runBtn}
          onClick={onRun}
          aria-label="採点する"
        >
          ▶ 採点する
        </button>
      </div>
    </div>
  )
}
