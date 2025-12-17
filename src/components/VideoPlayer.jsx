import React, { useRef, useState } from 'react';

const VideoPlayer = () => {
  const videoRef = useRef(null);
  const [videos] = useState([
    "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://www.w3schools.com/html/movie.mp4",
    "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  ]);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  const handlePlay = () => videoRef.current?.play();
  const handlePause = () => videoRef.current?.pause();
  const handleForward = () => videoRef.current && (videoRef.current.currentTime += 5);
  const handleRewind = () => videoRef.current && (videoRef.current.currentTime -= 5);

  const handleNext = () => setCurrentVideoIndex(i => (i + 1) % videos.length);
  const handlePrevious = () => setCurrentVideoIndex(i => (i - 1 + videos.length) % videos.length);

  return (
    <div style={{ textAlign: 'center', padding: '1rem' }}>
      <video
        ref={videoRef}
        width="480"
        controls={false}
        src={videos[currentVideoIndex]}
        key={videos[currentVideoIndex]}  // ensures reload on src change
      />
      <div style={{ display: 'grid', gap: '0.5rem', gridAutoFlow: 'column', justifyContent: 'center', marginTop: '1rem' }}>
        <button onClick={handlePlay}>▶️ Play</button>
        <button onClick={handlePause}>⏸ Pause</button>
        <button onClick={handleForward}>⏩ Forward</button>
        <button onClick={handleRewind}>⏪ Rewind</button>
      </div>
      <div style={{ display: 'grid', gap: '0.5rem', gridAutoFlow: 'column', justifyContent: 'center', marginTop: '0.75rem' }}>
        <button onClick={handlePrevious}>⏮ Previous</button>
        <button onClick={handleNext}>⏭ Next</button>
      </div>
      <p style={{ marginTop: '0.5rem' }}>
        <strong>Current:</strong> {videos[currentVideoIndex]}
      </p>
    </div>
  );
};

export default VideoPlayer;
