'use client'
import YoutubeChannel from "@/components/youtube/YoutubeChannel";
import YoutubeGallery from "@/components/youtube/YoutubeGallery";
import YoutubePlayList from "@/components/youtube/YoutubePlayList";
import YoutubeVideo from "@/components/youtube/YoutubeVideo";
import React, { useState } from "react";

function Youtube() {
  const [type, setType] = useState('single')
  function filterTypes(type: string){
    setType(type)
  }
  return (
    <section className="min-h-[90dvh] py-8 lg:py-12">
      <h1 className="text-blue-500 font-semibold text-lg lg:text-2xl text-center">
        <span className="text-red-500">YouTube</span> Videos
      </h1>
     
     <div className="flex flex-wrap items-center justify-center gap-4 my-12 border border-gray-800 w-4/5 mx-auto rounded py-4">
      <button
       onClick={() => filterTypes('add')}
       className={`py-2 px-4 rounded ${type === 'add' ? 'bg-blue-800' : 'bg-gray-800 hover:bg-gray-800/50 cursor-pointer'}`}>Add Video</button>
      <button
      onClick={() => filterTypes('single')}
      className={`py-2 px-4 rounded ${type === 'single' ? 'bg-blue-800' : 'bg-gray-800 hover:bg-gray-800/50 cursor-pointer'}`}>Single Video</button>
      <button
      onClick={() => filterTypes('playlist')}
      className={`py-2 px-4 rounded ${type === 'playlist' ? 'bg-blue-800' : 'bg-gray-800 hover:bg-gray-800/50 cursor-pointer'}`}>Video Playlist</button>
      <button
      onClick={() => filterTypes('channel')}
      className={`py-2 px-4 rounded ${type === 'channel' ? 'bg-blue-800' : 'bg-gray-800 hover:bg-gray-800/50 cursor-pointer'}`}>YouTube Channel</button>
      <button
      onClick={() => filterTypes('gallery')}
      className={`py-2 px-4 rounded ${type === 'gallery' ? 'bg-blue-800' : 'bg-gray-800 hover:bg-gray-800/50 cursor-pointer'}`}>YouTube Gallery</button>
     </div>
  {
    type === 'single' && <YoutubeVideo />
  }
  {
    type === 'playlist' && <YoutubePlayList />
  }
  {
    type === 'channel' && <YoutubeChannel />
  }
  {
    type === 'gallery' && <YoutubeGallery />
  }
     
     

    </section>
  );
}

export default Youtube;
