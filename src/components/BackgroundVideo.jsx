import "../styles/BackgroundVideo.css";

function BackgroundVideo() {
  return (
    <div className="video-background">
      <video
        className="background-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/background.mp4" type="video/mp4" />
      </video>

      <div className="video-overlay"></div>
    </div>
  );
}

export default BackgroundVideo;