import { useState, useCallback, useEffect } from 'react';
import FloatingNumbers from './components/FloatingNumbers';
import IntroScreen from './components/IntroScreen';
import WonderPhase from './components/WonderPhase';
import StoryPhase from './components/StoryPhase';
import SimulatePhase from './components/SimulatePhase';
import PlayPhase from './components/PlayPhase';
import ReflectPhase from './components/ReflectPhase';
import { sounds, stopNarration } from './utils/audio';

const PHASES = ['intro', 'wonder', 'story', 'simulate', 'play', 'reflect'];

export default function App() {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [sessionData, setSessionData] = useState({
    score: 0,
    xp: 0,
    maxStreak: 0,
    totalAnswered: 0,
    worldResults: {}
  });

  const activePhase = PHASES[phaseIndex];

  // Stop narration on phase transition
  useEffect(() => {
    stopNarration();
  }, [phaseIndex]);

  const handleToggleAudio = useCallback(() => {
    sounds.click();
    setAudioEnabled(e => !e);
  }, []);

  const handleHome = useCallback(() => {
    sounds.click();
    setPhaseIndex(0);
    setSessionData({
      score: 0,
      xp: 0,
      maxStreak: 0,
      totalAnswered: 0,
      worldResults: {}
    });
  }, []);

  const nextPhase = useCallback(() => {
    sounds.click();
    setPhaseIndex(idx => Math.min(idx + 1, PHASES.length - 1));
  }, []);

  const handleSelectPhase = useCallback((stepNum) => {
    if (stepNum === phaseIndex) return;
    sounds.click();
    stopNarration();
    setPhaseIndex(stepNum);
  }, [phaseIndex]);

  const handlePlayComplete = useCallback((data) => {
    setSessionData(data);
    nextPhase();
  }, [nextPhase]);

  const handleReflectComplete = useCallback(() => {
    sounds.click();
    setPhaseIndex(0); // Restart journey
    setSessionData({
      score: 0,
      xp: 0,
      maxStreak: 0,
      totalAnswered: 0,
      worldResults: {}
    });
  }, []);

  return (
    <div className="app-container">
      {/* Interactive geometric background element */}
      <FloatingNumbers />

      {/* Top Header / Control HUD */}
      <div className="top-controls">
        {phaseIndex > 0 ? (
          <button className="home-btn" onClick={handleHome} title="Go Home">
            🏠
          </button>
        ) : (
          <div style={{ width: 44 }} />
        )}

        {/* journey bar with all 5 learning phases */}
        {phaseIndex > 0 && phaseIndex <= 5 && (
          <div className="journey-bar">
            {['Wonder', 'Story', 'Simulate', 'Practice', 'Reflect'].map((label, idx) => {
              const stepNum = idx + 1;
              const active = phaseIndex === stepNum;
              const completed = phaseIndex > stepNum;
              return (
                <div key={label} style={{ display: 'flex', alignItems: 'center' }}>
                  <button
                    type="button"
                    className={`journey-step-indicator ${active ? 'active' : ''} ${completed ? 'completed' : ''}`}
                    onClick={() => handleSelectPhase(stepNum)}
                    aria-current={active ? 'step' : undefined}
                    title={`Go to ${label}`}
                  >
                    <span>{completed ? '✓' : stepNum}</span>
                    <span>{label}</span>
                  </button>
                  {idx < 4 && <span className="journey-divider">/</span>}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Learning Phase Container — audio btn floats at top-right corner */}
      <div className="content-area-wrapper">
        <button
          className="audio-toggle-btn audio-toggle-floating"
          onClick={handleToggleAudio}
          title="Toggle Speech Narration"
        >
          {audioEnabled ? '🔊' : '🔇'}
        </button>

        <div className="content-area">
          {activePhase === 'intro' && (
            <IntroScreen
              onStart={nextPhase}
              audioEnabled={audioEnabled}
            />
          )}
          {activePhase === 'wonder' && (
            <WonderPhase
              onComplete={nextPhase}
              audioEnabled={audioEnabled}
            />
          )}
          {activePhase === 'story' && (
            <StoryPhase
              onComplete={nextPhase}
              audioEnabled={audioEnabled}
            />
          )}
          {activePhase === 'simulate' && (
            <SimulatePhase
              onComplete={nextPhase}
              audioEnabled={audioEnabled}
            />
          )}
          {activePhase === 'play' && (
            <PlayPhase
              onComplete={handlePlayComplete}
              audioEnabled={audioEnabled}
            />
          )}
          {activePhase === 'reflect' && (
            <ReflectPhase
              onComplete={handleReflectComplete}
              audioEnabled={audioEnabled}
              sessionData={sessionData}
            />
          )}
        </div>
      </div>
    </div>
  );
}
