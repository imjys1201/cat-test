function AnimationControls({
  isPlaying,
  danceStyle,
  speed,
  danceStyles,
  onToggle,
  onChangeStyle,
  onChangeSpeed,
}) {
  return (
    <div className="controls-container">
      <button
        className="play-toggle"
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        <span className="play-icon">{isPlaying ? '⏸' : '▶️'}</span>
        <span>{isPlaying ? '정지' : '시작'}</span>
      </button>

      <div className="style-selector">
        <span className="label">댄스 스타일</span>
        <div className="style-buttons">
          {danceStyles.map((style) => (
            <button
              key={style.id}
              className={`dance-style-btn ${danceStyle === style.id ? 'active' : ''}`}
              onClick={() => onChangeStyle(style.id)}
              aria-pressed={danceStyle === style.id}
              title={style.label}
            >
              {style.icon} {style.label}
            </button>
          ))}
        </div>
      </div>

      <div className="speed-control">
        <span>🐢</span>
        <input
          type="range"
          className="speed-slider"
          min="0.3"
          max="3"
          step="0.1"
          value={speed}
          onChange={(e) => onChangeSpeed(parseFloat(e.target.value))}
          aria-label={`속도: ${speed.toFixed(1)}x`}
        />
        <span>🐇</span>
        <span className="speed-value">{speed.toFixed(1)}x</span>
      </div>
    </div>
  );
}

export default AnimationControls;
