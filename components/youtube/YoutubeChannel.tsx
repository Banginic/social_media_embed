function YoutubeChannel() {
  return (
    <div>
      <div className="w-4/5 max-w-130 bg-gray-950 border border-gray-800 mx-auto rounded overflow-hidden">
        <iframe
          className="w-full size-72"
          src="https://www.youtube.com/embed?listType=user_uploads&list=borisndoh1098"
          title="YouTube Channel Videos"
          frameBorder={0}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
        <div className="p-4">
          <h2 className="font-semibold">YouTube Channel</h2>
          <p className="text-gray-400">
            This is a description of your channel. It contains nearly everything
            from the Channel
          </p>
        </div>
      </div>
    </div>
  );
}

export default YoutubeChannel;
