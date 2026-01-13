import { useState, useEffect, useRef } from "react";
import { Howl } from "howler";
import { Play, Pause, Music, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

const SONG_URL = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"; // "Apna Bana Le" placeholder (Real URL would go here)

export function MusicPlayer({ autoPlay = false }: { autoPlay?: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const soundRef = useRef<Howl | null>(null);

  useEffect(() => {
    soundRef.current = new Howl({
      src: [SONG_URL],
      html5: true, // Force HTML5 Audio to allow streaming large files
      loop: true,
      volume: 0.5,
      onplay: () => setIsPlaying(true),
      onpause: () => setIsPlaying(false),
      onend: () => setIsPlaying(false),
    });

    if (autoPlay) {
      soundRef.current.play();
    }

    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
      }
    };
  }, [autoPlay]);

  const togglePlay = () => {
    if (!soundRef.current) return;
    if (isPlaying) {
      soundRef.current.pause();
    } else {
      soundRef.current.play();
    }
  };

  const toggleMute = () => {
    if (!soundRef.current) return;
    const newMuteState = !isMuted;
    setIsMuted(newMuteState);
    soundRef.current.mute(newMuteState);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="bg-white/90 backdrop-blur-md p-3 rounded-full shadow-lg border border-primary/20 flex items-center gap-3 pr-5">
        <div className={`p-2 rounded-full ${isPlaying ? 'bg-primary text-white heartbeat' : 'bg-muted text-muted-foreground'}`}>
          <Music size={18} />
        </div>
        
        <div className="flex flex-col">
          <span className="text-xs font-bold text-primary">Our Song</span>
          <span className="text-[10px] text-muted-foreground">Playing now...</span>
        </div>

        <div className="flex items-center gap-2 ml-2">
          <button 
            onClick={togglePlay}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-secondary hover:bg-primary/20 text-primary transition-colors"
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
          </button>
          
          <button 
            onClick={toggleMute}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted text-muted-foreground transition-colors"
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
