import styles from './ScoreDisplay.module.css'

interface ScoreDisplayProps {
  score: number | null
  isCalculating: boolean
  onRun: () => void
  hasCode: boolean
}

function getGrade(score: number): { label: string; color: string } {
  if (score >= 95) return { label: 'S', color: '#ffd700' }
  if (score >= 90) return { label: 'A', color: '#58a6ff' }
  if (score >= 75) return { label: 'B', color: '#3fb950' }
  if (score >= 60) return { label: 'C', color: '#d29922' }
  return { label: 'D', color: '#f85149' }
}

function getMessage(score: number): string {
  if (score >= 95) return '完璧！マスタークラス！'
  if (score >= 90) return 'クリア！素晴らしい！'
  if (score >= 75) return 'もう少し！'
  if (score >= 60) return 'いい感じ！続けて！'
  if (score >= 30) return 'もっとやれる！'
  return 'チャレンジ開始！'
}

export default function ScoreDisplay({
  score,
  isCalculating,
  onRun,
  hasCode,
}: ScoreDisplayProps) {
  const grade = score !== null ? getGrade(score) : null

  return (
    <div className={styles.container}>
      {isCalculating ? (
        <div className={styles.calculating}>
          <div className={styles.spinner}>⚙️</div>
          <div className={styles.calcText}>採点中...</div>
        </div>
      ) : score !== null ? (
        <div className={styles.result}>
          <div
            className={styles.grade}
            style={{ color: grade!.color, borderColor: grade!.color }}
          >
            {grade!.label}
          </div>
          <div className={styles.scoreNum}>{score}%</div>
          <div className={styles.message}>{getMessage(score)}</div>
          <button className={styles.retryBtn} onClick={onRun}>
            ↻ 再採点
          </button>
        </div>
      ) : (
        <div className={styles.idle}>
          <div className={styles.vs}>VS</div>
          <button
            className={`${styles.runBtn} ${!hasCode ? styles.disabled : ''}`}
            onClick={onRun}
            disabled={!hasCode}
            aria-label="採点する"
          >
            採点
          </button>
        </div>
      )}
    </div>
  )
}
