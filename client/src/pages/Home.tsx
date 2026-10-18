import { useEffect, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MusicPlayer } from "@/components/MusicPlayer";
import { WaxSealEnvelope } from "@/components/WaxSealEnvelope";
import { CountdownTimer } from "@/components/CountdownTimer";
import { ArrowDown, ArrowRight, CalendarDays, Check, ChevronLeft, ChevronRight, MapPin, Share2 } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import photo1 from "@/assets/album/couple_original.jpg";
import photo2 from "@/assets/album/roka_ceremony.jpg";
import photo3 from "@/assets/album/haldi_moments.jpg";
import photo4 from "@/assets/album/mehndi_magic.jpg";
import photo5 from "@/assets/album/sangeet_dance.jpg";
import photo6 from "@/assets/album/royal_evening.jpg";

const directionsUrl = "https://maps.app.goo.gl/v5Souo1SjoUYkH4N7";
const albumPages = [
  {
    image: photo1,
    title: "A Gentle Beginning",
    detail: "The very first quiet moment when our paths aligned into one forever.",
    tag: "First Chapter",
  },
  {
    image: photo2,
    title: "The Roka Ceremony",
    detail: "A sacred vow and exchange of rings, blessed by our loved ones.",
    tag: "Auspicious Vows",
  },
  {
    image: photo3,
    title: "Haldi Sunshine",
    detail: "Marigold petals, fragrant turmeric, and radiant laughter all around.",
    tag: "Golden Hues",
  },
  {
    image: photo4,
    title: "Mehndi Harmony",
    detail: "Intricate bridal henna painted with heartfelt wishes and deep affection.",
    tag: "Art of Love",
  },
  {
    image: photo5,
    title: "Sangeet & Starlight",
    detail: "Music, joyful rhythm, and dancing under fairy-lit chandeliers.",
    tag: "Celebration",
  },
  {
    image: photo6,
    title: "Royal Twilight",
    detail: "Counting down every second to February 9th, 2027 in Kanpur.",
    tag: "Forever Yours",
  },
];
const events = [
  { name: "Haldi", day: "7 February 2027", time: "5:00 PM–11:00 PM", number: "01" },
  { name: "Mehndi", day: "8 February 2027", time: "5:00 PM–11:00 PM", number: "02" },
  { name: "Engagement", day: "9 February 2027", time: "12:00 PM–3:00 PM", number: "03" },
  { name: "Wedding", day: "9 February 2027", time: "8:00 PM onwards", number: "04" },
];

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [page, setPage] = useState(0);
  const [shared, setShared] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const albumRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();
  const transition = reducedMotion ? { duration: 0.01 } : { duration: 0.65, ease: [0.22, 0.7, 0.25, 1] as const };
  const invitationUrl = typeof window !== "undefined" ? window.location.href : "";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.round(bounds.width * ratio));
      canvas.height = Math.max(1, Math.round(bounds.height * ratio));
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#a94d60";
      ctx.fillRect(0, 0, bounds.width, bounds.height);
      ctx.fillStyle = "rgba(255,246,231,.16)";
      for (let i = 0; i < 110; i++) {
        const x = (i * 97) % Math.max(1, bounds.width);
        const y = (i * 53) % Math.max(1, bounds.height);
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  const scratch = (event: PointerEvent<HTMLCanvasElement>) => {
    if (revealed || event.buttons === 0) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const bounds = canvas.getBoundingClientRect();
    context.globalCompositeOperation = "destination-out";
    context.beginPath();
    context.arc(event.clientX - bounds.left, event.clientY - bounds.top, 25, 0, Math.PI * 2);
    context.fill();
  };

  const reveal = () => {
    setRevealed(true);
    const context = canvasRef.current?.getContext("2d");
    if (context && canvasRef.current) context.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  const turnPage = (direction: number) => setPage((current) => (current + direction + albumPages.length) % albumPages.length);
  const shareInvitation = async () => {
    const title = "Ankita & Shivam — Wedding Invitation";
    const text = "With our families' blessings, Ankita & Shivam invite you to celebrate their wedding.";
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url: invitationUrl });
      } else {
        window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${invitationUrl}`)}`, "_blank", "noopener,noreferrer");
      }
      setShared(true);
      window.setTimeout(() => setShared(false), 2200);
    } catch {
      // A dismissed native share sheet is not an error for the guest.
    }
  };

  const handleOpenInvitation = () => {
    setOpened(true);
    setTimeout(() => {
      const cardEl = document.getElementById("card-details");
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: "smooth" });
      }
    }, 1200);
  };

  return (
    <main className={`invitation-shell ${!opened ? "h-[100svh] overflow-hidden" : "min-h-[100dvh] overflow-x-hidden"}`}>
      <MusicPlayer autoPlay={opened} />
      <header className="site-bar">
        <a className="wordmark" href="#top" aria-label="Ankita and Shivam, back to beginning">A <span>&</span> S</a>
        <button className="share-button" onClick={shareInvitation} aria-label="Share wedding invitation">
          {shared ? <Check size={16} /> : <Share2 size={16} />}
          <span>{shared ? "Link ready" : "Share invitation"}</span>
        </button>
      </header>

      <section id="top" className="min-h-[100svh] relative flex flex-col justify-center items-center px-4 py-16 overflow-hidden bg-radial-gradient">
        {/* Subtle decorative concentric rings */}
        <div className="absolute pointer-events-none rounded-full border border-[#c59b5d]/20 w-[92vw] max-w-[880px] h-[92vw] max-h-[880px]" />
        <div className="absolute pointer-events-none rounded-full border border-[#ba5f73]/15 w-[76vw] max-w-[720px] h-[76vw] max-h-[720px]" />

        <div className="w-full max-w-[560px] z-10 my-auto">
          <WaxSealEnvelope onOpen={handleOpenInvitation} isOpened={opened} />
        </div>

        {opened && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="cover-bottom-note"
          >
            <span>Scroll to explore</span>
            <span className="scroll-line" />
          </motion.div>
        )}
      </section>

      {opened && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Expanded Wedding Card Showcase with Countdown */}
          <section id="card-details" className="section-wrap pt-12 pb-6 text-center">
        <motion.div 
          className="max-w-2xl mx-auto rounded-3xl p-8 sm:p-12 border border-[#dfbe7f]/50 bg-gradient-to-b from-[#fdfaf5] via-[#faf3ec] to-[#f7ece4] shadow-[0_20px_50px_rgba(83,35,47,0.08)] relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Corner gold diamond ornaments */}
          <span className="absolute top-3 left-3 w-2.5 h-2.5 border border-[#c59b5d] rotate-45" />
          <span className="absolute top-3 right-3 w-2.5 h-2.5 border border-[#c59b5d] rotate-45" />
          <span className="absolute bottom-3 left-3 w-2.5 h-2.5 border border-[#c59b5d] rotate-45" />
          <span className="absolute bottom-3 right-3 w-2.5 h-2.5 border border-[#c59b5d] rotate-45" />

          <p className="eyebrow cover-kicker">A Family Celebration • Kanpur</p>
          <div className="cover-flourish" aria-hidden="true"><span /><b /><span /></div>
          <p className="cover-intro">With the blessings of our families</p>
          <h1 className="cover-names">Ankita <em>&amp;</em><br className="mobile-break" /> Shivam</h1>
          <p className="cover-date">9 February 2027 <i>·</i> Kanpur</p>
          <div className="cover-rule"><span /></div>
          <p className="cover-blessing max-w-lg mx-auto">
            Together with our families, we invite you to celebrate our union and be part of the beginning of forever.
          </p>

          {/* Live Countdown */}
          <CountdownTimer />
        </motion.div>
      </section>

      <section className="welcome-section section-wrap">
        <div className="welcome-side-note">A note from us <span>01 / 04</span></div>
        <div className="welcome-copy">
          <p className="eyebrow">The next chapter</p>
          <h2>Two families.<br /><em>One beautiful</em> beginning.</h2>
          <p className="welcome-description">Some stories begin quietly, then gather everyone we love around them. Ours is becoming a marriage—and we would be so glad to celebrate it with you.</p>
          <a href="#events" className="text-link">See the celebration <ArrowDown size={15} /></a>
        </div>
        <div className="welcome-stamp" aria-hidden="true"><span>WITH LOVE</span><b>A<span />S</b><span>FEBRUARY 2027</span></div>
      </section>

      <section id="scratch" className="scratch-section section-wrap">
        <div className="section-heading">
          <p className="eyebrow">A little secret</p>
          <h2>There’s something<br /><em>we can’t wait to share.</em></h2>
        </div>
        <div className={`scratch-card ${revealed ? "scratch-card--revealed" : ""}`}>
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
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                scratch(event);
              }}
              onPointerMove={scratch}
              onPointerUp={() => undefined}
            />
          )}
          {!revealed && <span className="scratch-hint">Scratch to reveal</span>}
          <div className="scratch-card-corner" aria-hidden="true">A + S</div>
        </div>
        <button className="reveal-button" onClick={reveal} aria-label="Reveal the wedding announcement">
          {revealed ? "Announcement revealed" : "Reveal announcement"}
          {!revealed && <ArrowRight size={16} />}
        </button>
      </section>

      <section id="events" className="events-section">
        <div className="section-wrap events-inner">
          <div className="events-heading">
            <p className="eyebrow">Save these days</p>
            <h2>Four gatherings.<br /><em>One joyful beginning.</em></h2>
            <p>Join us for the rituals, the music, and all the little moments in between.</p>
            <div className="calendar-mark"><CalendarDays size={22} /><span>February<br />2027</span></div>
          </div>
          <div className="event-list">
            {events.map((event) => (
              <article className={`event-row ${event.name === "Wedding" ? "event-row--wedding" : ""}`} key={event.name}>
                <span className="event-number">{event.number}</span>
                <div className="event-main">
                  <h3>{event.name}</h3>
                  <p>{event.day}</p>
                </div>
                <time>{event.time}</time>
                <span className="event-dot" aria-hidden="true" />
              </article>
            ))}
            <p className="timezone-note">All timings are India local time (IST).</p>
          </div>
        </div>
      </section>

      <section id="album" ref={albumRef} className="album-section section-wrap" tabIndex={0}
        aria-label="Roka album. Use left and right arrow keys to turn pages."
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") { event.preventDefault(); turnPage(1); }
          if (event.key === "ArrowLeft") { event.preventDefault(); turnPage(-1); }
        }}
        onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }}
        onTouchEnd={(event) => {
          const start = touchStartX.current;
          const end = event.changedTouches[0]?.clientX;
          if (start !== null && end !== undefined && Math.abs(end - start) > 48) turnPage(end < start ? 1 : -1);
          touchStartX.current = null;
        }}>
        <div className="album-title">
          <div><p className="eyebrow">A keepsake in the making</p><h2>The Roka <em>album</em></h2></div>
          <p>Little glimpses from the day our families became one.</p>
        </div>
        <div className="album-book">
          <div className="book-spine" aria-hidden="true" />
          <div className="book-page book-page--left" aria-hidden="true"><span>ANKITA &amp; SHIVAM</span><i>Roka • Our story</i></div>
          <div className="book-page book-page--right">
            <AnimatePresence mode="wait">
              <motion.div
                className="album-page-content"
                key={page}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: 15, x: 14 }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: -12, x: -12 }}
                transition={transition}
              >
                <figure className="album-photo">
                  <div className="album-photo-frame">
                    <motion.img
                      key={albumPages[page].image}
                      src={albumPages[page].image}
                      alt={`${albumPages[page].title} - Ankita & Shivam`}
                      initial={{ scale: 1.1, opacity: 0.85 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.9, ease: [0.22, 0.7, 0.25, 1] }}
                    />
                    <span className="album-moment-tag">{albumPages[page].tag}</span>
                  </div>
                  <figcaption>
                    <strong>{albumPages[page].title}</strong>
                    <span>{albumPages[page].detail}</span>
                  </figcaption>
                </figure>
              </motion.div>
            </AnimatePresence>
            <span className="page-number">{String(page + 1).padStart(2, "0")} <i>/</i> {String(albumPages.length).padStart(2, "0")}</span>
          </div>
        </div>
        <div className="album-controls">
          <button onClick={() => turnPage(-1)} aria-label="Previous album page"><ChevronLeft size={19} /><span>Previous</span></button>
          <span className="album-instruction">Swipe or use ← → to turn the page</span>
          <button onClick={() => turnPage(1)} aria-label="Next album page"><span>Next</span><ChevronRight size={19} /></button>
        </div>
        <p className="album-note">Turn the pages to relive every chapter of our celebration — leading to the sacred vows on 9 February 2027.</p>
      </section>

      <section id="location" className="location-section">
        <div className="location-wrap">
          <div className="location-copy">
            <p className="eyebrow">We’ll meet you there</p>
            <h2>Kanpur, with<br /><em>all our love.</em></h2>
            <div className="location-address">
              <MapPin size={19} />
              <address><strong>SR GALAXY</strong><br />Taudhakpur Rd, Naubasta<br />Kanpur, Uttar Pradesh 208021</address>
            </div>
            <a className="directions-link" href={directionsUrl} target="_blank" rel="noreferrer">
              Get Directions <ArrowRight size={17} />
            </a>
          </div>
          <div className="location-card">
            <div className="location-card-top"><span>FIND YOUR WAY</span><span>26°25′ N · 80°20′ E</span></div>
            <div className="qr-frame">
              <QRCodeSVG value={directionsUrl} size={184} bgColor="#fffaf3" fgColor="#542b35" level="H" includeMargin />
            </div>
            <p>Scan now for location</p>
            <span className="location-card-bottom">SR GALAXY · KANPUR</span>
          </div>
        </div>
      </section>

      <footer className="closing-section">
        <div className="closing-ornament" aria-hidden="true" />
        <p className="eyebrow">With our families</p>
        <p className="closing-script">We can’t wait to celebrate with you.</p>
        <p className="closing-names">ANKITA <span>&amp;</span> SHIVAM</p>
        <button className="footer-share" onClick={shareInvitation}>{shared ? "Invitation link ready" : "Share this invitation"} <Share2 size={15} /></button>
        <p className="footer-date">7 — 9 FEBRUARY 2027 <i>·</i> KANPUR</p>
      </footer>
        </motion.div>
      )}
    </main>
  );
}
