import { useEffect, useRef } from 'react'
import type { Challenge } from '../data/challenges'
import styles from './ResultModal.module.css'

interface ResultModalProps {
  score: number
  challenge: Challenge
  onClose: () => void
  onNext: () => void
}

export default function ResultModal({ score, challenge, onClose, onNext }: ResultModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const isS = score >= 95
  const grade = score >= 95 ? 'S' : score >= 90 ? 'A' : 'B'
  const gradeColor = score >= 95 ? '#ffd700' : '#58a6ff'

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true">
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        {isS && <div className={styles.confetti} aria-hidden="true">
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className={styles.confettiPiece} style={{
              '--i': i,
              '--color': ['#ffd700','#ff6b35','#3498db','#2ecc71','#e74c3c'][i % 5],
            } as React.CSSProperties} />
          ))}
        </div>}

        <div className={styles.icon}>{isS ? '🏆' : '🎉'}</div>
        <div className={styles.gradeWrap}>
          <span
            className={styles.grade}
            style={{ color: gradeColor, borderColor: gradeColor }}
          >
            {grade}
          </span>
        </div>
        <div className={styles.scoreNum}>{score}%</div>
        <h2 className={styles.title}>
          {score >= 95 ? 'パーフェクト！' : 'クリア！'}
        </h2>
        <p className={styles.sub}>
          「{challenge.title}」を攻略しました！
        </p>

        <div className={styles.buttons}>
          <button
            ref={closeRef}
            className={styles.closeBtn}
            onClick={onClose}
          >
            もう一度挑戦
          </button>
          <button
            className={styles.nextBtn}
            onClick={onNext}
          >
            次のチャレンジへ →
          </button>
        </div>
      </div>
    </div>
  )
}
