import { motion } from "framer-motion";
import { useState } from "react";
import confetti from "canvas-confetti";
import { Sparkles } from "lucide-react";

interface GiftBoxProps {
  onOpen: () => void;
}

export function GiftBox({ onOpen }: GiftBoxProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    if (isOpen) return;
    setIsOpen(true);
    
    // Fire confetti from bottom corners
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: ['#ffccd5', '#ff4d6d', '#ff8fa3']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: ['#ffccd5', '#ff4d6d', '#ff8fa3']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    setTimeout(() => {
      onOpen();
    }, 1500);
  };

  return (
    <div className="relative w-64 h-64 cursor-pointer group" onClick={handleClick}>
      <motion.div
        className="relative w-full h-full flex items-center justify-center"
        animate={isOpen ? { scale: 1.1, opacity: 0 } : { y: [0, -10, 0] }}
        transition={isOpen ? { duration: 0.5 } : { repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        {/* Box Body */}
        <div className="absolute bottom-0 w-48 h-40 bg-primary rounded-lg shadow-2xl transform transition-transform group-hover:scale-105">
           <div className="absolute inset-x-0 top-0 h-full w-8 bg-white/20 mx-auto" />
        </div>

        {/* Box Lid */}
        <motion.div 
          className="absolute bottom-32 w-52 h-12 bg-primary-foreground rounded-md shadow-lg border-b-4 border-primary/20 z-10 flex items-center justify-center"
          animate={isOpen ? { y: -100, rotate: -10, opacity: 0 } : {}}
        >
          {/* Ribbon Bow */}
          <div className="absolute -top-6 w-full flex justify-center">
            <div className="w-12 h-12 rounded-full border-4 border-primary bg-transparent flex items-center justify-center transform -rotate-45" />
            <div className="w-12 h-12 rounded-full border-4 border-primary bg-transparent flex items-center justify-center transform rotate-45 -ml-6" />
          </div>
        </motion.div>

        {/* Floating Sparkles */}
        {!isOpen && (
          <>
            <motion.div 
              className="absolute -top-4 -right-4 text-accent"
              animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <Sparkles size={32} />
            </motion.div>
            <motion.div 
              className="absolute bottom-4 -left-8 text-accent/80"
              animate={{ scale: [1, 1.5, 1], rotate: [0, -15, 15, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
            >
              <Sparkles size={24} />
            </motion.div>
          </>
        )}
      </motion.div>
      
      {!isOpen && (
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute -bottom-12 w-full text-center text-primary font-hand text-xl font-bold"
        >
          Click to Open
        </motion.p>
      )}
    </div>
  );
}
