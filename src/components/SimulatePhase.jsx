import React, { useState, useCallback, useEffect, useRef } from 'react';
import { narrate, stopNarration, sounds } from '../utils/audio';
import { celebrate, cheer } from '../utils/audio';
import { simulateStation1Intro, simulateStation2Intro, simulateStation3Intro } from '../utils/narration';

const STATIONS = [
  { id: 0, title: 'Fold the Wing', subtitle: 'Concrete Balance', icon: '🦋' },
  { id: 1, title: 'Symmetry Sort', subtitle: 'Classification', icon: '🧺' },
  { id: 2, title: 'Find the Line', subtitle: 'Lines of Symmetry', icon: '📏' },
];

// ═══════════════════════════════════════════════════
// STATION 1: Fold the Wing (Concrete Symmetry)
// ═══════════════════════════════════════════════════
const S1_ROUNDS = [
  { id: 0, name: 'Golden Butterfly', emojiLeft: '🦋', emojiRight: '🦋', isSymmetrical: true, desc: 'A beautiful golden butterfly.' },
  { id: 1, name: 'Lopsided Leaf', emojiLeft: '🍃', emojiRight: '🍂', isSymmetrical: false, desc: 'A green leaf on one side, a brown leaf on the other.' },
  { id: 2, name: 'Magic Heart', emojiLeft: '💖', emojiRight: '💖', isSymmetrical: true, desc: 'A shiny crystal heart.' },
];

function Station1({ audioEnabled, onNext }) {
  const [round, setRound] = useState(0);
  const [isFolded, setIsFolded] = useState(false);
  const [userAnswer, setUserAnswer] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [done, setDone] = useState(false);
  const narRef = useRef(null);

  const r = S1_ROUNDS[round];

  useEffect(() => {
    setIsFolded(false);
    setUserAnswer(null);
    setFeedback('');
    setDone(false);
  }, [round]);

  useEffect(() => {
    if (audioEnabled) {
      narRef.current = narrate(simulateStation1Intro(), true);
    }
    return () => { narRef.current?.cancel(); };
  }, [round, audioEnabled]);

  const handleFold = () => {
    sounds.click();
    setIsFolded(!isFolded);
  };

  const handleAnswer = (val) => {
    if (done) return;
    setUserAnswer(val);
    const correct = val === r.isSymmetrical;

    if (correct) {
      sounds.correct();
      setFeedback(val ? "Yes! The wings match exactly! It is symmetrical! 🎉" : "Yes! The wings do not match. It is not symmetrical! 🍃");
      setDone(true);
      narRef.current?.cancel();
      if (audioEnabled) {
        narRef.current = narrate([
          celebrate(val ? "Excellent! Symmetrical shapes match exactly when folded." : "Great job! Those shapes are different, so they are not symmetrical.")
        ], true);
      }
    } else {
      sounds.wrong();
      setFeedback("Hmm, try folding the wing again to check if they match exactly!");
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="station-header"><h2>🦋 Fold the Wing</h2></div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
        Fold the wing to test for symmetry! Do the left and right halves match exactly?
      </p>

      {/* Interactive Foldable Wing Area */}
      <div style={{ display: 'flex', justifyContent: 'center', margin: '24px 0' }}>
        <div style={{
          position: 'relative',
          width: 240,
          height: 160,
          background: 'rgba(255, 255, 255, 0.05)',
          border: '2px dashed rgba(255, 255, 255, 0.12)',
          borderRadius: 20,
          overflow: 'hidden',
          display: 'flex',
          perspective: 1000,
        }}>
          {/* Left Wing (Stationary) */}
          <div style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            fontSize: '5rem',
            paddingRight: 10,
            userSelect: 'none',
          }}>
            {r.emojiLeft}
          </div>

          {/* Vertical Fold Line */}
          <div style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            width: 4,
            height: '100%',
            background: 'var(--coral)',
            transform: 'translateX(-50%)',
            boxShadow: '0 0 10px var(--coral)',
            zIndex: 10,
          }} />

          {/* Right Wing (Foldable) */}
          <div style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            fontSize: '5rem',
            paddingLeft: 10,
            transformOrigin: 'left center',
            transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
            transform: isFolded ? 'rotateY(-180deg)' : 'rotateY(0deg)',
            backfaceVisibility: 'hidden',
            userSelect: 'none',
          }}>
            {r.emojiRight}
          </div>
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <button className="btn btn-secondary" onClick={handleFold}>
          {isFolded ? '🔓 Unfold Wing' : '🔒 Fold Wing'}
        </button>
      </div>

      <div style={{ marginBottom: 24 }}>
        <p style={{ fontWeight: 700, marginBottom: 12 }}>Do the halves match exactly when folded?</p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
          <button
            className={`btn btn-sm ${userAnswer === true ? (r.isSymmetrical ? 'btn-green' : 'btn-primary') : 'btn-outline'}`}
            onClick={() => handleAnswer(true)}
            disabled={done}
          >
            Yes, Symmetrical!
          </button>
          <button
            className={`btn btn-sm ${userAnswer === false ? (!r.isSymmetrical ? 'btn-green' : 'btn-primary') : 'btn-outline'}`}
            onClick={() => handleAnswer(false)}
            disabled={done}
          >
            No, Not Symmetrical
          </button>
        </div>
      </div>

      {feedback && (
        <p style={{
          color: done ? 'var(--green-light)' : 'var(--coral)',
          fontWeight: 700,
          fontSize: '1rem',
          margin: '12px 0',
          animation: 'bounceIn 0.3s',
        }}>
          {feedback}
        </p>
      )}

      {done && (
        <div style={{ marginTop: 16, animation: 'bounceIn 0.5s' }}>
          <button className={`btn ${round < 2 ? 'btn-outline' : 'btn-primary'}`} onClick={() => round < 2 ? setRound(r => r + 1) : onNext()}>
            {round < 2 ? 'Try Another →' : 'Next Station →'}
          </button>
        </div>
      )}

      <div style={{ marginTop: 16, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Round {round + 1} / 3</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// STATION 2: Symmetry Sort (Classification)
// ═══════════════════════════════════════════════════
const S2_ITEMS = [
  { item: '🦋', sym: true, label: 'Butterfly' },
  { item: '📐', sym: false, label: 'Lopsided Triangle' },
  { item: '⭐', sym: true, label: 'Star' },
  { item: '🚩', sym: false, label: 'Lopsided Flag' },
  { item: '🌸', sym: true, label: 'Flower' },
  { item: '🪚', sym: false, label: 'Lopsided Saw' },
  { item: '💎', sym: true, label: 'Crystal' },
];

function Station2({ audioEnabled, onNext }) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userSelection, setUserSelection] = useState(null);
  const [done, setDone] = useState(false);
  const [feedback, setFeedback] = useState('');
  const narRef = useRef(null);

  const currentItem = S2_ITEMS[index];

  useEffect(() => {
    if (audioEnabled) {
      narRef.current = narrate(simulateStation2Intro(), true);
    }
    return () => { narRef.current?.cancel(); };
  }, [audioEnabled]);

  const handleSort = (isSym) => {
    if (done) return;
    setUserSelection(isSym);
    const correct = isSym === currentItem.sym;

    if (correct) {
      sounds.correct();
      setScore(s => s + 1);
      setFeedback(`Correct! The ${currentItem.label} ${isSym ? 'has' : 'does not have'} symmetry! ✨`);
    } else {
      sounds.wrong();
      setFeedback(`Oops! The ${currentItem.label} is actually ${currentItem.sym ? 'symmetrical' : 'not symmetrical'}.`);
    }

    setTimeout(() => {
      setUserSelection(null);
      setFeedback('');
      if (index + 1 < S2_ITEMS.length) {
        setIndex(i => i + 1);
      } else {
        setDone(true);
        if (audioEnabled) {
          narRef.current = narrate([celebrate("Fantastic sorting! You can spot symmetrical shapes easily now.")], true);
        }
      }
    }, 2000);
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="station-header"><h2>🧺 Symmetry Sort</h2></div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
        Is the item symmetrical or not symmetrical? Tap a basket to sort!
      </p>

      {/* Floating Active Item */}
      {!done && (
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          border: '2px solid rgba(255, 255, 255, 0.12)',
          borderRadius: 24,
          padding: 24,
          maxWidth: 180,
          margin: '20px auto',
          fontSize: '4.5rem',
          animation: 'float 3s ease-in-out infinite',
        }}>
          {currentItem.item}
        </div>
      )}

      {/* Baskets Grid */}
      <div className="sorting-grid">
        {/* Symmetrical Basket */}
        <div
          className={`sorting-basket ${userSelection === true ? 'hovered' : ''}`}
          onClick={() => handleSort(true)}
          style={{ cursor: done ? 'default' : 'pointer' }}
        >
          <span style={{ fontSize: '2.5rem' }}>🧺</span>
          <span className="basket-title" style={{ color: 'var(--green-light)' }}>Symmetrical</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Matching Halves</span>
        </div>

        {/* Not Symmetrical Basket */}
        <div
          className={`sorting-basket ${userSelection === false ? 'hovered' : ''}`}
          onClick={() => handleSort(false)}
          style={{ cursor: done ? 'default' : 'pointer' }}
        >
          <span style={{ fontSize: '2.5rem' }}>🧺</span>
          <span className="basket-title" style={{ color: 'var(--coral)' }}>Not Symmetrical</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Lopsided / Unequal</span>
        </div>
      </div>

      {feedback && (
        <p style={{
          color: userSelection === currentItem.sym ? 'var(--green-light)' : 'var(--coral)',
          fontWeight: 700,
          fontSize: '1rem',
          marginTop: 20,
          animation: 'bounceIn 0.3s',
        }}>
          {feedback}
        </p>
      )}

      {done && (
        <div style={{ marginTop: 24, animation: 'bounceIn 0.5s' }}>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--green-light)', marginBottom: 12 }}>
            Successfully Sorted! Score: {score} / {S2_ITEMS.length} 🏆
          </div>
          <button className="btn btn-primary" onClick={onNext}>
            Next Station →
          </button>
        </div>
      )}

      {!done && (
        <div style={{ marginTop: 16, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Item {index + 1} / {S2_ITEMS.length}</div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════
// STATION 3: Find the Line (Lines of Symmetry)
// ═══════════════════════════════════════════════════
const S3_ROUNDS = [
  { shape: '🅰️', lines: ['Vertical'], answer: 'Vertical', desc: 'The uppercase letter A.' },
  { shape: '▤', lines: ['Horizontal'], answer: 'Horizontal', desc: 'A horizontal window grid.' },
  { shape: '🎴', lines: ['Vertical', 'Horizontal'], answer: 'Both', desc: 'A decorative symmetrical card.' },
];

function Station3({ audioEnabled, onComplete }) {
  const [round, setRound] = useState(0);
  const [selectedLine, setSelectedLine] = useState('');
  const [previewLine, setPreviewLine] = useState('');
  const [feedback, setFeedback] = useState('');
  const [done, setDone] = useState(false);
  const narRef = useRef(null);

  const r = S3_ROUNDS[round];

  useEffect(() => {
    setSelectedLine('');
    setPreviewLine('');
    setFeedback('');
    setDone(false);
  }, [round]);

  useEffect(() => {
    if (audioEnabled) {
      narRef.current = narrate(simulateStation3Intro(), true);
    }
    return () => { narRef.current?.cancel(); };
  }, [round, audioEnabled]);

  const handleSelect = (line) => {
    if (done) return;
    sounds.click();
    setSelectedLine(line);
    setPreviewLine(line);

    const isCorrect = line === r.answer;
    if (isCorrect) {
      sounds.correct();
      setFeedback("Yes! That line divides the shape into mirror halves! 🎉");
      setDone(true);
      narRef.current?.cancel();
      if (audioEnabled) {
        narRef.current = narrate([celebrate(`Correct! That is the line of symmetry.`)], true);
      }
    } else {
      sounds.wrong();
      setFeedback("Oops! That line does not create matching mirror halves. Try another line!");
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="station-header"><h2>📏 Find the Line</h2></div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
        Identify the correct line(s) of symmetry for this shape!
      </p>

      {/* Interactive Shape Display with Dashed Lines */}
      <div style={{ display: 'flex', justifyContent: 'center', margin: '24px 0' }}>
        <div style={{
          position: 'relative',
          width: 160,
          height: 160,
          background: 'rgba(255, 255, 255, 0.05)',
          border: '2px solid rgba(255, 255, 255, 0.12)',
          borderRadius: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '6rem',
          userSelect: 'none',
        }}>
          {r.shape}

          {/* Vertical line overlay */}
          {(previewLine === 'Vertical' || previewLine === 'Both') && (
            <div style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              width: 0,
              height: '100%',
              borderLeft: '4px dashed var(--gold)',
              transform: 'translateX(-50%)',
              boxShadow: '0 0 10px var(--gold-glow)',
            }} />
          )}

          {/* Horizontal line overlay */}
          {(previewLine === 'Horizontal' || previewLine === 'Both') && (
            <div style={{
              position: 'absolute',
              top: '50%',
              left: 0,
              width: '100%',
              height: 0,
              borderTop: '4px dashed var(--gold)',
              transform: 'translateY(-50%)',
              boxShadow: '0 0 10px var(--gold-glow)',
            }} />
          )}
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <p style={{ fontWeight: 700, marginBottom: 12 }}>Which line(s) of symmetry does this shape have?</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, maxWidth: 300, margin: '0 auto' }}>
          {['Vertical', 'Horizontal', 'Both', 'None'].map(line => (
            <button
              key={line}
              className={`btn btn-sm ${selectedLine === line ? (line === r.answer ? 'btn-green' : 'btn-primary') : 'btn-outline'}`}
              onClick={() => handleSelect(line)}
              disabled={done}
              onMouseEnter={() => !done && setPreviewLine(line)}
              onMouseLeave={() => !done && setPreviewLine(selectedLine)}
            >
              {line}
            </button>
          ))}
        </div>
      </div>

      {feedback && (
        <p style={{
          color: done ? 'var(--green-light)' : 'var(--coral)',
          fontWeight: 700,
          fontSize: '1rem',
          margin: '12px 0',
          animation: 'bounceIn 0.3s',
        }}>
          {feedback}
        </p>
      )}

      {done && (
        <div style={{ marginTop: 24, animation: 'bounceIn 0.5s' }}>
          {round < 2 ? (
            <button className="btn btn-outline" onClick={() => setRound(r => r + 1)}>
              Try Another →
            </button>
          ) : (
            <button className="btn btn-primary btn-lg" onClick={() => { stopNarration(); onComplete(); }}>
              🎉 Complete Simulation!
            </button>
          )}
        </div>
      )}

      <div style={{ marginTop: 16, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Round {round + 1} / 3</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// Main SimulatePhase
// ═══════════════════════════════════════════════════
export default function SimulatePhase({ onComplete, audioEnabled }) {
  const [station, setStation] = useState(0);
  const nextStation = useCallback(() => { if (station < 2) setStation(s => s + 1); }, [station]);

  return (
    <div className="simulate-phase">
      <div className="simulate-header">
        <h3 className="simulate-label">🧪 Simulate</h3>
        <p className="simulate-sublabel">Explore and discover — no wrong answers!</p>
      </div>
      <div className="progress-dots">
        {STATIONS.map((s, i) => (
          <div key={i} className="simulate-dot-wrapper" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div className={`progress-dot ${i === station ? 'active' : i < station ? 'completed' : ''}`}
                 style={{
                   width: 14,
                   height: 14,
                   borderRadius: '50%',
                   background: i === station ? 'var(--blue-light)' : i < station ? 'var(--green-light)' : 'rgba(255,255,255,0.2)',
                   boxShadow: i === station ? '0 0 10px var(--blue-light-glow)' : 'none',
                   transition: 'all 0.3s ease'
                 }} />
            <span style={{ fontSize: '1.2rem', marginTop: 4 }}>{s.icon}</span>
            <span style={{ fontSize: '0.75rem', color: i === station ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: i === station ? 700 : 400 }}>{s.title}</span>
          </div>
        ))}
      </div>
      <div className="glass-card" style={{ maxWidth: 750, width: '100%', animation: 'slideUp 0.4s ease', margin: '0 auto' }}>
        {station === 0 && <Station1 audioEnabled={audioEnabled} onNext={nextStation} />}
        {station === 1 && <Station2 audioEnabled={audioEnabled} onNext={nextStation} />}
        {station === 2 && <Station3 audioEnabled={audioEnabled} onComplete={onComplete} />}
      </div>
    </div>
  );
}
