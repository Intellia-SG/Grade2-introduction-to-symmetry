import { useState, useEffect, useCallback, useRef } from 'react';
import { narrate, stopNarration, preloadNarration } from '../utils/audio';
import { getStoryNarration } from '../utils/narration';

const STORY_SLIDES = [
  {
    image: '/images/g1.png',
    slideColor: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
    accentColor: '#818cf8',
    fallbackIcon: '👑',
    fallbackLabel: 'The Balanced Kingdom',
    slideNum: 1,
    title: 'The Balanced Kingdom',
    text: 'Long ago, five enchanted Mirror Crystals kept the Mirror Crystal Kingdom in perfect balance — every bridge, garden, and building stood in flawless symmetry.',
    highlight: 'Every bridge, garden, and building stood in flawless symmetry.',
    mascotText: 'Symmetry makes things beautiful and strong! 💎',
  },
  {
    image: '/images/g2.png',
    slideColor: 'linear-gradient(135deg, #020617 0%, #1e293b 100%)',
    accentColor: '#94a3b8',
    fallbackIcon: '🌪️',
    fallbackLabel: 'The Shattered Crystals',
    slideNum: 2,
    title: 'The Shattered Crystals',
    text: "One stormy night, the Mirror Crystals shattered! The kingdom's balance broke — bridges sit half-built, gardens grow lopsided, and the palace gates won't open.",
    highlight: 'Bridges sit half-built and gardens grow lopsided.',
    mascotText: 'Oh no! We must restore the balance! 🌪️',
  },
  {
    image: '/images/g3.png',
    slideColor: 'linear-gradient(135deg, #1e1b4b 0%, #4c1d95 100%)',
    accentColor: '#c084fc',
    fallbackIcon: '💎',
    fallbackLabel: 'Pip the Prism',
    slideNum: 3,
    title: 'Pip the Prism',
    text: 'A small flying guide named Pip the Prism appears! Pip recruits you as a Symmetry Explorer — the only hero who can see broken balance and repair it.',
    highlight: 'Pip recruits you as a Symmetry Explorer to repair the broken balance.',
    mascotText: "I'll guide you on this quest! 🧭",
  },
  {
    image: '/images/g4.png',
    slideColor: 'linear-gradient(135deg, #064e3b 0%, #065f46 100%)',
    accentColor: '#34d399',
    fallbackIcon: '🦋',
    fallbackLabel: 'Butterfly Meadow',
    slideNum: 4,
    title: 'Butterfly Meadow',
    text: "At Butterfly Meadow, Emma discovers beautiful butterflies. When we fold a butterfly down the center line, both halves match exactly. In math we call this line symmetry!",
    highlight: 'When both halves of a shape match exactly, we call this line symmetry!',
    mascotText: 'Left side mirrors the right side! 🦋',
  },
  {
    image: '/images/g5.png',
    slideColor: 'linear-gradient(135deg, #0f172a 0%, #14532d 100%)',
    accentColor: '#4ade80',
    fallbackIcon: '🍃',
    fallbackLabel: 'The Crystal Forest',
    slideNum: 5,
    title: 'The Crystal Forest',
    text: 'In the Crystal Forest, Sophia finds leaves and crystal patterns. Some leaves are symmetrical, but others are lopsided and not symmetrical. We must sort them to clear the path!',
    highlight: 'Some shapes are symmetrical, but others are not symmetrical.',
    mascotText: 'Look for lopsided shapes! 🍃',
  },
  {
    image: '/images/g6.png',
    slideColor: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 100%)',
    accentColor: '#38bdf8',
    fallbackIcon: '🌊',
    fallbackLabel: 'Reflection Lake',
    slideNum: 6,
    title: 'Reflection Lake',
    text: 'At Reflection Lake, Liam finds lines of symmetry in the water. A line of symmetry can be vertical (straight up and down) or horizontal (straight across).',
    highlight: 'A line of symmetry can be vertical (up and down) or horizontal (across).',
    mascotText: 'Mirror lines are like fold lines! 🌊',
  },
  {
    image: '/images/g7.png',
    slideColor: 'linear-gradient(135deg, #312e81 0%, #581c87 100%)',
    accentColor: '#a78bfa',
    fallbackIcon: '🏔️',
    fallbackLabel: 'Mirror Mountain',
    slideNum: 7,
    title: 'Mirror Mountain',
    text: "On Mirror Mountain, John finds half-completed crystal patterns. Symmetrical patterns have matching halves. Let's paint or place tiles to complete the mirrored patterns!",
    highlight: "Symmetrical patterns have matching halves. Let's complete them!",
    mascotText: 'Match the shapes and colors! 🏔️',
  },
  {
    image: '/images/g8.png',
    slideColor: 'linear-gradient(135deg, #1e1b4b 0%, #831843 100%)',
    accentColor: '#f472b6',
    fallbackIcon: '🏰',
    fallbackLabel: 'Palace of Balance',
    slideNum: 8,
    title: 'The Palace of Balance',
    text: "Now you are ready to enter the Palace of Balance! Symmetry is all around us: in buildings, flowers, and animals. Let's start our quest to restore the Mirror Crystals!",
    highlight: "Let's start our quest to restore the Mirror Crystals!",
    mascotText: 'You will do great! 🚀',
  },
];

export default function StoryPhase({ onComplete, audioEnabled }) {
  const [slide, setSlide] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [textVisible, setTextVisible] = useState(false);
  const [hlVisible, setHlVisible] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const narrationRef = useRef(null);

  const s = STORY_SLIDES[slide];
  const isLast = slide === STORY_SLIDES.length - 1;
  const progress = ((slide + 1) / STORY_SLIDES.length) * 100;

  // Preload next slide audio
  useEffect(() => {
    if (audioEnabled) {
      preloadNarration(getStoryNarration(slide));
      if (slide + 1 < STORY_SLIDES.length) {
        preloadNarration(getStoryNarration(slide + 1));
      }
    }
  }, [slide, audioEnabled]);

  // Reset state on slide change
  useEffect(() => {
    setTextVisible(false);
    setHlVisible(false);
    setImgLoaded(false);
    setImgError(false);

    const t1 = setTimeout(() => setTextVisible(true), 150);
    const t2 = setTimeout(() => setHlVisible(true), 900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [slide]);

  // Play narration when text becomes visible
  useEffect(() => {
    if (textVisible && audioEnabled) {
      narrationRef.current?.cancel();
      narrationRef.current = narrate(getStoryNarration(slide), true);
    }
    return () => { narrationRef.current?.cancel(); };
  }, [textVisible, slide, audioEnabled]);

  const goNext = useCallback(() => {
    if (animating) return;
    narrationRef.current?.cancel();
    stopNarration();
    setAnimating(true);
    setTimeout(() => {
      if (isLast) onComplete();
      else setSlide(i => i + 1);
      setAnimating(false);
    }, 350);
  }, [animating, isLast, onComplete]);

  const goPrev = useCallback(() => {
    if (animating || slide === 0) return;
    narrationRef.current?.cancel();
    stopNarration();
    setAnimating(true);
    setTimeout(() => { setSlide(i => i - 1); setAnimating(false); }, 350);
  }, [animating, slide]);

  return (
    <div className="story-phase">

      {/* ── Top progress bar ── */}
      <div className="story-progress-row">
        <span className="story-progress-label">
          📖 Story — {slide + 1} / {STORY_SLIDES.length}
        </span>
        <div className="story-progress-bar">
          <div className="story-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* ── Main card ── */}
      <div
        className="story-card"
        style={{
          opacity: animating ? 0 : 1,
          transform: animating ? 'scale(0.97) translateY(6px)' : 'scale(1) translateY(0)',
          transition: 'opacity 0.35s ease, transform 0.35s ease',
        }}
      >

        {/* ════ IMAGE ZONE (top half) ════ */}
        <div
          className="story-image-zone"
          style={{ background: s.slideColor }}
        >
          {/* Slide number badge */}
          <div className="story-slide-badge" style={{ borderColor: s.accentColor, color: s.accentColor }}>
            Slide {s.slideNum} / {STORY_SLIDES.length}
          </div>

          {/* Try loading the real image */}
          {!imgError && (
            <img
              key={s.image}
              src={s.image}
              alt={s.title}
              className="story-image"
              style={{ opacity: imgLoaded ? 1 : 0, transition: 'opacity 0.4s ease' }}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
            />
          )}

          {/* Placeholder shown while loading OR when image is missing */}
          {(!imgLoaded || imgError) && (
            <div className="story-image-placeholder">
              <div className="story-placeholder-icon">{s.fallbackIcon}</div>
              <div className="story-placeholder-label" style={{ color: s.accentColor }}>
                {imgError ? '🖼️ Image: ' + s.fallbackLabel : '⏳ Loading image…'}
              </div>
              <div className="story-placeholder-hint">
                {imgError ? `Place sym${s.slideNum}.png in /public/images/` : ''}
              </div>
              {/* Decorative symmetry line */}
              <div className="story-symmetry-line" style={{ background: s.accentColor }} />
            </div>
          )}

          {/* Bottom gradient fade into card body */}
          <div className="story-image-fade" />
        </div>

        {/* ════ TEXT ZONE (bottom half) ════ */}
        <div className="story-text-zone">

          <div>
            <h2
              className="story-title"
              style={{ color: s.accentColor }}
            >
              {s.title}
            </h2>

            <p
              className="story-body-text"
              style={{
                opacity: textVisible ? 1 : 0,
                transform: textVisible ? 'translateY(0)' : 'translateY(12px)',
                transition: 'opacity 0.5s ease, transform 0.5s ease',
              }}
            >
              {s.text}
            </p>
          </div>

          {/* Key-concept highlight */}
          <div
            className="story-highlight-box"
            style={{
              opacity: hlVisible ? 1 : 0,
              transform: hlVisible ? 'translateY(0)' : 'translateY(10px)',
              transition: 'opacity 0.5s ease 0.2s, transform 0.5s ease 0.2s',
              borderColor: s.accentColor + '55',
              background: s.accentColor + '14',
            }}
          >
            <span className="story-highlight-star">✨</span>
            <span className="story-highlight-text">{s.highlight}</span>
          </div>

          {/* Mascot speech */}
          <div className="story-mascot-row">
            <div className="story-mascot-avatar">💎</div>
            <div className="story-mascot-bubble" style={{ color: '#0f172a' }}>
              {s.mascotText}
            </div>
          </div>
        </div>
      </div>

      {/* ── Navigation ── */}
      <div className="story-nav">
        <button
          className="btn btn-outline btn-sm"
          onClick={goPrev}
          disabled={slide === 0 || animating}
          style={{ opacity: slide === 0 ? 0.3 : 1 }}
        >
          ← Back
        </button>

        {/* Dot indicators */}
        <div className="story-dots">
          {STORY_SLIDES.map((_, i) => (
            <div
              key={i}
              className={`story-dot ${i === slide ? 'active' : i < slide ? 'completed' : ''}`}
              style={i === slide ? { background: s.accentColor, boxShadow: `0 0 8px ${s.accentColor}88` } : {}}
            />
          ))}
        </div>

        <button
          className={`btn btn-sm ${isLast ? 'btn-green' : 'btn-primary'}`}
          onClick={goNext}
          disabled={animating}
        >
          {isLast ? "🚀 Let's Explore!" : 'Next →'}
        </button>
      </div>
    </div>
  );
}
