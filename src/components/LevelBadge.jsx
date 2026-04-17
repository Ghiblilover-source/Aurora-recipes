import { getLevel, getNextLevel, getProgress } from '../data/levels';

function LevelBadge({ cookCount }) {
  const level = getLevel(cookCount);
  const next = getNextLevel(cookCount);
  const progress = getProgress(cookCount);
  const toNext = next ? next.min - cookCount : 0;

  return (
    <div className="level-badge" title={next ? `${toNext} more to reach ${next.title}` : 'Max level reached!'}>
      <span className="level-emoji">{level.emoji}</span>
      <div className="level-info">
        <span className="level-title">{level.title}</span>
        <div className="level-progress-bar">
          <div
            className="level-progress-fill"
            style={{ width: `${progress * 100}%`, background: level.color }}
          />
        </div>
      </div>
      <span className="level-count">{cookCount}</span>
    </div>
  );
}

export default LevelBadge;
