import { useEffect, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { MusicPlayer } from "@/components/MusicPlayer";
import { WaxSealEnvelope } from "@/components/WaxSealEnvelope";
import { CountdownTimer } from "@/components/CountdownTimer";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Gem,
  Gift,
  Heart,
  MapPin,
  Share2,
  Shirt,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import photo1 from "@/assets/new_album/photo-1.jpg";
import photo2 from "@/assets/new_album/photo-2.jpg";
import photo3 from "@/assets/new_album/photo-3.jpg";
import photo4 from "@/assets/new_album/photo-4.jpg";
import photo5 from "@/assets/new_album/photo-5.jpg";
import photo6 from "@/assets/new_album/photo-6.jpg";
import photo7 from "@/assets/new_album/photo-7.jpg";
import photo8 from "@/assets/new_album/photo-8.jpg";
import photo9 from "@/assets/new_album/photo-9.jpg";
import photo10 from "@/assets/new_album/photo-10.jpg";
import babysBreath from "@/assets/babys-breath.png";
import royalScrollBg from "@/assets/royal-scroll.jpg";
import saveTheDateVideo from "@/assets/save-the-date.mp4";

const directionsUrl = "https://www.google.com/maps/dir//SR+GALAXY,+Taudhakpur+Rd,+Naubasta,+Kanpur,+Uttar+Pradesh+208021/@26.4471737,80.3383828,11z/data=!3m1!4b1!4m8!4m7!1m0!1m5!1m1!1s0x399c47d4e4b7acd3:0x87d4d67be34ea050!2m2!1d80.3220866!2d26.3796038?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D";
const receptionDirectionsUrl = "https://maps.app.goo.gl/9QMNEC67i7qX7mRU9?g_st=aw";

const collagePhotos = [
  { src: photo1, title: "Shower of Petals", caption: "Dancing under golden & rose petals on the river.", span: "col-span-2 row-span-2", pos: "center 20%" },
  { src: photo2, title: "Side by Side", caption: "Looking toward the same horizon with endless joy.", span: "col-span-1 row-span-1", pos: "center 22%" },
  { src: photo3, title: "Held in Love", caption: "A quiet embrace drifting across calm waters.", span: "col-span-1 row-span-1", pos: "center 20%" },
  { src: photo4, title: "By the Bonfire", caption: "Warmth, laughter, and starlit riverside nights.", span: "col-span-1 row-span-1", pos: "center 30%" },
  { src: photo5, title: "Heritage Smiles", caption: "Timeless moments against sandstone arches.", span: "col-span-1 row-span-2", pos: "center 20%" },
  { src: photo6, title: "The Red Door", caption: "Stepping into a new chapter together.", span: "col-span-1 row-span-1", pos: "center 20%" },
  { src: photo7, title: "Golden Glow", caption: "Heart-to-heart by the glowing flames.", span: "col-span-1 row-span-1", pos: "center 25%" },
  { src: photo8, title: "Walk With Me", caption: "Every step feels lighter hand in hand.", span: "col-span-1 row-span-1", pos: "center 20%" },
  { src: photo9, title: "Petal Promise", caption: "Seated on ancient steps amidst falling rose petals.", span: "col-span-2 row-span-1", pos: "center 25%" },
  { src: photo10, title: "Our Beginning", caption: "Holding hands as forever awaits.", span: "col-span-1 row-span-1", pos: "center 25%" },
];

// Custom Indian Wedding SVG Icons
const HaldiIcon = () => (
  <svg viewBox="0 0 36 36" className="w-7 h-7 text-[#C19A62]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 19h22c0 6.5-4.8 10.5-11 10.5S7 25.5 7 19z" />
    <path d="M12 29.5h12" />
    <circle cx="18" cy="12" r="3.5" />
    <path d="M18 5.5v2M12.5 8l1.4 1.4M23.5 8l-1.4 1.4M10 13.5h2M24 13.5h2" />
  </svg>
);

const MehndiIcon = () => (
  <svg viewBox="0 0 36 36" className="w-7 h-7 text-[#C19A62]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 5C12.5 11 11 17.5 11 22.5c0 4.5 3 8 7 8s7-3.5 7-8c0-5-1.5-11.5-7-17.5z" />
    <circle cx="18" cy="21" r="2.8" />
    <path d="M18 12v3M14.5 17.5l1.8 1.5M21.5 17.5l-1.8 1.5" />
  </svg>
);

const BaraatIcon = () => (
  <svg viewBox="0 0 36 36" className="w-7 h-7 text-[#C19A62]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 12L18 5l12 7" />
    <path d="M9 12v17M27 12v17M5 29h26" />
    <path d="M18 15c2.5 3.2 3.8 5.8 3.8 8.2a3.8 3.8 0 0 1-7.6 0c0-2.4 1.3-5 3.8-8.2z" />
  </svg>
);

const VidaiIcon = () => (
  <svg viewBox="0 0 36 36" className="w-7 h-7 text-[#C19A62]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 17h26" />
    <path d="M11 17l2-7h10l2 7" />
    <path d="M10 17v8h16v-8" />
    <path d="M15 25v-5a3 3 0 0 1 6 0v5" />
  </svg>
);

const ReceptionIcon = () => (
  <svg viewBox="0 0 36 36" className="w-7 h-7 text-[#C19A62]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 9c0 11 4.5 19 10 19s10-8 10-19" />
    <circle cx="11" cy="17" r="1.8" fill="currentColor" />
    <circle cx="18" cy="27.5" r="2.2" fill="currentColor" />
    <circle cx="25" cy="17" r="1.8" fill="currentColor" />
    <path d="M18 5v3M14 7l1.5 1.5M22 7l-1.5 1.5" />
  </svg>
);

const EngagementIcon = () => (
  <svg viewBox="0 0 40 40" className="w-7 h-7 text-[#C19A62]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="16.5" cy="23" r="8.5" />
    <circle cx="24" cy="23" r="8.5" opacity="0.7" />
    <path d="M16.5 14.5L13.5 10.5L16.5 8L19.5 10.5L16.5 14.5Z" fill="currentColor" fillOpacity="0.3" />
    <path d="M16.5 5.5V7M11.5 7.5L12.7 8.7M21.5 7.5L20.3 8.7" />
  </svg>
);

const events = [
  {
    name: "Haldi",
    day: "6 February 2027",
    time: "Morning Festivities",
    venue: "Hamare Neej Nivash",
    number: "01",
    Icon: HaldiIcon,
  },
  {
    name: "Mehndi",
    day: "7 February 2027",
    time: "Afternoon Onwards",
    venue: "Hamare Neej Nivash",
    number: "02",
    Icon: MehndiIcon,
  },
  {
    name: "Engagement",
    day: "9 February 2027",
    time: "Morning · 11:00 AM",
    venue: "",
    mapUrl: directionsUrl,
    number: "03",
    Icon: EngagementIcon,
  },
  {
    name: "Baraat & Pheras",
    day: "9 February 2027",
    time: "Baraat & Sacred Vows",
    venue: "",
    mapUrl: directionsUrl,
    number: "04",
    Icon: BaraatIcon,
  },
  {
    name: "Vidai",
    day: "10 February 2027",
    time: "Morning Departure",
    venue: "SR Galaxy, Kanpur",
    number: "05",
    Icon: VidaiIcon,
  },
  {
    name: "Reception",
    day: "12 February 2027",
    time: "Evening Celebration",
    venue: "",
    mapUrl: receptionDirectionsUrl,
    number: "06",
    Icon: ReceptionIcon,
  },
];

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [shared, setShared] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isScratching = useRef(false);
  const scratchedCount = useRef(0);
  const reducedMotion = useReducedMotion();
  const invitationUrl = typeof window !== "undefined" ? window.location.href : "";

  useEffect(() => {
    if (!opened || revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const paintFoil = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      const width = Math.max(1, Math.round(bounds.width));
      const height = Math.max(1, Math.round(bounds.height));

      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, "#702B3C");
      grad.addColorStop(0.5, "#541B2A");
      grad.addColorStop(1, "#3B101A");

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "rgba(247, 237, 225, 0.28)";
      for (let i = 0; i < 220; i++) {
        ctx.fillRect((i * 79) % width, (i * 47) % height, (i % 3) + 1, (i % 3) + 1);
      }

      ctx.strokeStyle = "rgba(193, 154, 98, 0.65)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(12, 12, width - 24, height - 24);

      ctx.fillStyle = "#F7EDE1";
      ctx.font = "italic 500 17px 'Cormorant Garamond', Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Scratch with finger or cursor to reveal", width / 2, height / 2);
    };

    const timer = setTimeout(paintFoil, 80);
    const observer = new ResizeObserver(() => paintFoil());
    observer.observe(canvas);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [opened, revealed]);

  const scratch = (event: PointerEvent<HTMLCanvasElement>) => {
    if (revealed || !isScratching.current) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const bounds = canvas.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;

    context.globalCompositeOperation = "destination-out";
    context.beginPath();
    context.arc(x, y, 32, 0, Math.PI * 2);
    context.fill();

    scratchedCount.current += 1;
    if (scratchedCount.current > 30) reveal();
  };

  const handlePointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    isScratching.current = true;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // safe fallback
    }
    scratch(event);
  };

  const handlePointerUp = (event: PointerEvent<HTMLCanvasElement>) => {
    isScratching.current = false;
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // safe fallback
    }
  };

  const reveal = () => {
    if (revealed) return;
    setRevealed(true);
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (context && canvas) context.clearRect(0, 0, canvas.width, canvas.height);
    try {
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#C19A62", "#702B3C", "#F7EDE1", "#541B2A"],
      });
    } catch {
      // safe fallback
    }
  };

  const shareInvitation = async () => {
    const title = "Ankita & Shivam Wedding Invitation";
    const text = "Ankita & Shivam Wedding Invitation — 9 February 2027 · Kanpur";
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url: invitationUrl });
      } else {
        window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${invitationUrl}`)}`, "_blank", "noopener,noreferrer");
      }
      setShared(true);
      window.setTimeout(() => setShared(false), 2200);
    } catch {
      // dismissed
    }
  };

  const handleOpenInvitation = () => {
    setOpened(true);
    setTimeout(() => {
      const nextEl = document.getElementById("scratch");
      if (nextEl) nextEl.scrollIntoView({ behavior: "smooth" });
    }, 1150);
  };

  return (
    <main className={`invitation-shell ${!opened ? "h-[100svh] overflow-hidden" : "min-h-[100dvh] overflow-x-hidden"}`}>
      <MusicPlayer autoPlay={opened} />

      <header className="site-bar">
        <a className="wordmark flex flex-col items-center leading-none" href="#top" aria-label="Ankita and Shivam, back to beginning">
          <span>A <span>&amp;</span> S</span>
          <svg viewBox="0 0 80 10" className="w-12 h-2.5 mt-1 text-[#C19A62]" fill="none" aria-hidden="true">
            <line x1="2" y1="5" x2="32" y2="5" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
            <line x1="48" y1="5" x2="78" y2="5" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
            <path d="M40 1 L43 5 L40 9 L37 5 Z" fill="currentColor" />
          </svg>
        </a>
        <button className="share-button" onClick={shareInvitation} aria-label="Share wedding invitation">
          {shared ? <Check size={16} /> : <Share2 size={16} />}
          <span>{shared ? "Link ready" : "Share invitation"}</span>
        </button>
      </header>

      {/* ==================== 4. HERO SECTION – CINEMATIC ENVELOPE ==================== */}
      <section id="top" className="min-h-[100svh] relative flex flex-col justify-center items-center px-3 sm:px-4 py-16 sm:py-20 overflow-hidden bg-radial-gradient">
        <div className="absolute pointer-events-none rounded-full border border-[#C19A62]/20 w-[92vw] max-w-[820px] h-[92vw] max-h-[820px]" />
        {/* Baby's breath floral sprigs on left & right sides */}
        <img
          src={babysBreath}
          alt=""
          aria-hidden="true"
          className="hidden sm:block absolute -left-6 top-16 w-40 lg:w-52 h-auto pointer-events-none opacity-80 drop-shadow-[0_10px_24px_rgba(0,0,0,0.4)] rotate-12"
        />
        <img
          src={babysBreath}
          alt=""
          aria-hidden="true"
          className="hidden sm:block absolute -right-6 bottom-12 w-40 lg:w-52 h-auto pointer-events-none opacity-80 drop-shadow-[0_10px_24px_rgba(0,0,0,0.4)] -scale-x-100 -rotate-12"
        />

        <div className="w-full max-w-[560px] z-10 my-auto">
          <WaxSealEnvelope onOpen={handleOpenInvitation} isOpened={opened} />
        </div>

        {opened && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="cover-bottom-note">
            <span>Scroll to explore</span>
            <span className="scroll-line" />
          </motion.div>
        )}
      </section>

      {opened && (
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* ==================== 2. SPECIAL ANNOUNCEMENT SECTION ==================== */}
          <section id="scratch" className="py-16 sm:py-24 px-4 bg-[#702B3C]/72 flex flex-col items-center relative overflow-hidden">
            <img
              src={photo9}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-luminosity pointer-events-none"
            />
            <div className="text-center mb-8 max-w-xl">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#F7EDE1]/90 font-semibold mb-2" style={{ fontFamily: "var(--font-label)" }}>
                A Little Secret
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#F7EDE1]">
                There&rsquo;s Something Special <em className="font-script text-[#C19A62] text-4xl sm:text-6xl font-normal">We Can&rsquo;t Wait</em> to Share.
              </h2>
            </div>

            <div className={`scratch-card rounded-2xl ${revealed ? "scratch-card--revealed" : ""}`}>
              <div className="scratch-message" aria-live="polite" aria-hidden={!revealed}>
                <span className="scratch-spark" aria-hidden="true" />
                <p>Hamara ghar bhi banne wala hai… shaadi wala ghar!</p>
                <strong>Save the Date — 9 February 2027.</strong>
              </div>
              {!revealed && (
                <canvas
                  ref={canvasRef}
                  className="scratch-canvas"
                  aria-label="Scratch this surface to reveal the wedding announcement"
                  onPointerDown={handlePointerDown}
                  onPointerMove={scratch}
                  onPointerUp={handlePointerUp}
                  onPointerLeave={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                />
              )}
              <div className="scratch-card-corner" aria-hidden="true">A + S</div>
            </div>

            <button
              className="mt-7 inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#F7EDE1] hover:bg-[#C19A62] text-[#26090F] text-xs font-semibold tracking-[0.18em] uppercase border border-[#C19A62] shadow-lg transition-all cursor-pointer"
              onClick={reveal}
            >
              <span>{revealed ? "Announcement Revealed" : "Reveal Announcement →"}</span>
            </button>
          </section>

          {/* ==================== 3. COUNTDOWN SECTION ==================== */}
          <section id="countdown" className="py-14 sm:py-20 px-4 bg-[#541B2A]/70">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75 }}
            >
              <CountdownTimer />
            </motion.div>
          </section>

          {/* ==================== 5. ROYAL WEDDING SCROLL INVITATION CARD ==================== */}
          <section id="card-details" className="py-12 sm:py-20 px-2 sm:px-6 bg-[#26090F]/72">
            <motion.div
              className="max-w-5xl mx-auto relative rounded-2xl overflow-hidden shadow-[0_28px_64px_rgba(0,0,0,0.65)]"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Generated Royal Scroll Background Image */}
              <img
                src={royalScrollBg}
                alt="Royal Indian Wedding Scroll"
                className="w-full h-auto block select-none pointer-events-none"
              />

              {/* Overlaid Responsive HTML Text Aligned to Scroll & 4 Arches */}
              <div className="absolute top-[30.5%] bottom-[53.5%] left-[23%] right-[23%] flex flex-col items-center justify-center text-center text-[#3B101A]">
                <p
                  className="text-[6px] sm:text-[9px] md:text-[10px] uppercase tracking-[0.26em] text-[#6B131E] font-semibold leading-none"
                  style={{ fontFamily: "var(--font-label)" }}
                >
                  The Wedding Of
                </p>

                <h1 className="font-script text-xl sm:text-4xl md:text-[44px] text-[#6B131E] leading-[0.95] my-0.5 sm:my-1 drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]">
                  Ankita <em className="font-serif italic text-base sm:text-2xl md:text-3xl text-[#A77A42]">&amp;</em> Shivam
                </h1>

                <p
                  className="text-[6px] sm:text-[9px] md:text-[10px] uppercase tracking-[0.22em] font-semibold text-[#6B131E] leading-none"
                  style={{ fontFamily: "var(--font-label)" }}
                >
                  9 February 2027 &nbsp;|&nbsp; Kanpur
                </p>

                <p className="hidden md:block font-serif italic text-[11px] lg:text-xs text-[#4A1C24] mt-1 leading-none whitespace-nowrap">
                  &ldquo;Together with our families, we joyfully invite you to celebrate the beginning of our forever.&rdquo;
                </p>
              </div>

              {/* 4 Function Dates Centered Inside Each of the 4 Jharokha Arches */}
              {[
                { label: "Haldi", value: "6 Feb 2027", sub: "Morning Festivities", left: "22.6%", width: "11.7%" },
                { label: "Mehndi", value: "7 Feb 2027", sub: "Afternoon Onwards", left: "37.2%", width: "11.6%" },
                { label: "Engagement & Baraat", value: "9 Feb 2027", sub: "11 AM · 8:00 PM", left: "51.7%", width: "11.7%" },
                { label: "Reception", value: "12 Feb 2027", sub: "Evening Celebration", left: "66.2%", width: "11.6%" },
              ].map((info) => (
                <div
                  key={info.label}
                  style={{ left: info.left, width: info.width }}
                  className="absolute top-[55%] bottom-[29%] flex flex-col items-center justify-center text-center px-0.5"
                >
                  <strong className="font-serif text-[7.5px] sm:text-xs md:text-sm text-[#3B101A] leading-tight">
                    {info.value}
                  </strong>
                  <span
                    className="text-[4.5px] sm:text-[7.5px] uppercase tracking-[0.08em] text-[#6B131E] font-semibold mt-0.5 leading-tight"
                    style={{ fontFamily: "var(--font-label)" }}
                  >
                    {info.label}
                  </span>
                  <span className="hidden md:block text-[8.5px] text-[#541B2A]/90 mt-0.5 leading-tight">
                    {info.sub}
                  </span>
                </div>
              ))}
            </motion.div>
          </section>

          {/* ==================== SAVE THE DATE VIDEO SECTION ==================== */}
          <section id="save-the-date" className="py-16 sm:py-24 px-4 bg-[#541B2A]/72 relative overflow-hidden">
            <img src={babysBreath} alt="" aria-hidden="true" className="hidden md:block absolute -left-8 top-8 w-36 h-auto pointer-events-none opacity-60 rotate-12" />
            <img src={babysBreath} alt="" aria-hidden="true" className="hidden md:block absolute -right-8 bottom-8 w-36 h-auto pointer-events-none opacity-60 -scale-x-100 -rotate-12" />
            <motion.div
              className="max-w-4xl mx-auto text-center space-y-6"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75 }}
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#C19A62] font-semibold mb-2" style={{ fontFamily: "var(--font-label)" }}>
                  Save The Date
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl text-[#F7EDE1] leading-tight">
                  A Glimpse of <em className="font-script text-[#C19A62] text-4xl sm:text-6xl font-normal">Our Forever.</em>
                </h2>
              </div>

              <div className="rounded-2xl overflow-hidden border-2 border-[#C19A62]/80 bg-[#26090F] shadow-[0_28px_64px_rgba(0,0,0,0.65)]">
                <video
                  src={saveTheDateVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="w-full max-h-[75vh] object-contain mx-auto bg-black"
                />
              </div>
            </motion.div>
          </section>

          {/* ==================== 6. OUR STORY SECTION ==================== */}
          <section id="story" className="py-16 sm:py-24 px-4 bg-[#3B101A]/72 relative overflow-hidden">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                className="lg:col-span-6 space-y-5 text-center lg:text-left"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75 }}
              >
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#C19A62] font-semibold" style={{ fontFamily: "var(--font-label)" }}>
                  Our Story
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl text-[#F7EDE1] leading-tight">
                  Two Families, <em className="font-script text-[#C19A62] text-4xl sm:text-6xl font-normal">One Beautiful</em> Beginning.
                </h2>
                <p className="text-[#F7EDE1]/85 font-sans text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Some stories begin quietly, then grow into something we could never have imagined. Our journey is a beautiful reminder that love brings two hearts, two families and countless memories together. We cannot wait to celebrate this new chapter with you.
                </p>
                <a
                  href="#events"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#F7EDE1] border-b border-[#C19A62] pb-1.5 hover:text-[#C19A62] transition-colors"
                  style={{ fontFamily: "var(--font-label)" }}
                >
                  <span>See Our Celebration</span>
                  <ArrowRight size={14} />
                </a>
              </motion.div>

              {/* Right: 4-Photo Tilted Polaroid Collage (Photos 2, 4, 6, 8) */}
              <motion.div
                className="lg:col-span-6 relative h-[380px] sm:h-[440px] flex items-center justify-center"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.1 }}
              >
                <div className="relative w-full max-w-[460px] h-full">
                  <div className="absolute left-4 top-2 w-[46%] aspect-[4/5] p-1.5 bg-[#F7EDE1] border border-[#C19A62] rounded shadow-[0_18px_36px_rgba(0,0,0,0.45)] -rotate-6 z-10 overflow-hidden">
                    <img src={photo2} alt="Side by Side" className="w-full h-full object-cover object-[center_20%]" />
                  </div>
                  <div className="absolute right-2 top-6 w-[44%] aspect-[4/3] p-1.5 bg-[#F7EDE1] border border-[#C19A62] rounded shadow-[0_18px_36px_rgba(0,0,0,0.45)] rotate-6 z-20 overflow-hidden">
                    <img src={photo4} alt="By the Bonfire" className="w-full h-full object-cover object-[center_30%]" />
                  </div>
                  <div className="absolute left-0 bottom-2 w-[45%] aspect-[4/5] p-1.5 bg-[#F7EDE1] border-2 border-[#C19A62] rounded shadow-[0_22px_44px_rgba(0,0,0,0.55)] rotate-2 z-30 overflow-hidden">
                    <img src={photo6} alt="The Red Door" className="w-full h-full object-cover object-[center_20%]" />
                  </div>
                  <div className="absolute right-6 bottom-0 w-[45%] aspect-[4/3] p-1.5 bg-[#F7EDE1] border border-[#C19A62] rounded shadow-[0_20px_40px_rgba(0,0,0,0.5)] -rotate-3 z-20 overflow-hidden">
                    <img src={photo8} alt="Walk With Me" className="w-full h-full object-cover object-[center_20%]" />
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ==================== 9. THE WEDDING DAY – JOURNEY PATH TIMELINE ==================== */}
          <section id="events" className="py-16 sm:py-24 px-4 bg-[#3B101A]/78 relative overflow-hidden">
            {/* Side baby's breath floral accents */}
            <img src={babysBreath} alt="" aria-hidden="true" className="hidden md:block absolute -left-8 top-10 w-36 h-auto pointer-events-none opacity-65 rotate-12" />
            <img src={babysBreath} alt="" aria-hidden="true" className="hidden md:block absolute -right-8 bottom-6 w-36 h-auto pointer-events-none opacity-65 -scale-x-100 -rotate-12" />

            {/* Center floral divider ("beech mai") above The Day */}
            <div className="flex justify-center mb-4">
              <img src={babysBreath} alt="" aria-hidden="true" className="w-14 sm:w-16 h-auto opacity-85 rotate-[75deg] pointer-events-none drop-shadow" />
            </div>
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12 sm:mb-16">
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#C19A62] font-semibold mb-2" style={{ fontFamily: "var(--font-label)" }}>
                  Five Gatherings &bull; One Beautiful Beginning
                </p>
                <p
                  className="text-5xl sm:text-7xl text-[#F7EDE1] leading-none"
                  style={{ fontFamily: "var(--font-script)" }}
                >
                  The Day
                </p>
                <div className="flex items-center justify-center gap-3 mt-3">
                  <span className="h-px w-12 bg-[#C19A62]/60" />
                  <span className="w-2 h-2 rotate-45 border border-[#C19A62]" />
                  <span className="h-px w-12 bg-[#C19A62]/60" />
                </div>
              </div>

              <div className="relative">
                {/* Flowing Dotted Gold Journey Path on Desktop */}
                <svg
                  viewBox="0 0 1000 60"
                  preserveAspectRatio="none"
                  className="hidden md:block absolute top-6 left-[9%] w-[82%] h-12 pointer-events-none"
                  aria-hidden="true"
                >
                  <path
                    d="M 0,30 Q 125,6 250,30 T 500,30 T 750,30 T 1000,30"
                    fill="none"
                    stroke="#C19A62"
                    strokeWidth="1.6"
                    strokeDasharray="4 5"
                    opacity="0.75"
                  />
                </svg>

                {/* Vertical Gold Journey Path on Mobile */}
                <div className="md:hidden absolute left-7 top-6 bottom-6 w-px border-l border-dashed border-[#C19A62]/60" aria-hidden="true" />

                <div className="grid grid-cols-1 md:grid-cols-6 gap-8 md:gap-4 relative z-10">
                  {events.map((event, idx) => {
                    const EventIcon = event.Icon;
                    return (
                      <motion.div
                        key={event.name}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.08 }}
                        className="flex md:flex-col items-start md:items-center text-left md:text-center gap-4 md:gap-0"
                      >
                        {/* Double-Ringed Medallion Icon */}
                        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full p-1 border border-[#C19A62] bg-[#26090F] shadow-[0_10px_24px_rgba(0,0,0,0.45)] flex items-center justify-center shrink-0 md:mb-5">
                          <div className="w-full h-full rounded-full border border-[#C19A62]/35 flex items-center justify-center">
                            <EventIcon />
                          </div>
                        </div>

                        <div className="flex-1 md:flex-none flex flex-col md:items-center">
                          <span
                            className="inline-block w-fit px-2.5 py-0.5 rounded-full bg-[#26090F]/80 border border-[#C19A62]/45 text-[9.5px] uppercase tracking-[0.16em] text-[#DFBE8A] font-semibold mb-1.5"
                            style={{ fontFamily: "var(--font-label)" }}
                          >
                            {event.day}
                          </span>
                          <h3 className="font-serif text-2xl sm:text-[1.65rem] text-[#F7EDE1] leading-tight">
                            {event.name}
                          </h3>
                          <p className="text-xs text-[#F7EDE1]/85 mt-1 font-sans">{event.time}</p>
                          {event.venue && (
                            <p className="text-xs text-[#E9D4C2]/75 mt-0.5 font-serif italic max-w-[190px]">
                              {event.venue}
                            </p>
                          )}
                          {event.mapUrl && (
                            <a
                              href={event.mapUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-2.5 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#26090F]/85 hover:bg-[#C19A62] text-[#F7EDE1] hover:text-[#26090F] border border-[#C19A62]/65 text-[10px] uppercase tracking-[0.16em] font-semibold transition-colors w-fit"
                              style={{ fontFamily: "var(--font-label)" }}
                            >
                              <MapPin size={10} />
                              <span>Location &rarr;</span>
                            </a>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* ==================== 10. OVERLAPPING POLAROID SCRAPBOOK COLLAGE ==================== */}
          <section id="moments" className="py-16 sm:py-24 px-4 sm:px-6 bg-[#3B101A]/76 text-[#F7EDE1] relative overflow-hidden">
            {/* Subtle Antique Gold Inner Frame Border */}
            <div className="absolute inset-3 sm:inset-5 border border-[#C19A62]/30 rounded-xl pointer-events-none" aria-hidden="true" />
            {/* Side & Center Baby's Breath Sprigs */}
            <img src={babysBreath} alt="" aria-hidden="true" className="hidden sm:block absolute -left-6 bottom-6 w-36 lg:w-44 h-auto pointer-events-none opacity-75 rotate-6" />
            <img src={babysBreath} alt="" aria-hidden="true" className="hidden sm:block absolute -right-6 top-6 w-36 lg:w-44 h-auto pointer-events-none opacity-75 -scale-x-100 -rotate-6" />

            <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-4 text-center lg:text-left space-y-5">
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#C19A62] font-semibold" style={{ fontFamily: "var(--font-label)" }}>
                  Captured Together
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl text-[#F7EDE1] leading-tight">
                  Moments Worth <em className="font-script text-[#C19A62] text-4xl sm:text-6xl font-normal">Keeping</em> Forever.
                </h2>
                <p className="font-serif italic text-base sm:text-lg text-[#E9D4C2]/90 leading-relaxed max-w-md mx-auto lg:mx-0">
                  &ldquo;Every photograph holds a quiet promise, a shared laugh, and the warmth of two families becoming one.&rdquo;
                </p>
              </div>

              {/* Right: 6-Photo Polaroid Collage (Photos 1, 3, 5, 7, 9, 10 — zero duplicates) */}
              <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5 items-center justify-items-center py-2">
                {[
                  { src: photo1, label: "Ankita & Shivam", pos: "center 20%", rot: "-rotate-2" },
                  { src: photo3, label: "Held in Love", pos: "center 20%", rot: "rotate-2" },
                  { src: photo5, label: "Heritage Smiles", pos: "center 20%", rot: "-rotate-1" },
                  { src: photo7, label: "Golden Glow", pos: "center 25%", rot: "rotate-2" },
                  { src: photo9, label: "9. February 2027", pos: "center 22%", rot: "-rotate-2" },
                  { src: photo10, label: "Our Beginning", pos: "center 25%", rot: "rotate-1" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`relative w-full max-w-[220px] bg-[#FFFDF9] p-2 pb-6 rounded-[3px] shadow-[0_16px_36px_rgba(38,9,15,0.3)] border border-[#E2D4C3] transition-transform duration-300 hover:rotate-0 hover:scale-105 hover:z-30 ${item.rot}`}
                  >
                    <span
                      className={`absolute -top-2 ${idx % 2 === 0 ? "right-4 rotate-[26deg]" : "left-4 -rotate-[24deg]"} w-10 h-3.5 bg-[#E4DAC3]/85 shadow-sm pointer-events-none`}
                      aria-hidden="true"
                    />
                    <div className="aspect-[4/4.2] w-full overflow-hidden bg-[#E9D4C2]">
                      <img
                        src={item.src}
                        alt={item.label}
                        style={{ objectPosition: item.pos }}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <span className="font-script text-lg sm:text-xl text-[#3B101A] block text-center pt-2 leading-none">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Fullscreen Lightbox Modal */}
          <AnimatePresence>
            {lightboxIdx !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-[#26090F]/95 backdrop-blur-md flex items-center justify-center p-4"
                onClick={() => setLightboxIdx(null)}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close fullscreen gallery"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#3B101A] border border-[#C19A62]/60 text-[#F7EDE1] flex items-center justify-center cursor-pointer"
                >
                  <X size={20} />
                </button>

                <div className="relative max-w-3xl w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
                  <div className="w-full max-h-[74vh] rounded-2xl overflow-hidden border-2 border-[#C19A62] bg-[#3B101A]">
                    <img
                      src={collagePhotos[lightboxIdx].src}
                      alt={collagePhotos[lightboxIdx].title}
                      className="w-full max-h-[74vh] object-contain mx-auto"
                    />
                  </div>
                  <div className="mt-4 text-center text-[#F7EDE1]">
                    <p className="font-serif text-xl">{collagePhotos[lightboxIdx].title}</p>
                    <p className="text-xs text-[#F7EDE1]/75 mt-1">{collagePhotos[lightboxIdx].caption}</p>
                  </div>
                  <div className="flex items-center gap-6 mt-4">
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((lightboxIdx - 1 + collagePhotos.length) % collagePhotos.length)}
                      className="px-4 py-2 rounded-full border border-[#C19A62]/60 text-[#F7EDE1] text-xs uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                    >
                      <ChevronLeft size={16} /> Prev
                    </button>
                    <span className="text-xs text-[#C19A62] tracking-widest">
                      {String(lightboxIdx + 1).padStart(2, "0")} / {String(collagePhotos.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((lightboxIdx + 1) % collagePhotos.length)}
                      className="px-4 py-2 rounded-full border border-[#C19A62]/60 text-[#F7EDE1] text-xs uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                    >
                      Next <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ==================== 11. VENUE SECTION (Wedding + Reception) ==================== */}
          <section id="location" className="py-16 sm:py-24 px-4 bg-[#541B2A]/72">
            <div className="max-w-6xl mx-auto space-y-12">
              {/* Wedding Venue (9 Feb 2027) */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-4 space-y-4">
                  <p className="text-[11px] uppercase tracking-[0.26em] text-[#C19A62] font-semibold" style={{ fontFamily: "var(--font-label)" }}>
                    We&rsquo;ll Meet You There
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#F7EDE1]">
                    Kanpur, With <em className="font-script text-[#C19A62] text-4xl sm:text-5xl font-normal">All Our Love.</em>
                  </h2>
                  <p className="text-sm text-[#F7EDE1]/85">
                    Join us as we celebrate the most beautiful beginning of our lives.
                  </p>
                  <div className="flex items-start gap-2.5 text-[#F7EDE1]">
                    <MapPin size={18} className="text-[#C19A62] shrink-0 mt-1" />
                    <address className="not-italic text-sm leading-relaxed">
                      <strong className="tracking-wider uppercase text-xs text-[#C19A62] block">Wedding &middot; 9 Feb 2027 &mdash; SR GALAXY</strong>
                      Taudhakpur Rd, Naubasta<br />
                      Kanpur, Uttar Pradesh 208021
                    </address>
                  </div>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#F7EDE1] hover:bg-[#C19A62] text-[#26090F] text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
                  >
                    <span>Get Directions</span>
                    <ArrowRight size={15} />
                  </a>
                </div>

                <div className="md:col-span-5">
                  <div className="rounded-xl overflow-hidden border-2 border-[#C19A62]/70 bg-[#26090F] shadow-xl">
                    <iframe
                      title="SR Galaxy Kanpur Map"
                      src="https://www.google.com/maps?q=SR+GALAXY+Taudhakpur+Rd+Naubasta+Kanpur+Uttar+Pradesh+208021&output=embed"
                      className="w-full h-56 border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>

                <div className="md:col-span-3 flex justify-center">
                  <div className="bg-[#F7EDE1] text-[#3B101A] p-5 rounded-2xl border-2 border-[#C19A62] shadow-[0_20px_44px_rgba(0,0,0,0.38)] text-center w-full max-w-[230px]">
                    <div className="inline-block p-2 border border-[#C19A62]/55 rounded-xl bg-white">
                      <QRCodeSVG value={directionsUrl} size={150} bgColor="#FFFFFF" fgColor="#26090F" level="H" includeMargin />
                    </div>
                    <p className="font-serif italic text-sm text-[#3B101A] mt-2.5">Scan for Location</p>
                    <span className="block text-[9px] tracking-[0.2em] uppercase text-[#C19A62] font-semibold mt-1">
                      SR GALAXY · KANPUR
                    </span>
                  </div>
                </div>
              </div>

              {/* Reception Location (12 Feb 2027) */}
              <div className="border-t border-[#C19A62]/25 pt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-4 space-y-4">
                  <p className="text-[11px] uppercase tracking-[0.26em] text-[#C19A62] font-semibold" style={{ fontFamily: "var(--font-label)" }}>
                    Reception &middot; 12 February 2027
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#F7EDE1]">
                    Varanasi, With <em className="font-script text-[#C19A62] text-4xl sm:text-5xl font-normal">All Our Joy.</em>
                  </h3>
                  <p className="text-sm text-[#F7EDE1]/85">
                    Continue the celebrations with dinner, music, and warm blessings on 12 February 2027.
                  </p>
                  <div className="flex items-start gap-2.5 text-[#F7EDE1]">
                    <MapPin size={18} className="text-[#C19A62] shrink-0 mt-1" />
                    <address className="not-italic text-sm leading-relaxed">
                      <strong className="tracking-wider uppercase text-xs text-[#C19A62] block">Reception &middot; 12 Feb 2027 &mdash; PARAS LAWN</strong>
                      Kandwa Gate<br />
                      Varanasi, Uttar Pradesh 221004
                    </address>
                  </div>
                  <a
                    href={receptionDirectionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#F7EDE1] hover:bg-[#C19A62] text-[#26090F] text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
                  >
                    <span>Get Reception Directions</span>
                    <ArrowRight size={15} />
                  </a>
                </div>

                <div className="md:col-span-5">
                  <div className="rounded-xl overflow-hidden border-2 border-[#C19A62]/70 bg-[#26090F] shadow-xl">
                    <iframe
                      title="Paras Lawn Varanasi Map"
                      src="https://www.google.com/maps?q=Paras+Lawn+Kandwa+Gate+Varanasi+Uttar+Pradesh+221004&output=embed"
                      className="w-full h-56 border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>

                <div className="md:col-span-3 flex justify-center">
                  <div className="bg-[#F7EDE1] text-[#3B101A] p-5 rounded-2xl border-2 border-[#C19A62] shadow-[0_20px_44px_rgba(0,0,0,0.38)] text-center w-full max-w-[230px]">
                    <div className="inline-block p-2 border border-[#C19A62]/55 rounded-xl bg-white">
                      <QRCodeSVG value={receptionDirectionsUrl} size={150} bgColor="#FFFFFF" fgColor="#26090F" level="H" includeMargin />
                    </div>
                    <p className="font-serif italic text-sm text-[#3B101A] mt-2.5">Scan for Reception</p>
                    <span className="block text-[9px] tracking-[0.2em] uppercase text-[#C19A62] font-semibold mt-1">
                      PARAS LAWN · VARANASI
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==================== 12. FOOTER ==================== */}
          <footer className="py-16 px-4 text-center bg-[#26090F]/82 text-[#F7EDE1] relative overflow-hidden">
            <img src={babysBreath} alt="" aria-hidden="true" className="hidden sm:block absolute -left-6 bottom-0 w-32 h-auto pointer-events-none opacity-60 rotate-12" />
            <img src={babysBreath} alt="" aria-hidden="true" className="hidden sm:block absolute -right-6 bottom-0 w-32 h-auto pointer-events-none opacity-60 -scale-x-100 -rotate-12" />
            <div className="flex justify-center mb-3">
              <img src={babysBreath} alt="" aria-hidden="true" className="w-12 h-auto opacity-80 rotate-[75deg] pointer-events-none" />
            </div>
            <svg viewBox="0 0 180 28" className="w-36 h-7 mx-auto mb-4 text-[#C19A62]" fill="none" aria-hidden="true">
              <line x1="10" y1="14" x2="68" y2="14" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
              <line x1="112" y1="14" x2="170" y2="14" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
              <path d="M90 4 C94 10, 94 18, 90 24 C86 18, 86 10, 90 4Z" fill="currentColor" />
              <path d="M90 14 C98 10, 105 11, 108 14 C104 17, 98 18, 90 14Z" fill="currentColor" opacity="0.8" />
              <path d="M90 14 C82 10, 75 11, 72 14 C76 17, 82 18, 90 14Z" fill="currentColor" opacity="0.8" />
            </svg>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#C19A62] font-semibold" style={{ fontFamily: "var(--font-label)" }}>
              With Love, From Our Families
            </p>
            <p className="font-script text-4xl sm:text-6xl text-[#F7EDE1] my-3">Ankita &amp; Shivam</p>
            <p className="font-serif italic text-base text-[#F7EDE1]/85 mb-6">Forever Begins Together.</p>
            <button
              onClick={shareInvitation}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#C19A62]/65 text-[#F7EDE1] hover:bg-[#541B2A] text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer"
            >
              <span>{shared ? "Invitation Link Ready" : "Share Invitation"}</span>
              <Share2 size={14} />
            </button>
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#C19A62]/80 mt-8">
              6 &mdash; 12 February 2027 &bull; Kanpur
            </p>
          </footer>
        </motion.div>
      )}
    </main>
  );
}
