import { useRef, useState, useEffect } from "react";

const MusicPlayer = () => {
      const tracks = [
    { title: "Yaaro-Ucchikilai-Meley", artist: "Yuvan", src: '/songs/Yaaro-Ucchikilai-Meley.mp3' },
    { title: "Yedho-Mayakkam", artist: "Yuvan", src: "/songs/Yedho-Mayakkam.mp3" },
  ];

  const [duration, setDuration] = useState(0);   // total duration in seconds
  const [currentTime, setCurrentTime] = useState(0); // current playback time
  const [trackIndex,setTrackIndex]=useState(0)

  const audioRef = useRef(new Audio(tracks[trackIndex].src));

  // When metadata loads, get the duration
  useEffect(() => {
    const audio = audioRef.current;
    console.log(audioRef)

    const handleLoadedMetadata = () => {
        console.log('audio.duration -> ',audio.duration)
      setDuration(audio.duration); // duration in seconds
    };

    const handleTimeUpdate = () => {
        console.log('audio.currentTime -> ',audio.currentTime)
      setCurrentTime(audio.currentTime);
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, [trackIndex]);

  // Format seconds to mm:ss
  const formatTime = (sec:any) => {
    console.log('sec -> ',sec)
    const minutes = Math.floor(sec / 60);
    const seconds = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    audio.paused? audio.play():audio.pause();
  };

  const nextTrack = () => {
    const nextIndex = (trackIndex + 1) % tracks.length;
    setTrackIndex(nextIndex);
  };


  return (
    <div className="p-4 bg-gray-800 text-white rounded w-80 mx-auto mt-10 text-center">
      <h2 className="mb-2 font-bold">{audioRef.current.src.replace('http://localhost:5173/songs/','')}</h2>
      <button
        onClick={togglePlay}
        className="px-4 py-2 bg-green-500 rounded mb-2"
      >
        Play / Pause
      </button>
       <button
          onClick={nextTrack}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded"
        >
          Next
        </button>
      <div>
        <span>{formatTime(currentTime)}</span> / <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
};

export default MusicPlayer;
