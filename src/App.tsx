import React from 'react';
import VideoPlayer from './components/VideoPlayer';

const App = () => {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '1rem' }}>
      <h1>Custom Video Player (useRef)</h1>
      <VideoPlayer />
    </main>
  );
};

export default App;
