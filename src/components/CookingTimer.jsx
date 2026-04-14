import { useState, useEffect, useRef } from 'react';

function CookingTimer({ minutes, onClose }) {
  const [timeLeft, setTimeLeft] = useState(minutes * 60);
  const [isRunning, setIsRunning] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft]);

  useEffect(() => {
    if (timeLeft === 0) {
      try {
        const audio = new AudioContext();
        for (let i = 0; i < 3; i++) {
          const oscillator = audio.createOscillator();
          const gain = audio.createGain();
          oscillator.connect(gain);
          gain.connect(audio.destination);
          oscillator.frequency.value = 800;
          gain.gain.value = 0.3;
          oscillator.start(audio.currentTime + i * 0.3);
          oscillator.stop(audio.currentTime + i * 0.3 + 0.2);
        }
      } catch {
        // Audio not available
      }
    }
  }, [timeLeft]);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const progress = 1 - timeLeft / (minutes * 60);

  return (
    <div className="timer-overlay">
      <div className="timer-modal">
        <button className="timer-close" onClick={onClose}>✕</button>
        <h2>⏱️ Cooking Timer</h2>

        <div className="timer-circle">
          <svg viewBox="0 0 120 120">
            <circle
              cx="60" cy="60" r="54"
              fill="none"
              stroke="#e0e0e0"
              strokeWidth="6"
            />
            <circle
              cx="60" cy="60" r="54"
              fill="none"
              stroke="url(#timerGradient)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 54}`}
              strokeDashoffset={`${2 * Math.PI * 54 * (1 - progress)}`}
              transform="rotate(-90 60 60)"
            />
            <defs>
              <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF6B6B" />
                <stop offset="50%" stopColor="#FFE66D" />
                <stop offset="100%" stopColor="#4ECDC4" />
              </linearGradient>
            </defs>
          </svg>
          <div className="timer-display">
            {timeLeft === 0 ? (
              <span className="timer-done">Done! 🎉</span>
            ) : (
              <span className="timer-time">
                {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
              </span>
            )}
          </div>
        </div>

        <div className="timer-controls">
          <button
            className="timer-control-btn"
            onClick={() => setIsRunning(!isRunning)}
          >
            {isRunning ? '⏸ Pause' : '▶ Resume'}
          </button>
          <button
            className="timer-control-btn"
            onClick={() => {
              setTimeLeft(minutes * 60);
              setIsRunning(true);
            }}
          >
            🔄 Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default CookingTimer;
