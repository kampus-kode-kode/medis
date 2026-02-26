import { useState } from "react";
import { Volume2, VolumeX, Play, Pause } from "lucide-react";

const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audio] = useState(() => {
    if (typeof window !== "undefined") {
      const a = new Audio();
      a.loop = true;
      a.preload = "metadata";
      // Will load from /audio/background.mp3 when available
      a.src = "/audio/background.mp3";
      return a;
    }
    return null;
  });

  const togglePlay = () => {
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(() => {
        // Audio not available yet
      });
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={togglePlay}
        className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
        aria-label={isPlaying ? "Pause musik" : "Putar musik"}
      >
        {isPlaying ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <button
        onClick={toggleMute}
        className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
      <span className="text-xs text-muted-foreground hidden sm:inline">
        {isPlaying ? "Musik Instrumental" : "Musik Off"}
      </span>
    </div>
  );
};

export default AudioPlayer;
