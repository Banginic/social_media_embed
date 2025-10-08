import React from "react";

function YoutubeVideo() {
  return (
    <div>
      <div className="w-4/5 max-w-130 bg-gray-950 border border-gray-800 mx-auto rounded overflow-hidden">
        <iframe
          className="w-full size-72"
          src="https://www.youtube.com/embed/Xwpi0ITkL3U?si=3Uz4FD4ouZi3QUQd"
          title="YouTube video"
          frameBorder={0}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        <div className="p-4">
          <h2 className="font-semibold">Video Title</h2>
          <p className="text-gray-400">
            This is a description of the video. It contains nearly everything
            from the Video
          </p>
        </div>
      </div>
    </div>
  );
}

export default YoutubeVideo;
