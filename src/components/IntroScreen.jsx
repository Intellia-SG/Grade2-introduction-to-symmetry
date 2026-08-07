import { useEffect, useRef } from 'react';
import { narrate, stopNarration } from '../utils/audio';
import { introNarration } from '../utils/narration';

const JOURNEY_PHASES = [
  { icon: '🔍', label: 'Wonder',   desc: 'A mirror mystery!' },
  { icon: '📖', label: 'Story',    desc: 'Restore the crystals' },
  { icon: '🧪', label: 'Simulate', desc: 'Fold & mirror shapes' },
  { icon: '🎮', label: 'Practice', desc: '40 fun challenges' },
  { icon: '📓', label: 'Reflect',  desc: 'Quiz & review' },
];

export default function IntroScreen({ onStart, audioEnabled }) {
  const narrationRef = useRef(null);

  useEffect(() => {
    if (audioEnabled) {
      const timer = setTimeout(() => {
        narrationRef.current = narrate(introNarration(), true);
      }, 200);
      return () => {
        clearTimeout(timer);
        narrationRef.current?.cancel();
        stopNarration();
      };
    }
  }, [audioEnabled]);

  const handleStart = () => {
    narrationRef.current?.cancel();
    stopNarration();
    onStart();
  };

  return (
    <div className="intro-screen">
      {/* Grade badge */}
      <div className="intro-badge">
        ✨ &nbsp;Grade 2 Maths
      </div>

      {/* Title */}
      <h1 className="intro-title">Introduction to Symmetry</h1>

      {/* Subtitle */}
      <p className="intro-subtitle">
        Lines of Symmetry, Patterns &amp; Mirror Magic!
      </p>

      {/* Description card */}
      <div className="intro-desc-card">
        Help <strong>Pip the Prism</strong> restore balance to the Mirror Crystal Kingdom by folding wings, sorting crystals &amp; painting mirrored patterns! 🦋
      </div>

      {/* Phase cards row */}
      <div className="intro-phase-row">
        {JOURNEY_PHASES.map((p, i) => (
          <div key={i} className="intro-phase-card">
            <div className="intro-phase-icon">{p.icon}</div>
            <div className="intro-phase-label">{p.label}</div>
            <div className="intro-phase-desc">{p.desc}</div>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <button
        className="intro-start-btn"
        onClick={handleStart}
        id="start-journey-btn"
      >
        🚀 Begin Your Journey!
      </button>

      {/* Feature badges */}
      <div className="intro-feature-row">
        <div className="intro-feature-badge">🗺️ 40 Questions</div>
        <div className="intro-feature-badge">🦋 Line Symmetry</div>
        <div className="intro-feature-badge">🏅 Badges &amp; XP</div>
      </div>
    </div>
  );
}
