import { useState, useEffect, useCallback, useRef } from 'react';
import { narrate, stopNarration } from '../utils/audio';
import { wonderNarration, wonderDiscoverNarration } from '../utils/narration';

const WONDER_QUESTIONS = [
  {
    question: "Look at the butterfly wings. Can we fold them so both sides match exactly?",
    subtext: "When both halves of a shape match perfectly, we call it symmetry!",
    emoji: "🦋",
    bgEmojis: ["🦋", "🌸", "✨", "💎"],
  },
  {
    question: "A starfish lives in Reflection Lake. Can you draw a line that cuts it into two matching halves?",
    subtext: "Matching halves make a shape balanced and symmetrical!",
    emoji: "⭐",
    bgEmojis: ["⭐", "🌊", "✨", "🐠"],
  },
  {
    question: "Look at this leaf. If we fold it down the center line, do both sides match?",
    subtext: "Folding is a fun way to test for lines of symmetry!",
    emoji: "🍁",
    bgEmojis: ["🍁", "🍂", "✨", "🌲"],
  },
  {
    question: "Look at this shining crystal. Can we place a mirror down the middle to see the whole crystal?",
    subtext: "A mirror line splits a symmetrical shape into two matching mirror images!",
    emoji: "💎",
    bgEmojis: ["💎", "🔮", "✨", "⚡"],
  },
  {
    question: "Look at the letter A. Does its left side mirror its right side?",
    subtext: "Symmetry is in shapes, letters, numbers, and nature all around us!",
    emoji: "🅰️",
    bgEmojis: ["🅰️", "✏️", "✨", "🏫"],
  },
];

export default function WonderPhase({ onComplete, audioEnabled }) {
  const [wonder] = useState(() => WONDER_QUESTIONS[Math.floor(Math.random() * WONDER_QUESTIONS.length)]);
  const [stage, setStage] = useState(0);
  const [particles, setParticles] = useState([]);
  const narrationRef = useRef(null);
  // Guard ref — prevents onComplete from firing more than once
  const calledRef = useRef(false);

  useEffect(() => {
    calledRef.current = false;
    const p = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      emoji: wonder.bgEmojis[i % wonder.bgEmojis.length],
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 12,
      size: 1.2 + Math.random() * 1.5,
    }));
    setParticles(p);
  }, [wonder]);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 300);
    const t2 = setTimeout(() => setStage(2), 1200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  useEffect(() => {
    if (stage === 1 && audioEnabled) {
      narrationRef.current = narrate(
        wonderNarration(wonder.question, wonder.subtext),
        true
      );
    }
    return () => { narrationRef.current?.cancel(); };
  }, [stage, wonder.question, wonder.subtext, audioEnabled]);

  const handleDiscover = useCallback(() => {
    narrationRef.current?.cancel();
    stopNarration();

    // Only call onComplete ONCE — whichever fires first (audio resolve or timeout)
    const done = () => {
      if (!calledRef.current) {
        calledRef.current = true;
        onComplete();
      }
    };

    if (audioEnabled) {
      const n = narrate(wonderDiscoverNarration(), true);
      n.promise.then(done);
      // Safety fallback in case audio is slow or blocked
      setTimeout(done, 2500);
    } else {
      setTimeout(done, 400);
    }
  }, [onComplete, audioEnabled]);

  return (
    <div className="wonder-phase">
      <div className="wonder-particles">
        {particles.map(p => (
          <span key={p.id} className="wonder-particle" style={{
            left: `${p.x}%`, top: `${p.y}%`,
            animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s`,
            fontSize: `${p.size}rem`,
          }}>{p.emoji}</span>
        ))}
      </div>
      <div className="wonder-content">
        <div className={`wonder-qmark ${stage >= 1 ? 'revealed' : ''}`}>
          <span className="wonder-qmark-icon">?</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: stage >= 1 ? 1 : 0, transition: 'opacity 0.5s ease' }}>
          <div className="mascot">💎</div>
          <div className="speech-bubble">Hmm... I wonder... 🤔</div>
        </div>
        <div className={`wonder-question-card ${stage >= 1 ? 'visible' : ''}`}>
          <div className="wonder-emoji">{wonder.emoji}</div>
          <h2 className="wonder-question-text">{wonder.question}</h2>
          <p className="wonder-subtext">{wonder.subtext}</p>
        </div>
        <button
          className={`btn btn-wonder ${stage >= 2 ? 'visible' : ''}`}
          onClick={handleDiscover}
          id="discover-btn"
        >
          <span>✨</span>
          Let's Discover!
          <span>✨</span>
        </button>
      </div>
    </div>
  );
}
