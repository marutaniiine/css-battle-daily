import { useState } from 'react'
import type { Challenge } from '../data/challenges'
import type { ScoreRecord } from '../App'
import styles from './ChallengeList.module.css'

interface ChallengeListProps {
  challenges: Challenge[]
  records: ScoreRecord[]
  currentId: string
  dailyId: string
  onSelect: (c: Challenge) => void
}

type Filter = 'all' | 'Easy' | 'Medium' | 'Hard' | 'cleared' | 'uncleared'

export default function ChallengeList({
  challenges,
  records,
  currentId,
  dailyId,
  onSelect,
}: ChallengeListProps) {
  const [filter, setFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')

  const recordMap = new Map(records.map(r => [r.challengeId, r]))

  const filtered = challenges.filter(c => {
    if (search) {
      const q = search.toLowerCase()
      if (!c.title.toLowerCase().includes(q) && !c.tags.join('').toLowerCase().includes(q)) {
        return false
      }
    }
    const record = recordMap.get(c.id)
    if (filter === 'cleared') return record && record.score >= 90
    if (filter === 'uncleared') return !record || record.score < 90
    if (filter === 'Easy' || filter === 'Medium' || filter === 'Hard') {
      return c.difficulty === filter
    }
    return true
  })

  const totalCleared = records.filter(r => r.score >= 90).length

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>📚 チャレンジ一覧</h2>
        <div className={styles.progress}>
          <span className={styles.progressText}>{totalCleared} / {challenges.length} クリア</span>
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{ width: `${(totalCleared / challenges.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className={styles.filters}>
        <input
          type="text"
          className={styles.search}
          placeholder="🔍 タイトル・タグで検索"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className={styles.filterBtns}>
          {(['all', 'Easy', 'Medium', 'Hard', 'cleared', 'uncleared'] as Filter[]).map(f => (
            <button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.active : ''} ${styles[`filter-${f.toLowerCase()}`] || ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'すべて' : f === 'cleared' ? '✅ クリア済' : f === 'uncleared' ? '🔒 未クリア' : f}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.list}>
        {filtered.map(c => {
          const record = recordMap.get(c.id)
          const cleared = record && record.score >= 90
          const isDaily = c.id === dailyId
          const isCurrent = c.id === currentId

          return (
            <button
              key={c.id}
              className={`${styles.card} ${isCurrent ? styles.current : ''} ${cleared ? styles.cleared : ''}`}
              onClick={() => onSelect(c)}
              aria-label={`${c.title} を選択`}
            >
              <div className={styles.cardTop}>
                <div className={styles.cardTitle}>
                  {isDaily && <span className={styles.dailyDot}>📅</span>}
                  {cleared && <span className={styles.clearMark}>✅</span>}
                  {c.title}
                </div>
                <span className={`${styles.diff} ${styles[`diff${c.difficulty}`]}`}>
                  {c.difficulty}
                </span>
              </div>
              <div className={styles.cardDesc}>{c.description}</div>
              <div className={styles.cardBottom}>
                <div className={styles.tags}>
                  {c.tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
                </div>
                {record ? (
                  <span className={`${styles.score} ${cleared ? styles.scoreCleared : ''}`}>
                    {record.score}%
                  </span>
                ) : (
                  <span className={styles.noScore}>未挑戦</span>
                )}
              </div>
            </button>
          )
        })}
        {filtered.length === 0 && (
          <div className={styles.empty}>該当するチャレンジがありません</div>
        )}
      </div>
    </div>
  )
}
