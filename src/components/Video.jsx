import { useRef, useState } from "react";

function VideoPlayerToggle() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false); 
  const [isMuted, setIsMuted] = useState(false);     

  const handleTogglePlay = () => {
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleToggleMute = () => {

    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div>
      <video
        ref={videoRef}
        width="400"
        controls={false} // custom controls
      >
        <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div style={{ marginTop: "10px" }}>
        <button onClick={handleTogglePlay}>
          {isPlaying ? "⏸ Pause" : "▶️ Play"}
        </button>
        <button onClick={handleToggleMute}>
          {isMuted ? "🔊 Unmute" : "🔇 Mute"}
        </button>
      </div>
    </div>
  );
}

export default VideoPlayerToggle;
