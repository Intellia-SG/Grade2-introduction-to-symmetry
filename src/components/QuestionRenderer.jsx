import React, { useState, useCallback } from 'react';

// Custom SVG Shapes for Symmetry Visuals
function SymmetryShapeVisual({ shapeType }) {
  if (!shapeType) return null;

  const renderShape = () => {
    switch (shapeType) {
      case 'heart':
        return (
          <path
            d="M 50,30 C 20,5 0,35 50,85 C 100,35 80,5 50,30 Z"
            fill="var(--coral)"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2"
          />
        );
      case 'circle':
        return (
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="var(--blue-light)"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2"
          />
        );
      case 'star':
        return (
          <polygon
            points="50,5 64,36 98,36 70,57 81,91 50,70 19,91 30,57 2,36 36,36"
            fill="var(--gold)"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2"
          />
        );
      case 'square':
        return (
          <rect
            x="10"
            y="10"
            width="80"
            height="80"
            rx="12"
            fill="var(--purple-light)"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2"
          />
        );
      case 'triangle':
        return (
          <polygon
            points="50,10 90,85 10,85"
            fill="var(--green-light)"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2"
          />
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
      <svg viewBox="0 0 100 100" style={{ width: 120, height: 120, filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.3))' }}>
        {renderShape()}
      </svg>
    </div>
  );
}

function Visual({ question }) {
  if (!question.visual) return null;

  if (question.visual === 'shapeDraw') {
    return <SymmetryShapeVisual shapeType={question.shapeType} />;
  }

  if (question.visual === 'gardenItems') {
    return (
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', margin: '20px 0', fontSize: '2.5rem' }}>
        <span>🦋</span>
        <span>🌸</span>
        <span>🍃</span>
      </div>
    );
  }

  return null;
}

export default function QuestionRenderer({ question, onAnswer, disabled }) {
  const [selectedOption, setSelectedOption] = useState(null);

  const handleOptionClick = useCallback((option) => {
    if (disabled) return;
    setSelectedOption(option);
    const isCorrect = String(option) === String(question.correctAnswer);
    setTimeout(() => {
      onAnswer(isCorrect);
      setSelectedOption(null);
    }, 600);
  }, [disabled, question.correctAnswer, onAnswer]);

  return (
    <div>
      <div style={{
        display: 'inline-block',
        background: 'var(--blue-light)',
        color: '#1e293b',
        padding: '4px 12px',
        borderRadius: '12px',
        fontSize: '0.8rem',
        fontWeight: 800,
        marginBottom: 12,
        letterSpacing: '0.5px',
        fontFamily: 'var(--font-display)'
      }}>
        🦋 SYMMETRY & GEOMETRY
      </div>
      <p className="question-text">{question.questionText}</p>

      <Visual question={question} />

      {question.options && (
        <div className="options-grid">
          {question.options.map((opt, i) => {
            let cls = 'option-btn';
            if (disabled) cls += ' disabled';
            if (selectedOption === opt) {
              cls += String(opt) === String(question.correctAnswer) ? ' correct' : ' wrong';
            } else if (disabled && String(opt) === String(question.correctAnswer)) {
              cls += ' correct';
            }
            return (
              <button key={i} className={cls} onClick={() => handleOptionClick(opt)} style={{ outline: 'none' }}>
                {opt}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
