function TimeFilter({ maxTime, onChange }) {
  const MAX = 180;
  const isUnlimited = maxTime >= MAX;

  return (
    <div className="filter-section">
      <h3 className="filter-title">
        Max Time
        {!isUnlimited && <span className="filter-count">{maxTime} min</span>}
      </h3>
      <div className="time-filter-wrapper">
        <div className="time-filter-label">
          {isUnlimited ? (
            <span className="time-filter-unlimited">⏳ Any time</span>
          ) : (
            <span className="time-filter-value">⏱️ {maxTime} min or less</span>
          )}
        </div>
        <input
          type="range"
          min="5"
          max={MAX}
          step="5"
          value={maxTime}
          onChange={(e) => onChange(Number(e.target.value))}
          className="time-filter-slider"
        />
        <div className="time-filter-presets">
          <button type="button" className={maxTime === 15 ? 'active' : ''} onClick={() => onChange(15)}>15m</button>
          <button type="button" className={maxTime === 30 ? 'active' : ''} onClick={() => onChange(30)}>30m</button>
          <button type="button" className={maxTime === 45 ? 'active' : ''} onClick={() => onChange(45)}>45m</button>
          <button type="button" className={maxTime === 60 ? 'active' : ''} onClick={() => onChange(60)}>1h</button>
          <button type="button" className={isUnlimited ? 'active' : ''} onClick={() => onChange(MAX)}>Any</button>
        </div>
      </div>
    </div>
  );
}

export default TimeFilter;
