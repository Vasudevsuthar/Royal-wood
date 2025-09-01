import React from 'react';
import './Video.css';

const YouTubeVideo = () => {
  const videoId = "SrLqN8oZQoY";

   const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`;

  return (
    <div className="youtube-video-container">
      <div className="video-wrapper">
        <iframe
          width="100%"
          height="400"
          src={embedUrl}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="youtube-iframe"
        ></iframe>
      </div>
    </div>
  );
};

export default YouTubeVideo;