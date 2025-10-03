// import React from "react";
// import video from "/xeven-banner-video.mp4";
import "./Video.scss";

function Video() {
  return (
    <div className="video-home">
      <div className="video-home-section">
        <div className="video-home-text">
          <h1>AI Development and Solutions Company</h1>
          <p>Innovating Healthcare with Artificial Intelligence</p>
          <a href="#" className="header-btn">
            <button>let&apos;s connect</button>
          </a>
        </div>
        <div className="video-home-video h-full">
          {/* <video
            className="video-tag"
            src={video}
            loop
            autoPlay="autoplay"
            muted
          ></video> */}
          <img src="/home/hero.jpg" className="video-tag" alt="" />
        </div>
      </div>
    </div>
  );
}

export default Video;
