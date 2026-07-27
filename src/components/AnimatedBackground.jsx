import "../styles/BackgroundVideo.css";
import backgroundVideo from "../assets/background.mp4";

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
        <source src={backgroundVideo} type="video/mp4" />
      </video>

      <div className="video-overlay"></div>
    </div>
  );
}

export default BackgroundVideo;