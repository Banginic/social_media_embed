"use client";

import { useEffect, useState } from "react";
interface Video {
  id: {
    videoId: string;
    kind: string;
  };
  snippet: {
    title: string;
    description: string;
    thumbnails: {
      default: {
        url: string;
      };
    };
  };
}

export default function YoutubeGallery() {
const [videos, setVideos] = useState<null | Video[]>(null);
console.log(videos);
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await fetch(
          `https://www.googleapis.com/youtube/v3/search?key=${process.env.NEXT_PUBLIC_YOUTUBE_API_KEY}&channelId=UCvFyMhU4XriqfWMnbij9D9A&part=snippet,id&order=date&maxResults=6`
        );
        const data = await res.json();
        setVideos(data.items || []);
      } catch (error) {
        console.error("Error fetching videos:", error);
      }
    };
    fetchVideos();
  }, []);

  return (
    <section className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Latest Videos from Binary Digitz 🎥
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        { videos && videos.map((video, i: number) => (
          <div
            key={i}
            className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition"
          >
            <iframe
              src={`https://www.youtube.com/embed/${video?.id?.videoId ?? video?.id}`}
              title={video?.snippet?.title ?? "YouTube video"}
              allowFullScreen
              className="w-full aspect-video"
            ></iframe>
            <div className="p-3">
              <h3 className="font-semibold text-gray-800 text-sm">
                {video?.snippet?.title ?? ""}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
