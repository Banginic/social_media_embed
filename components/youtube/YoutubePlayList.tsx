import React from "react";

function YoutubePlayList() {
  return (
    <div>
      <div className="w-4/5 max-w-130 h-75 mx-auto rounded overflow-hidden">
        <iframe
          className="size-full"
          src="https://www.youtube.com/embed/videoseries?si=nCt-sZ0ZVVaIB-mA&amp;list=PL0_UNreZo3vCVdtN2Mv7cCJqXDFlXS4WI"
          title="YouTube playlist"
          frameBorder={0}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default YoutubePlayList;
