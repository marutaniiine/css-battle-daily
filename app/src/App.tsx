import { useState, useEffect, useRef, useCallback } from 'react'

// CSS keyword-based scorer
// Extracts meaningful values from target CSS and checks what % user matched
function scoreCss(targetCss: string, userCss: string): number {
  if (!userCss.trim()) return 0

  // Normalize: lowercase, remove comments, collapse whitespace
  const norm = (css: string) =>
    css.toLowerCase().replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ')

  const t = norm(targetCss)
  const u = norm(userCss)

  // Extract CSS value tokens (colors, numbers with units, keywords)
  const tokenRegex = /#[0-9a-f]{3,8}|rgba?\([^)]+\)|hsla?\([^)]+\)|\b\d+(?:\.\d+)?(?:px|%|vh|vw|em|rem|deg)\b|border-radius|border-top|border-left|border-right|border-bottom|clip-path|background-image|background-color|background|transform|box-shadow|text-shadow|conic-gradient|radial-gradient|linear-gradient|repeating-linear-gradient|repeating-conic-gradient|50%\b|rotate|translate|scale|polygon|circle|ellipse|inset/g

  const targetTokens = [...new Set(t.match(tokenRegex) ?? [])]
  if (targetTokens.length === 0) return 50

  let matched = 0
  for (const token of targetTokens) {
    if (u.includes(token)) matched++
  }

  const baseScore = Math.round((matched / targetTokens.length) * 100)

  // Bonus: if user has at least 3 lines, add up to 10 points for effort
  const lines = userCss.trim().split('\n').filter(l => l.trim()).length
  const effortBonus = Math.min(lines * 2, 10)

  return Math.min(baseScore + effortBonus, 100)
}
import './App.css'
import { CHALLENGES, getDailyChallenge } from './data/challenges'
import type { Challenge } from './data/challenges'
import Editor from './components/Editor'
import Preview from './components/Preview'
import ScoreDisplay from './components/ScoreDisplay'
import ChallengeList from './components/ChallengeList'
import ResultModal from './components/ResultModal'

type Tab = 'battle' | 'archive'

export interface ScoreRecord {
  challengeId: string
  score: number
  code: string
  date: string
}

function App() {
  const [tab, setTab] = useState<Tab>('battle')
  const [currentChallenge, setCurrentChallenge] = useState<Challenge>(() => getDailyChallenge())
  const [userCss, setUserCss] = useState('')
  const [score, setScore] = useState<number | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [records, setRecords] = useState<ScoreRecord[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('css-battle-records') || '[]')
    } catch { return [] }
  })
  const [showHint, setShowHint] = useState(false)
  const [streak, setStreak] = useState(0)

  const targetIframeRef = useRef<HTMLIFrameElement>(null)
  const userIframeRef = useRef<HTMLIFrameElement>(null)

  // Calculate streak
  useEffect(() => {
    const today = new Date().toDateString()
    const dates = [...new Set(records.map(r => new Date(r.date).toDateString()))]
    let s = 0
    let d = new Date()
    for (let i = 0; i < 365; i++) {
      if (dates.includes(d.toDateString())) {
        s++
        d.setDate(d.getDate() - 1)
      } else if (d.toDateString() === today) {
        d.setDate(d.getDate() - 1)
      } else break
    }
    setStreak(s)
  }, [records])

  const bestScore = records.find(r => r.challengeId === currentChallenge.id)?.score ?? null

  const handleRun = useCallback(async () => {
    if (isCalculating) return
    setIsCalculating(true)
    setScore(null)

    // Short delay to feel responsive
    await new Promise(r => setTimeout(r, 400))

    try {
      const calcScore = scoreCss(currentChallenge.targetCss, userCss)
      setScore(calcScore)

      // Save record
      const newRecord: ScoreRecord = {
        challengeId: currentChallenge.id,
        score: calcScore,
        code: userCss,
        date: new Date().toISOString(),
      }
      setRecords(prev => {
        // Keep best per challenge
        const filtered = prev.filter(r => r.challengeId !== currentChallenge.id)
        const existing = prev.find(r => r.challengeId === currentChallenge.id)
        const keep = existing && existing.score > calcScore ? existing : newRecord
        const next = [...filtered, keep]
        localStorage.setItem('css-battle-records', JSON.stringify(next))
        return next
      })

      if (calcScore >= 90) {
        setShowResult(true)
      }
    } finally {
      setIsCalculating(false)
    }
  }, [isCalculating, currentChallenge.id, userCss])

  const handleSelectChallenge = (c: Challenge) => {
    setCurrentChallenge(c)
    setUserCss('')
    setScore(null)
    setShowHint(false)
    setTab('battle')
  }

  const handleReset = () => {
    setUserCss('')
    setScore(null)
    setShowHint(false)
  }

  const dailyChallenge = getDailyChallenge()
  const isDaily = currentChallenge.id === dailyChallenge.id

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="logo">
          <span className="logo-icon">⚔️</span>
          <span className="logo-text">CSS Battle Daily</span>
        </div>
        <div className="header-meta">
          <span className="streak-badge" title="連続挑戦日数">
            🔥 {streak}日連続
          </span>
          <button
            className={`tab-btn ${tab === 'battle' ? 'active' : ''}`}
            onClick={() => setTab('battle')}
          >
            ⚔️ Battle
          </button>
          <button
            className={`tab-btn ${tab === 'archive' ? 'active' : ''}`}
            onClick={() => setTab('archive')}
          >
            📚 Archive
          </button>
        </div>
      </header>

      {tab === 'battle' && (
        <main className="battle-layout">
          {/* Challenge Info */}
          <section className="challenge-info">
            <div className="challenge-header">
              <div className="challenge-meta">
                {isDaily && <span className="daily-badge">📅 Today's Challenge</span>}
                <span className={`difficulty-badge diff-${currentChallenge.difficulty.toLowerCase()}`}>
                  {currentChallenge.difficulty}
                </span>
                {currentChallenge.tags.map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              <h1 className="challenge-title">{currentChallenge.title}</h1>
              <p className="challenge-desc">{currentChallenge.description}</p>
            </div>
            <div className="challenge-actions">
              {bestScore !== null && (
                <span className="best-score">Best: {bestScore}%</span>
              )}
              <button
                className="hint-btn"
                onClick={() => setShowHint(v => !v)}
              >
                {showHint ? '💡 ヒントを隠す' : '💡 ヒントを見る'}
              </button>
              <button className="reset-btn" onClick={handleReset}>↺ リセット</button>
            </div>
            {showHint && (
              <div className="hint-box">
                💡 {currentChallenge.hint}
              </div>
            )}
          </section>

          {/* Preview Area */}
          <section className="preview-area">
            <div className="preview-panel">
              <div className="preview-label">🎯 ターゲット</div>
              <Preview
                ref={targetIframeRef}
                html={currentChallenge.targetHtml}
                css={currentChallenge.targetCss}
                bgColor={currentChallenge.bgColor}
              />
            </div>
            <div className="preview-divider">
              <ScoreDisplay
                score={score}
                isCalculating={isCalculating}
                onRun={handleRun}
                hasCode={userCss.trim().length > 0}
              />
            </div>
            <div className="preview-panel">
              <div className="preview-label">✏️ あなたの実装</div>
              <Preview
                ref={userIframeRef}
                html={currentChallenge.targetHtml}
                css={userCss}
                bgColor={currentChallenge.bgColor}
                live
              />
            </div>
          </section>

          {/* Editor */}
          <section className="editor-section">
            <Editor
              value={userCss}
              onChange={setUserCss}
              onRun={handleRun}
            />
          </section>
        </main>
      )}

      {tab === 'archive' && (
        <main className="archive-layout">
          <ChallengeList
            challenges={CHALLENGES}
            records={records}
            currentId={currentChallenge.id}
            dailyId={dailyChallenge.id}
            onSelect={handleSelectChallenge}
          />
        </main>
      )}

      {showResult && (
        <ResultModal
          score={score!}
          challenge={currentChallenge}
          onClose={() => setShowResult(false)}
          onNext={() => {
            setShowResult(false)
            setTab('archive')
          }}
        />
      )}
    </div>
  )
}

export default App
