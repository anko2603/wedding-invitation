import { useState, useEffect, useRef } from "react";
import { Howl } from "howler";
import { Play, Pause, Music, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

import songPath from "@/assets/wedding_song.mp3";

export function MusicPlayer({ autoPlay = false }: { autoPlay?: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const soundRef = useRef<Howl | null>(null);
  const previousAutoPlay = useRef(false);

  useEffect(() => {
    soundRef.current = new Howl({
      src: [songPath],
      format: ['mp3'],
      html5: true,
      loop: true,
      volume: 0.5,
      onplay: () => setIsPlaying(true),
      onpause: () => setIsPlaying(false),
      onend: () => setIsPlaying(false),
    });

    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
      }
    };
  }, []);

  useEffect(() => {
    if (autoPlay && !previousAutoPlay.current && soundRef.current) {
      soundRef.current.play();
    }
    previousAutoPlay.current = autoPlay;
  }, [autoPlay, isPlaying]);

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
      className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-50"
    >
      <div className="bg-[#FFF9F1]/95 backdrop-blur-md p-2 sm:p-3 rounded-full shadow-[0_12px_28px_rgba(62,32,41,0.18)] border border-[#A77A42]/45 flex items-center gap-2 sm:gap-3 pr-3 sm:pr-5">
        <div className={`p-1.5 sm:p-2 rounded-full ${isPlaying ? 'bg-[#6B2435] text-[#FFF9F1]' : 'bg-[#E9D4C2]/70 text-[#6B2435]'}`}>
          <Music size={15} />
        </div>
        
        <div className="flex flex-col max-w-[120px] sm:max-w-none">
          <span className="text-[11px] sm:text-xs font-bold text-[#3E2029] truncate">Ankita &amp; Shivam • Song</span>
          <span className="text-[9px] sm:text-[10px] text-[#8C4757]">{isPlaying ? "Playing" : "Paused"}</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 ml-1.5">
          <button 
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause music" : "Play music"}
            title={isPlaying ? "Pause music" : "Play music"}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F8EFE5] hover:bg-[#6B2435] text-[#6B2435] hover:text-[#FFF9F1] border border-[#A77A42]/30 transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
          </button>
          
          <button 
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute music" : "Mute music"}
            title={isMuted ? "Unmute music" : "Mute music"}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#E9D4C2]/60 text-[#6B2435] transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
