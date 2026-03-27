import catSvg from '../assets/images/cat.svg';

function DancingCat({ isPlaying, danceStyle, speed }) {
  const animationStyle = isPlaying
    ? {
        animation: `${danceStyle} ${2 / speed}s ease-in-out infinite`,
        willChange: 'transform',
      }
    : { animation: 'none' };

  return (
    <div className="dancing-cat-container">
      <div
        className={`cat-wrapper ${isPlaying ? 'dancing' : 'paused'}`}
        style={animationStyle}
        role="img"
        aria-label={isPlaying ? '춤추는 고양이' : '멈춘 고양이'}
      >
        <img src={catSvg} alt="Dancing Cat" className="cat-svg" />
      </div>
      <div className="disco-floor" style={isPlaying ? {} : { animation: 'none', opacity: 0.2 }} />
      {isPlaying && (
        <div className="music-notes" aria-hidden="true">
          <span className="music-note">♪</span>
          <span className="music-note">♫</span>
          <span className="music-note">♬</span>
          <span className="music-note">♩</span>
          <span className="music-note">♪</span>
        </div>
      )}
    </div>
  );
}

export default DancingCat;
