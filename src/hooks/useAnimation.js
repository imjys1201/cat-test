import { useState, useCallback } from 'react';

const DANCE_STYLES = [
  { id: 'dance', label: 'Freestyle', icon: '💃' },
  { id: 'bounce', label: 'Bounce', icon: '⬆️' },
  { id: 'sway', label: 'Sway', icon: '↔️' },
  { id: 'spin', label: 'Spin', icon: '🔄' },
  { id: 'pulse', label: 'Pulse', icon: '💗' },
];

export function useAnimation() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [danceStyle, setDanceStyle] = useState('dance');
  const [speed, setSpeed] = useState(1);

  const toggle = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const changeDanceStyle = useCallback((style) => {
    setDanceStyle(style);
  }, []);

  const changeSpeed = useCallback((newSpeed) => {
    setSpeed(newSpeed);
  }, []);

  return {
    isPlaying,
    danceStyle,
    speed,
    toggle,
    changeDanceStyle,
    changeSpeed,
    danceStyles: DANCE_STYLES,
  };
}
