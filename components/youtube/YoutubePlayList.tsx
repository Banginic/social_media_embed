import React from "react";

function YoutubePlayList() {
  return (
    <div>
      <div className="w-4/5 max-w-130 bg-gray-950 border border-gray-800 mx-auto rounded overflow-hidden">
        <iframe
          className="w-full size-72"
          src="https://www.youtube.com/embed/videoseries?si=nCt-sZ0ZVVaIB-mA&amp;list=PL0_UNreZo3vCVdtN2Mv7cCJqXDFlXS4WI"
          title="YouTube playlist"
          frameBorder={0}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        <div className="p-4">
          <h2 className="font-semibold">Ayam Playlist</h2>
          <p className="text-gray-400">This is a description of the playlist. It contains nearly everything from the Video</p>
        </div>
      </div>
    </div>
  );
}

export default YoutubePlayList;
