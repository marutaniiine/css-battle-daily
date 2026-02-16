import { forwardRef, useEffect } from 'react'
import styles from './Preview.module.css'

interface PreviewProps {
  html: string
  css: string
  bgColor?: string
  live?: boolean
}

const Preview = forwardRef<HTMLIFrameElement, PreviewProps>(
  ({ html, css, bgColor = '#ffffff', live = false }, ref) => {
    const iframeRef = ref as React.RefObject<HTMLIFrameElement>

    useEffect(() => {
      const iframe = iframeRef?.current
      if (!iframe) return

      const doc = iframe.contentDocument
      if (!doc) return

      const content = `<!DOCTYPE html><html><head><style>
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { width: 100%; height: 100%; overflow: hidden; }
        body { background: ${bgColor}; display: flex; align-items: center; justify-content: center; }
        ${css}
      </style></head><body>${html}</body></html>`

      doc.open()
      doc.write(content)
      doc.close()
    }, [html, css, bgColor, iframeRef])

    return (
      <div className={`${styles.wrapper} ${live ? styles.live : ''}`}>
        <iframe
          ref={ref}
          className={styles.iframe}
          title={live ? 'user-preview' : 'target-preview'}
          sandbox="allow-same-origin"
        />
      </div>
    )
  }
)

Preview.displayName = 'Preview'
export default Preview
