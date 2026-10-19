import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles, ArrowDown, Heart } from "lucide-react";

interface WaxSealEnvelopeProps {
  onOpen: () => void;
  isOpened: boolean;
}

export function WaxSealEnvelope({ onOpen, isOpened }: WaxSealEnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleBreakSeal = () => {
    if (isOpened || isOpening) return;
    setIsOpening(true);

    // Burst golden & rose confetti sparkles
    confetti({
      particleCount: 40,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#c59b5d", "#dfbe7f", "#ba5f73", "#f7eae7", "#fff"]
    });

    // Slight delay to allow seal breaking sound & animation, then set opened
    setTimeout(() => {
      onOpen();
    }, 700);
  };

  return (
    <div className="relative w-full max-w-[560px] mx-auto flex flex-col items-center select-none">
      {/* 3D Envelope Stage */}
      <div 
        className="relative w-full aspect-[1.42/1] sm:aspect-[1.48/1] max-w-[520px] mx-auto"
        style={{ perspective: "1400px" }}
      >
        {/* Glow ambient background aura */}
        <div className="absolute -inset-8 bg-gradient-to-r from-rose-200/40 via-amber-100/30 to-rose-200/40 rounded-full blur-2xl pointer-events-none" />

        {/* Envelope Body Container */}
        <div className="relative w-full h-full rounded-2xl shadow-[0_24px_60px_-15px_rgba(83,35,47,0.18)] bg-[#f5ede3] border border-[#d9c5b2] overflow-visible">
          
          {/* Inner Lining with delicate floral blush pattern */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden bg-[#faefe4]">
            <div 
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage: `radial-gradient(#c59b5d 0.8px, transparent 0.8px), radial-gradient(#ba5f73 0.8px, #faefe4 0.8px)`,
                backgroundSize: `24px 24px`,
                backgroundPosition: `0 0, 12px 12px`
              }}
            />
          </div>

          {/* Invitation Card Inside Envelope that slides out */}
          <motion.div
            className="absolute inset-x-2.5 sm:inset-x-4 top-2 sm:top-3 bottom-3 sm:bottom-3 rounded-xl bg-gradient-to-b from-[#fdfbf7] to-[#f9f3ec] p-2.5 sm:p-6 text-center border border-[#d2b87f]/60 shadow-[0_4px_20px_rgba(83,35,47,0.08)] flex flex-col items-center justify-between z-10 overflow-hidden"
            initial={false}
            animate={
              isOpened
                ? { y: "-42%", scale: 1.03, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.35 } }
                : { y: "0%", scale: 1 }
            }
          >
            {/* Elegant Card Header */}
            <div>
              <p className="text-[9px] sm:text-xs tracking-[0.2em] sm:tracking-[0.25em] uppercase text-[#ba5f73] font-semibold font-sans">
                A Family Celebration • Kanpur
              </p>
              <div className="flex items-center justify-center gap-2 sm:gap-3 my-1 sm:my-1.5 opacity-70">
                <span className="h-[1px] w-6 sm:w-8 bg-[#c59b5d]" />
                <span className="w-1.5 h-1.5 rotate-45 border border-[#c59b5d]" />
                <span className="h-[1px] w-6 sm:w-8 bg-[#c59b5d]" />
              </div>
              <p className="text-[11px] sm:text-sm italic font-serif text-[#73545a]">
                With the blessings of our families
              </p>
            </div>

            {/* Names on Card */}
            <div className="my-auto py-0.5 sm:py-1">
              <h1 className="font-script text-2xl sm:text-5xl text-[#53232f] tracking-wide leading-tight">
                Ankita <span className="font-serif italic text-lg sm:text-3xl text-[#c59b5d]">&amp;</span> Shivam
              </h1>
              <p className="text-[9px] sm:text-xs tracking-[0.18em] sm:tracking-[0.2em] uppercase font-semibold text-[#ba5f73] mt-0.5 sm:mt-1">
                9 February 2027 <i>·</i> Kanpur
              </p>
            </div>

            {/* Card Footer Note */}
            <div className="hidden sm:block">
              <p className="text-[10px] sm:text-xs font-serif text-[#67474d] max-w-[340px] mx-auto leading-tight sm:leading-relaxed">
                Together with our families, we invite you to be part of the beginning of forever.
              </p>
            </div>
          </motion.div>

          {/* Envelope Pocket Front Layers (Triangular Left, Right & Bottom Folds) */}
          <div className="absolute inset-0 pointer-events-none z-20">
            {/* Left triangle fold */}
            <div 
              className="absolute inset-0 bg-gradient-to-tr from-[#eddcd0] to-[#f7eee5]"
              style={{
                clipPath: "polygon(0 0, 0 100%, 50% 55%)",
                filter: "drop-shadow(2px 0 6px rgba(83,35,47,0.06))"
              }}
            />
            {/* Right triangle fold */}
            <div 
              className="absolute inset-0 bg-gradient-to-tl from-[#ebd9cc] to-[#f8f0e7]"
              style={{
                clipPath: "polygon(100% 0, 100% 100%, 50% 55%)",
                filter: "drop-shadow(-2px 0 6px rgba(83,35,47,0.06))"
              }}
            />
            {/* Bottom triangle fold */}
            <div 
              className="absolute inset-0 bg-gradient-to-t from-[#f1e3d7] via-[#f9efe6] to-[#faefe5] border-b border-[#dfcfbf] rounded-b-2xl"
              style={{
                clipPath: "polygon(0 100%, 100% 100%, 50% 44%)",
                filter: "drop-shadow(0 -4px 10px rgba(83,35,47,0.08))"
              }}
            />
            {/* Subtle Gold perimeter highlight */}
            <div 
              className="absolute inset-x-0 bottom-0 h-1/2 rounded-b-2xl opacity-40 pointer-events-none"
              style={{
                background: "linear-gradient(to top, rgba(197,155,93,0.15), transparent)"
              }}
            />
          </div>

          {/* 3D Top Flap with Wax Seal */}
          <motion.div
            className="absolute inset-x-0 top-0 h-[58%] z-30"
            style={{
              transformOrigin: "top center",
              transformStyle: "preserve-3d"
            }}
            initial={false}
            animate={
              isOpened || isOpening
                ? {
                    rotateX: 180,
                    zIndex: 5,
                    transition: { duration: 0.85, ease: [0.4, 0, 0.2, 1] }
                  }
                : {
                    rotateX: 0,
                    zIndex: 30,
                    transition: { duration: 0.6 }
                  }
            }
          >
            {/* Outer Flap Surface (Folded Down) */}
            <div 
              className="absolute inset-0 bg-gradient-to-b from-[#f3e6da] via-[#eedbd0] to-[#e8d0c3] rounded-t-2xl shadow-[0_6px_14px_rgba(83,35,47,0.12)]"
              style={{
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                backfaceVisibility: "hidden"
              }}
            >
              {/* Delicate embossed border lines on the flap */}
              <div 
                className="absolute inset-0 pointer-events-none opacity-40"
                style={{
                  clipPath: "polygon(4px 2px, calc(100% - 4px) 2px, 50% calc(100% - 6px))",
                  borderTop: "1px solid #c59b5d"
                }}
              />
            </div>

            {/* Inner Flap Surface (Visible when opened up) */}
            <div 
              className="absolute inset-0 bg-[#faefe4] rounded-t-2xl"
              style={{
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                transform: "rotateX(180deg)",
                backfaceVisibility: "hidden"
              }}
            >
              <div 
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage: `radial-gradient(#c59b5d 0.8px, transparent 0.8px), radial-gradient(#ba5f73 0.8px, #faefe4 0.8px)`,
                  backgroundSize: `24px 24px`,
                  backgroundPosition: `0 0, 12px 12px`
                }}
              />
            </div>

            {/* 3D Wax Seal Stamp (Mounted on tip of flap) */}
            <AnimatePresence>
              {!isOpened && (
                <motion.div
                  className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 cursor-pointer z-40 group"
                  onClick={handleBreakSeal}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{
                    scale: isOpening ? [1, 1.15, 0.9, 0] : [1, 1.04, 1],
                    opacity: isOpening ? 0 : 1
                  }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={
                    isOpening
                      ? { duration: 0.4 }
                      : { repeat: Infinity, duration: 2.4, ease: "easeInOut" }
                  }
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  role="button"
                  tabIndex={0}
                  aria-label="Tap 3D Wax Seal to open invitation"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleBreakSeal();
                    }
                  }}
                >
                  {/* Wax Seal Medallion with Organic Melted Edge */}
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                    
                    {/* Wax Drop Shadows */}
                    <div className="absolute inset-0 rounded-full bg-[#3d131d]/40 blur-md transform translate-y-2 pointer-events-none" />

                    {/* Outer Wax Realistic Melted Seal Medallion */}
                    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-[0_4px_8px_rgba(50,15,22,0.45)]">
                      <defs>
                        <radialGradient id="waxBase" cx="35%" cy="30%" r="70%">
                          <stop offset="0%" stopColor="#d23c58" />
                          <stop offset="35%" stopColor="#aa2742" />
                          <stop offset="70%" stopColor="#7c152a" />
                          <stop offset="100%" stopColor="#530c1b" />
                        </radialGradient>
                        <linearGradient id="waxEdgeHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#ff7b94" stopOpacity="0.8" />
                          <stop offset="50%" stopColor="#aa2742" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="#3d0713" stopOpacity="0.9" />
                        </linearGradient>
                      </defs>
                      {/* Organic Melted Rim */}
                      <path
                        d="M 50,4 
                           C 64,3 77,8 87,18 
                           C 96,28 99,41 97,55 
                           C 95,68 89,81 78,89 
                           C 67,97 53,98 40,97 
                           C 26,95 14,88 7,76 
                           C 1,64 1,50 5,37 
                           C 9,24 19,13 32,7 
                           C 40,4 46,4 50,4 Z"
                        fill="url(#waxBase)"
                        stroke="url(#waxEdgeHighlight)"
                        strokeWidth="2"
                      />
                    </svg>

                    {/* Inner Pressed Wax Stamp Ring */}
                    <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-[#ff9bb0]/30 bg-gradient-to-br from-[#931f35] via-[#751325] to-[#4e0a18] shadow-[inset_0_4px_8px_rgba(0,0,0,0.65),0_1px_3px_rgba(255,255,255,0.25)] flex items-center justify-center">
                      
                      {/* Monogram A & S in Gold Foil Calligraphy */}
                      <span 
                        className="font-script text-2xl sm:text-3xl text-transparent bg-clip-text bg-gradient-to-b from-[#fff0c8] via-[#e5c589] to-[#b3843e] drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)] tracking-wide select-none"
                        style={{ fontFamily: "var(--font-script)" }}
                      >
                        A &amp; S
                      </span>

                      {/* Gloss highlight arc */}
                      <div className="absolute top-1.5 left-2.5 w-6 h-2.5 rounded-full bg-white/25 blur-[0.6px] rotate-[-28deg] pointer-events-none" />
                    </div>

                    {/* Interactive Pulse Ping Ring */}
                    <span className="absolute -inset-1 rounded-full border-2 border-[#ba5f73]/60 animate-ping pointer-events-none opacity-40" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>

      {/* Helper text & Actions below envelope */}
      <div className="mt-8 text-center min-h-[50px] flex flex-col items-center justify-center">
        {!isOpened ? (
          <motion.button
            onClick={handleBreakSeal}
            className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#53232f] hover:bg-[#6c3a46] text-[#fcf8f0] text-xs sm:text-sm font-medium tracking-[0.12em] uppercase shadow-lg shadow-[#53232f]/15 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Sparkles size={15} className="text-[#dfbe7f] animate-pulse" />
            <span>Tap wax seal to open</span>
          </motion.button>
        ) : (
          <motion.a
            href="#card-details"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#ba5f73] hover:bg-[#a2485c] text-white text-xs sm:text-sm font-medium tracking-[0.12em] uppercase shadow-md transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Read full invitation</span>
            <ArrowDown size={15} className="animate-bounce" />
          </motion.a>
        )}

        <p className="text-[11px] font-serif italic text-[#8d6e73] mt-2">
          {!isOpened ? "A personalized invitation sealed with love" : "The celebration awaits your presence"}
        </p>
      </div>
    </div>
  );
}
