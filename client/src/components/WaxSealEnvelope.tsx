import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { ArrowDown } from "lucide-react";
import photo1 from "@/assets/new_album/photo-1.jpg";
import photo2 from "@/assets/new_album/photo-2.jpg";
import photo9 from "@/assets/new_album/photo-9.jpg";

interface WaxSealEnvelopeProps {
  onOpen: () => void;
  isOpened: boolean;
}

export function WaxSealEnvelope({ onOpen, isOpened }: WaxSealEnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleBreakSeal = () => {
    if (isOpened || isOpening) return;
    setIsOpening(true);

    confetti({
      particleCount: 44,
      spread: 72,
      origin: { y: 0.56 },
      colors: ["#C19A62", "#F7EDE1", "#702B3C", "#E9D4C2", "#ffffff"],
    });

    setTimeout(() => {
      onOpen();
    }, 600);
  };

  return (
    <div className="relative w-full max-w-[540px] mx-auto flex flex-col items-center select-none">
      {/* Top Header (Shown before opening) */}
      {!(isOpened || isOpening) && (
        <div className="text-center mb-4 sm:mb-5">
          <p className="font-serif text-3xl sm:text-5xl text-[#F7EDE1] tracking-[0.18em] leading-none">
            A <span className="font-script text-[#C19A62] text-4xl sm:text-6xl align-middle">&amp;</span> S
          </p>
          <p className="font-serif italic text-xs sm:text-base text-[#F7EDE1]/90 mt-2 max-w-md mx-auto">
            Together with our families, we invite you to celebrate our love.
          </p>
        </div>
      )}

      {/* 3D Wedding Card Cover (Envelope) Stage — Sized to fit 100% inside viewport */}
      <div
        className={`relative w-full aspect-[1.52/1] max-w-[460px] mx-auto transition-all duration-700 ${
          isOpened || isOpening ? "mt-24 sm:mt-28" : ""
        }`}
        style={{ perspective: "1400px" }}
      >
        <div className="absolute -inset-6 bg-[#702B3C]/30 rounded-full blur-2xl pointer-events-none" />

        {/* Wedding Card Cover Body */}
        <div className="relative w-full h-full rounded-[10px] shadow-[0_28px_64px_rgba(12,2,4,0.7)] bg-gradient-to-b from-[#FAF0E4] via-[#F4E4D4] to-[#EBD5C1] border-2 border-[#C19A62] overflow-visible">
          {/* Handmade Paper Texture */}
          <div
            className="absolute inset-0 rounded-[10px] opacity-[0.2] pointer-events-none mix-blend-multiply"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Inner Card Emerging From Cover (Fully visible inside viewport) */}
          <motion.div
            className="absolute inset-x-4 sm:inset-x-6 top-1 h-[96%] rounded-[6px] bg-[#FAF3E8] shadow-[0_16px_38px_rgba(18,3,6,0.42)] flex items-center justify-center z-10 overflow-visible"
            style={{
              boxShadow:
                "0 16px 38px rgba(18,3,6,0.42), inset 0 0 0 1.5px rgba(193,154,98,0.85)",
            }}
            initial={false}
            animate={
              isOpened || isOpening
                ? {
                    y: "-38%",
                    scale: 1.02,
                    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.15 },
                  }
                : { y: "2%", scale: 0.96 }
            }
          >
            {/* Ornate Gold Card Border & Corner Filigree */}
            <svg
              viewBox="0 0 400 280"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none z-20"
              aria-hidden="true"
            >
              <rect x="6" y="6" width="388" height="268" rx="4" fill="none" stroke="#C19A62" strokeWidth="1.5" />
              <rect x="12" y="12" width="376" height="256" rx="2" fill="none" stroke="#C19A62" strokeWidth="0.8" strokeDasharray="3 3" />
              <path d="M12 32 C12 18, 18 12, 32 12" fill="none" stroke="#C19A62" strokeWidth="1.4" />
              <path d="M368 12 C382 12, 388 18, 388 32" fill="none" stroke="#C19A62" strokeWidth="1.4" />
            </svg>

            {/* Card Text (Centered Left of Photo Strip, Positioned Above Pocket Cut) */}
            <div className="relative z-10 w-full h-full pr-[28%] sm:pr-[26%] pl-4 sm:pl-6 pt-5 sm:pt-7 pb-14 text-center flex flex-col items-center justify-center">
              <p
                className="text-[7.5px] sm:text-[9.5px] tracking-[0.26em] uppercase font-semibold"
                style={{ color: "#702B3C", fontFamily: "var(--font-label)" }}
              >
                Shubh Vivah &bull; The Wedding Of
              </p>

              <p
                className="font-script text-[2rem] sm:text-[3rem] leading-[0.98] my-1 sm:my-1.5"
                style={{ color: "#3E2029" }}
              >
                Ankita &amp;
                <br />
                Shivam
              </p>

              <svg viewBox="0 0 120 12" className="w-20 sm:w-24 h-2.5 text-[#C19A62] my-1" fill="none" aria-hidden="true">
                <line x1="6" y1="6" x2="48" y2="6" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
                <line x1="72" y1="6" x2="114" y2="6" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
                <path d="M60 1.5 L64 6 L60 10.5 L56 6 Z" fill="currentColor" />
              </svg>

              <p
                className="text-[8px] sm:text-[10px] tracking-[0.2em] uppercase font-semibold leading-snug"
                style={{ color: "#541B2A", fontFamily: "var(--font-label)" }}
              >
                9 February 2027 &bull; Kanpur
              </p>
            </div>

            {/* Tilted 3-Photo Strip on Right Side (Fits cleanly inside viewport) */}
            <motion.div
              initial={false}
              animate={
                isOpened || isOpening
                  ? { opacity: 1, rotate: 4, y: -4 }
                  : { opacity: 0, rotate: 0, y: 10 }
              }
              transition={{ duration: 0.7, delay: 0.2 }}
              className="absolute right-2 sm:right-3 -top-2 sm:-top-3 w-[25%] sm:w-[24%] bg-[#FAF4E8] p-1 rounded-[3px] border border-[#C19A62] shadow-[0_12px_24px_rgba(24,4,8,0.35)] z-30 flex flex-col gap-1 pointer-events-none"
            >
              {[
                { src: photo1, pos: "center 20%" },
                { src: photo2, pos: "center 22%" },
                { src: photo9, pos: "center 25%" },
              ].map((item, i) => (
                <div key={i} className="aspect-[4/3.4] w-full overflow-hidden rounded-[2px] bg-[#E9D4C2]">
                  <img
                    src={item.src}
                    alt={`Ankita and Shivam ${i + 1}`}
                    style={{ objectPosition: item.pos }}
                    className="w-full h-full object-cover grayscale-[35%] sepia-[16%] contrast-[1.04]"
                  />
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Luxury Wedding Card Cover Pocket (Front) with Gold Trim & Embossed Motifs */}
          <div className="absolute inset-0 pointer-events-none z-20 rounded-[10px] overflow-hidden">
            <div
              className="absolute inset-0 bg-gradient-to-tr from-[#E6D1BE] via-[#F0E1D1] to-[#F7ECE0]"
              style={{ clipPath: "polygon(0 28%, 0 100%, 50% 62%)" }}
            />
            <div
              className="absolute inset-0 bg-gradient-to-tl from-[#E6D1BE] via-[#F0E1D1] to-[#F7ECE0]"
              style={{ clipPath: "polygon(100% 28%, 100% 100%, 50% 62%)" }}
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#E8D4C0] via-[#F4E8DA] to-[#FAF1E4]"
              style={{
                clipPath: "polygon(0 100%, 100% 100%, 50% 52%)",
                filter: "drop-shadow(0 -2px 6px rgba(56,9,16,0.14))",
              }}
            />
            {/* Gold foil border along pocket V-cut & lower edges (no top bar across emerging card) */}
            <svg viewBox="0 0 460 300" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
              <path d="M0 84 L230 186 L460 84" fill="none" stroke="#C19A62" strokeWidth="1.5" opacity="0.85" />
              <path d="M1 84 L1 299 L459 299 L459 84" fill="none" stroke="#C19A62" strokeWidth="2" opacity="0.85" />
            </svg>
          </div>

          {/* Royal Burgundy Wax Seal on Card Cover Pocket (Centered, When Opened) */}
          {isOpened && (
            <div className="absolute left-1/2 bottom-3 sm:bottom-4 -translate-x-1/2 z-30 pointer-events-none">
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.4 }}
              >
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-[0_6px_12px_rgba(24,4,8,0.5)]">
                    <defs>
                      <radialGradient id="openWax" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#B8252E" />
                        <stop offset="50%" stopColor="#8A141C" />
                        <stop offset="100%" stopColor="#4A090E" />
                      </radialGradient>
                    </defs>
                    <path
                      d="M50,4 C64,3 77,8 87,18 C96,28 99,41 97,55 C95,68 89,81 78,89 C67,97 53,98 40,97 C26,95 14,88 7,76 C1,64 1,50 5,37 C9,24 19,13 32,7 C40,4 46,4 50,4Z"
                      fill="url(#openWax)"
                    />
                    <circle cx="50" cy="50" r="34" fill="none" stroke="#DFBE8A" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.85" />
                  </svg>
                  <span className="relative font-script text-xl sm:text-2xl text-[#F7EDE1] drop-shadow">A&amp;S</span>
                </div>
              </motion.div>
            </div>
          )}

          {/* 3D Top Cover Flap (Before Opening) */}
          <motion.div
            className="absolute inset-x-0 top-0 h-[58%] z-30 pointer-events-none"
            style={{
              transformOrigin: "top center",
              transformStyle: "preserve-3d",
            }}
            initial={false}
            animate={
              isOpened || isOpening
                ? {
                    rotateX: 180,
                    opacity: 0,
                    zIndex: 2,
                    transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] },
                  }
                : {
                    rotateX: 0,
                    opacity: 1,
                    zIndex: 30,
                    transition: { duration: 0.45 },
                  }
            }
          >
            <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
              <svg
                viewBox="0 0 520 200"
                preserveAspectRatio="none"
                className="w-full h-full drop-shadow-[0_8px_16px_rgba(32,5,10,0.28)]"
              >
                <defs>
                  <linearGradient id="creamFlap" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FDF8F0" />
                    <stop offset="100%" stopColor="#EFE2D0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0,12 Q 0,0 12,0 L 508,0 Q 520,0 520,12 L 520,24 Q 518,34 504,42 L 274,186 Q 260,195 246,186 L 16,42 Q 2,34 0,24 Z"
                  fill="url(#creamFlap)"
                />
                <path
                  d="M 10,34 L 247,181 Q 260,189 273,181 L 510,34"
                  fill="none"
                  stroke="#C19A62"
                  strokeWidth="2.4"
                  strokeDasharray="2 5"
                  strokeLinecap="round"
                />
                <path
                  d="M 16,42 L 246,186 Q 260,195 274,186 L 504,42"
                  fill="none"
                  stroke="#C19A62"
                  strokeWidth="1.4"
                  opacity="0.85"
                />
              </svg>
            </div>

            {/* Centered Burgundy Wax Seal (#702B3C) with Couple Photo */}
            <AnimatePresence>
              {!isOpened && (
                <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-[42%] z-40 pointer-events-auto">
                  <motion.div
                    className="cursor-pointer group"
                    onClick={handleBreakSeal}
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{
                      scale: isOpening ? [1, 1.12, 0.85, 0] : [1, 1.03, 1],
                      opacity: isOpening ? 0 : 1,
                    }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={
                      isOpening
                        ? { duration: 0.35 }
                        : { repeat: Infinity, duration: 2.8, ease: "easeInOut" }
                    }
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                    role="button"
                    tabIndex={0}
                    aria-label="Tap wax seal to open invitation"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleBreakSeal();
                      }
                    }}
                  >
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full p-[6px] sm:p-[7px] bg-gradient-to-br from-[#883548] via-[#702B3C] to-[#3B101A] shadow-[0_12px_28px_rgba(24,4,8,0.6),inset_0_2px_4px_rgba(255,220,225,0.22)] border border-[#3B101A] flex items-center justify-center">
                      <div className="w-full h-full rounded-full p-[3px] bg-gradient-to-br from-[#EBD2A0] via-[#C19A62] to-[#8C6432] shadow-[0_2px_8px_rgba(0,0,0,0.42)] overflow-hidden">
                        <div className="relative w-full h-full rounded-full overflow-hidden bg-[#F7EDE1]">
                          <img
                            src={photo1}
                            alt="Ankita and Shivam"
                            className="w-full h-full object-cover object-[center_28%] scale-[1.12]"
                          />
                          <div className="absolute inset-0 rounded-full shadow-[inset_0_0_12px_rgba(56,9,16,0.38)] pointer-events-none" />
                        </div>
                      </div>
                      <span className="absolute -inset-1.5 rounded-full border border-[#C19A62]/55 animate-ping pointer-events-none opacity-30" />
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Bottom Prompt / Action */}
      <div className="mt-6 text-center min-h-[50px] flex flex-col items-center justify-center">
        {!isOpened ? (
          <>
            <motion.button
              onClick={handleBreakSeal}
              className="inline-flex items-center gap-2.5 px-7 py-2.5 rounded-full bg-[#3B101A] hover:bg-[#541B2A] text-[#F7EDE1] text-xs font-semibold tracking-[0.22em] uppercase border border-[#C19A62] shadow-[0_12px_28px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>Explore Details &rarr;</span>
            </motion.button>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#C19A62]/85 mt-2.5">
              Tap wax seal to open...
            </p>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="flex flex-col items-center gap-2"
          >
            <a
              href="#card-details"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F7EDE1] hover:bg-[#C19A62] text-[#26090F] text-xs font-semibold tracking-[0.16em] uppercase border border-[#C19A62] shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Explore Details</span>
              <ArrowDown size={15} className="animate-bounce" />
            </a>
          </motion.div>
        )}
      </div>
    </div>
  );
}
