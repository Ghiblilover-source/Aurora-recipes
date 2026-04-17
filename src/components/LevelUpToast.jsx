function LevelUpToast({ level, onClose }) {
  return (
    <div className="level-up-overlay" onClick={onClose}>
      <div className="level-up-modal" onClick={(e) => e.stopPropagation()} style={{ borderColor: level.color }}>
        <div className="level-up-confetti">
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className="confetti-piece" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 0.5}s`,
              background: ['#FF6B6B', '#FFE66D', '#4ECDC4', '#A78BFA', '#F472B6'][i % 5],
            }}></span>
          ))}
        </div>
        <div className="level-up-content">
          <span className="level-up-emoji">{level.emoji}</span>
          <h2>Level Up!</h2>
          <p className="level-up-title" style={{ color: level.color }}>
            You are now a {level.title}
          </p>
          <p className="level-up-description">{level.description}</p>
          <button className="timer-control-btn" onClick={onClose}>
            Keep Cooking!
          </button>
        </div>
      </div>
    </div>
  );
}

export default LevelUpToast;
