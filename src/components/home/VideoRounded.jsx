const VideoRounded = () => {
  return (
    <div className="h-full w-full">
      <video
        className="h-full w-full rounded-full object-cover"
        autoPlay
        loop
        muted
        src="/video.mp4"
      ></video>
    </div>
  );
};

export default VideoRounded;
