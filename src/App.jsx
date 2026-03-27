import Layout from './components/Layout';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';
import './styles/animations.css';

function App() {
  const {
    isPlaying,
    danceStyle,
    speed,
    toggle,
    changeDanceStyle,
    changeSpeed,
    danceStyles,
  } = useAnimation();

  return (
    <Layout>
      <DancingCat
        isPlaying={isPlaying}
        danceStyle={danceStyle}
        speed={speed}
      />
      <AnimationControls
        isPlaying={isPlaying}
        danceStyle={danceStyle}
        speed={speed}
        danceStyles={danceStyles}
        onToggle={toggle}
        onChangeStyle={changeDanceStyle}
        onChangeSpeed={changeSpeed}
      />
    </Layout>
  );
}

export default App;
