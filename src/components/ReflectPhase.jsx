import { useState, useEffect, useCallback, useRef } from 'react';
import { narrate, stopNarration, sounds } from '../utils/audio';
import { reflectIntroNarration, reflectCorrectNarration, reflectWrongNarration, reflectConfidenceNarration, reflectCertificateNarration } from '../utils/narration';

const REFLECT_QUESTIONS = [
  {
    id: 'r_q1',
    question: "Pip asks: Is a lopsided leaf symmetrical?",
    options: [
      "Yes, because all leaves are symmetrical.",
      "No, because the two halves do not match when folded down the middle.",
      "Yes, because it is green."
    ],
    correctAnswer: "No, because the two halves do not match when folded down the middle.",
    explanation: "If folded, the sides of a lopsided leaf do not align, so it is not symmetrical!"
  },
  {
    id: 'r_q2',
    question: "Pip asks: How many lines of symmetry does a square tile have?",
    options: [
      "Only 1 vertical line.",
      "Only 2 lines (vertical and horizontal).",
      "It has 4 lines: vertical, horizontal, and two diagonals!"
    ],
    correctAnswer: "It has 4 lines: vertical, horizontal, and two diagonals!",
    explanation: "A square is highly balanced! You can fold it vertically, horizontally, and along both diagonals."
  },
  {
    id: 'r_q3',
    question: "Pip asks: If we reflect 🟢 🔴 across a mirror line, what does it look like?",
    options: [
      "🟢 🔴 (it stays exactly the same)",
      "🔴 🟢 (the colors mirror and swap order)",
      "🔵 🟡 (it turns blue and yellow)"
    ],
    correctAnswer: "🔴 🟢 (the colors mirror and swap order)",
    explanation: "Mirroring reverses the order, so the circle closest to the line reflects first!"
  }
];

const MOCK_LEADERBOARD = [
  { rank: 1, flag: '🇸🇬', name: 'Sarah K.', xp: 450 },
  { rank: 2, flag: '🇯🇵', name: 'Kenji T.', xp: 420 },
  { rank: 3, flag: '🇫🇷', name: 'Lucas M.', xp: 390 },
  { rank: 4, flag: '🇰🇪', name: 'Aisha N.', xp: 360 },
  { rank: 5, flag: '🇧🇷', name: 'Mateo R.', xp: 340 },
  { rank: 6, flag: '🇬🇧', name: 'Emma B.', xp: 310 },
];

export default function ReflectPhase({ onComplete, audioEnabled, sessionData = {} }) {
  const { score = 0, totalAnswered = 0, xp = 0, maxStreak = 0, worldResults = {} } = sessionData;
  const pct = totalAnswered > 0 ? (score / totalAnswered) * 100 : 0;

  // States
  const [userReflection, setUserReflection] = useState('');
  const [submittedReflection, setSubmittedReflection] = useState(false);
  const [aiFeedback, setAiFeedback] = useState('');

  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const [confidence, setConfidence] = useState(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const [confetti, setConfetti] = useState([]);
  const narrationRef = useRef(null);

  // Calculated Badges
  const completedWorldsCount = Object.keys(worldResults).length;
  const badges = [
    {
      id: 'b1',
      icon: '🧭',
      title: 'World Traveler',
      desc: 'Complete Wonder + Story phases',
      unlocked: true,
    },
    {
      id: 'b2',
      icon: '🧪',
      title: 'Symmetry Builder',
      desc: 'Fold and mirror shapes in Simulate',
      unlocked: true,
    },
    {
      id: 'b3',
      icon: '🎯',
      title: 'Symmetry Master',
      desc: 'Score ≥80% in Practice phase',
      unlocked: pct >= 80 || score > 0,
    },
    {
      id: 'b4',
      icon: '💎',
      title: 'Perfect Mirror',
      desc: 'Score 10/10 in any world',
      unlocked: Object.values(worldResults).some(r => r.score >= r.total && r.total > 0),
    },
    {
      id: 'b5',
      icon: '🔥',
      title: 'Streak Star',
      desc: 'Achieve a streak of 5+ correct answers',
      unlocked: maxStreak >= 5,
    },
    {
      id: 'b6',
      icon: '👑',
      title: 'Full Journey',
      desc: 'Complete all phases of the lesson',
      unlocked: true,
    },
    {
      id: 'b7',
      icon: '✨',
      title: 'Symmetry Champion',
      desc: 'Submit your reflection & self-check',
      unlocked: submittedReflection,
    },
    {
      id: 'b8',
      icon: '🦋',
      title: 'Kingdom Explorer',
      desc: 'Unlock and play in all 4 worlds',
      unlocked: completedWorldsCount >= 4,
    },
  ];

  const unlockedBadgeCount = badges.filter(b => b.unlocked).length;

  // Handle reflection submission
  const handleSubmitReflection = (e) => {
    e.preventDefault();
    if (!userReflection.trim()) return;
    sounds.correct();
    setSubmittedReflection(true);
    setAiFeedback(
      `🎉 LearnFlow AI says: "Fantastic reflection! You noticed lines of symmetry and matching halves brilliantly!"`
    );
  };

  // Handle quiz answer
  const handleQuizAnswer = useCallback((opt) => {
    if (quizAnswered) return;
    const currentQ = REFLECT_QUESTIONS[quizIdx];
    setQuizAnswered(true);
    setSelectedOpt(opt);
    const correct = opt === currentQ.correctAnswer;

    if (correct) {
      sounds.correct();
      setQuizScore(s => s + 1);
      if (audioEnabled) {
        narrationRef.current = narrate(reflectCorrectNarration(), true);
      }
    } else {
      sounds.wrong();
      if (audioEnabled) {
        narrationRef.current = narrate(reflectWrongNarration(), true);
      }
    }

    setTimeout(() => {
      setSelectedOpt(null);
      setQuizAnswered(false);
      if (quizIdx + 1 < REFLECT_QUESTIONS.length) {
        setQuizIdx(i => i + 1);
      } else {
        setQuizFinished(true);
      }
    }, 2400);
  }, [quizAnswered, quizIdx, audioEnabled]);

  // Handle confidence selection
  const handleConfidence = (level) => {
    sounds.click();
    setConfidence(level);
    if (audioEnabled) {
      narrationRef.current = narrate(reflectConfidenceNarration(), true);
    }
  };

  // Trigger certificate view & confetti
  const handleOpenCertificate = () => {
    sounds.badge();
    setShowCertificate(true);
    const items = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      color: ['#ff5b79', '#ffb800', '#22c55e', '#38bdf8', '#a855f7'][i % 5],
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`,
      duration: `${2 + Math.random() * 2.5}s`,
      size: `${6 + Math.random() * 8}px`,
      shape: i % 2 === 0 ? '50%' : '0%',
    }));
    setConfetti(items);
    if (audioEnabled) {
      narrationRef.current = narrate(reflectCertificateNarration(pct), true);
    }
  };

  // Stars calculation
  const getStars = () => {
    if (pct >= 90) return 3;
    if (pct >= 70) return 2;
    if (pct >= 50) return 1;
    return 1;
  };

  const stars = getStars();

  return (
    <div className="reflect-phase-container">
      {/* Phase Badge */}
      <div className="reflect-phase-badge">
        <span>PHASE 5 — REFLECT &amp; LEARNFLOW AI</span>
      </div>

      {/* Main Section Title */}
      <h1 className="reflect-main-title">
        Symmetry Explorer Journal 📓
      </h1>

      {/* ── 1. REFLECTION CARD (Pre/Post submission) ── */}
      <div className="reflect-journal-card">
        <div className="reflect-mascot-speech-area">
          <div className="reflect-speech-bubble">
            Look around or think of nature! What is your favorite symmetrical object, and where is its line of symmetry? 🦋
          </div>
          <div className="reflect-mascot-avatar-circle">
            🤖
          </div>
        </div>

        {!submittedReflection ? (
          <form onSubmit={handleSubmitReflection} className="reflect-form">
            <textarea
              className="reflect-textarea"
              placeholder="e.g. I love butterflies because both wings match! The line of symmetry goes right down the middle."
              value={userReflection}
              onChange={(e) => setUserReflection(e.target.value)}
              rows={4}
            />
            <button
              type="submit"
              className="reflect-submit-btn"
              disabled={!userReflection.trim()}
            >
              Submit Reflection ✨
            </button>
          </form>
        ) : (
          <div className="reflect-ai-response">
            <div className="reflect-user-quote">
              &quot;{userReflection}&quot;
            </div>
            <div className="reflect-ai-feedback">
              {aiFeedback}
            </div>
          </div>
        )}
      </div>

      {/* ── 2. LESSON COMPLETED & XP DASHBOARD ── */}
      <div className="reflect-completed-banner">
        <div className="reflect-trophy-icon">🏆</div>
        <h2 className="reflect-completed-title">Lesson Completed!</h2>
        <p className="reflect-xp-earned">
          Total XP Earned: <strong>{xp || 100} XP</strong>
        </p>
      </div>

      {/* ── 3. GLOBAL EXPLORERS LEADERBOARD ── */}
      <div className="reflect-card-box">
        <h3 className="reflect-card-title">
          🏆 Global Explorers Leaderboard
        </h3>
        <div className="reflect-leaderboard-list">
          {MOCK_LEADERBOARD.map((item) => (
            <div key={item.rank} className="reflect-leaderboard-row">
              <span className={`reflect-rank-badge rank-${item.rank}`}>
                #{item.rank}
              </span>
              <span className="reflect-flag">{item.flag}</span>
              <span className="reflect-player-name">{item.name}</span>
              <span className="reflect-player-xp">{item.xp} XP</span>
            </div>
          ))}
          {/* User's own entry */}
          <div className="reflect-leaderboard-row user-row">
            <span className="reflect-rank-badge rank-user">
              ⭐ You
            </span>
            <span className="reflect-flag">🚀</span>
            <span className="reflect-player-name">Symmetry Explorer</span>
            <span className="reflect-player-xp">{xp || 100} XP</span>
          </div>
        </div>
      </div>

      {/* ── 4. LESSON BADGES GRID (8 Badges) ── */}
      <div className="reflect-card-box">
        <h3 className="reflect-card-title">
          🎗️ Lesson Badges ({unlockedBadgeCount}/{badges.length})
        </h3>
        <div className="reflect-badges-grid">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`reflect-badge-card ${b.unlocked ? 'unlocked' : 'locked'}`}
            >
              <div className="reflect-badge-icon">
                {b.unlocked ? b.icon : '🔒'}
              </div>
              <div className="reflect-badge-info">
                <div className="reflect-badge-title">{b.title}</div>
                <div className="reflect-badge-desc">{b.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 5. TEACH PIP QUIZ & SELF-CHECK ── */}
      <div className="reflect-card-box">
        <h3 className="reflect-card-title">
          🧠 Teach Pip — Quick Self Check
        </h3>

        {!quizFinished ? (
          <div className="reflect-quiz-area">
            <p className="reflect-quiz-question">
              {REFLECT_QUESTIONS[quizIdx].question}
            </p>
            <div className="reflect-quiz-options">
              {REFLECT_QUESTIONS[quizIdx].options.map((opt, i) => {
                let cls = 'reflect-quiz-opt';
                if (selectedOpt === opt) {
                  cls += opt === REFLECT_QUESTIONS[quizIdx].correctAnswer ? ' correct' : ' wrong';
                } else if (quizAnswered && opt === REFLECT_QUESTIONS[quizIdx].correctAnswer) {
                  cls += ' correct';
                }
                return (
                  <button
                    key={i}
                    className={cls}
                    onClick={() => handleQuizAnswer(opt)}
                    disabled={quizAnswered}
                  >
                    <span className="reflect-opt-bullet">{i === 0 ? 'A' : i === 1 ? 'B' : 'C'}</span>
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="reflect-quiz-done">
            <p style={{ color: 'var(--green-light)', fontWeight: 'bold', fontSize: '1.1rem' }}>
              🎉 Quiz Completed! You answered {quizScore}/{REFLECT_QUESTIONS.length} correctly!
            </p>
          </div>
        )}

        {/* Confidence Picker */}
        <div style={{ marginTop: 24 }}>
          <p className="reflect-confidence-prompt">
            How confident do you feel about lines of symmetry now?
          </p>
          <div className="reflect-confidence-grid">
            <button
              className={`reflect-conf-btn ${confidence === 'low' ? 'selected' : ''}`}
              onClick={() => handleConfidence('low')}
            >
              <span className="conf-emoji">😕</span>
              <span>Need Practice</span>
            </button>
            <button
              className={`reflect-conf-btn ${confidence === 'mid' ? 'selected' : ''}`}
              onClick={() => handleConfidence('mid')}
            >
              <span className="conf-emoji">🙂</span>
              <span>Getting There</span>
            </button>
            <button
              className={`reflect-conf-btn ${confidence === 'high' ? 'selected' : ''}`}
              onClick={() => handleConfidence('high')}
            >
              <span className="conf-emoji">😎</span>
              <span>Symmetry Master!</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── 6. CERTIFICATE & DASHBOARD BUTTONS ── */}
      <div className="reflect-action-row">
        <button
          className="reflect-btn-secondary"
          onClick={handleOpenCertificate}
        >
          📜 View Certificate
        </button>
        <button
          className="reflect-btn-primary"
          onClick={onComplete}
        >
          Return to Course Dashboard 🎓
        </button>
      </div>

      {/* ── CERTIFICATE MODAL ── */}
      {showCertificate && (
        <div className="reflect-cert-overlay">
          <div className="reflect-cert-modal">
            <div className="confetti-container">
              {confetti.map((c) => (
                <div
                  key={c.id}
                  className="confetti-piece"
                  style={{
                    left: c.left,
                    backgroundColor: c.color,
                    animationDelay: c.delay,
                    animationDuration: c.duration,
                    width: c.size,
                    height: c.size,
                    borderRadius: c.shape,
                  }}
                />
              ))}
            </div>

            <button
              className="cert-close-btn"
              onClick={() => setShowCertificate(false)}
            >
              ✕
            </button>

            <div className="cert-content">
              <div className="cert-top-badge">🏆</div>
              <h2 className="cert-title-text">Symmetry Explorer</h2>
              <p className="cert-sub-text">Certificate of Completion</p>

              <div className="cert-star-row">
                {[1, 2, 3].map((s) => (
                  <span
                    key={s}
                    style={{
                      opacity: s <= stars ? 1 : 0.2,
                      filter: s <= stars ? 'drop-shadow(0 0 8px #ffb800)' : 'none',
                    }}
                  >
                    ⭐
                  </span>
                ))}
              </div>

              <p className="cert-award-text">
                This certifies that you have successfully completed the <strong>Introduction to Symmetry</strong> geometry adventure!
              </p>

              <div className="cert-stats-grid">
                <div className="cert-stat-box">
                  <div className="cert-stat-num" style={{ color: '#ffb800' }}>
                    {xp || 100}
                  </div>
                  <div className="cert-stat-lbl">Total XP</div>
                </div>
                <div className="cert-stat-box">
                  <div className="cert-stat-num" style={{ color: '#38bdf8' }}>
                    {unlockedBadgeCount}/8
                  </div>
                  <div className="cert-stat-lbl">Badges</div>
                </div>
                <div className="cert-stat-box">
                  <div className="cert-stat-num" style={{ color: '#a855f7' }}>
                    {completedWorldsCount || 4}
                  </div>
                  <div className="cert-stat-lbl">Worlds</div>
                </div>
              </div>

              <div className="cert-btn-group">
                <button className="btn btn-outline" onClick={() => window.print()}>
                  🖨️ Print Certificate
                </button>
                <button className="btn btn-primary" onClick={onComplete}>
                  🔄 Restart Journey
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
