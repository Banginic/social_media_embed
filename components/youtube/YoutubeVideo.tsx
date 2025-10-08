import React from "react";

function YoutubeVideo() {
  return (
    <div className="w-4/5 max-w-130 h-75 mx-auto rounded overflow-hidden">
      <iframe
        src="https://www.youtube.com/embed/Xwpi0ITkL3U?si=3Uz4FD4ouZi3QUQd"
        title="YouTube video player"
        frameBorder={1}
        allowFullScreen
        allow=" autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        className=" rounded w-full h-full"
      ></iframe>
    </div>
  );
}

export default YoutubeVideo;
