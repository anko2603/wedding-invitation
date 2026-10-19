import { useEffect, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { MusicPlayer } from "@/components/MusicPlayer";
import { WaxSealEnvelope } from "@/components/WaxSealEnvelope";
import { CountdownTimer } from "@/components/CountdownTimer";
import { ArrowDown, ArrowRight, BookOpen, CalendarDays, Check, ChevronLeft, ChevronRight, MapPin, Share2, Sparkles } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import rokaPortrait from "@/assets/album/roka_couple_portrait.jpg";
import rokaHands from "@/assets/album/roka_holding_hands.jpg";
import rokaSitting from "@/assets/album/roka_ceremony_sitting.jpg";
import rokaFamily from "@/assets/album/roka_family_blessings.jpg";

const directionsUrl = "https://maps.app.goo.gl/v5Souo1SjoUYkH4N7";
const albumPages = [
  {
    image: rokaPortrait,
    title: "The Roka Ceremony",
    detail: "Ankita & Shivam smiling together under the blooms, beginning our forever.",
    tag: "Our Beginning",
    objectPosition: "center 22%",
  },
  {
    image: rokaHands,
    title: "Hand in Hand, Forever",
    detail: "Two souls, sacred mehendi, and an unbroken promise held close.",
    tag: "Sacred Bond",
    objectPosition: "center 60%",
  },
  {
    image: rokaSitting,
    title: "Auspicious Rituals",
    detail: "Blessed with the ceremonial red chunari, sacred coconut, and traditional shagun.",
    tag: "Ceremony",
    objectPosition: "center 30%",
  },
  {
    image: rokaFamily,
    title: "Two Families, One Heart",
    detail: "Parents and elders gathered around to shower unconditional love and blessings.",
    tag: "Family Blessings",
    objectPosition: "center 48%",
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
  const [albumOpen, setAlbumOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [page, setPage] = useState(0);
  const [shared, setShared] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const albumRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);
  const isScratching = useRef(false);
  const scratchedCount = useRef(0);
  const reducedMotion = useReducedMotion();
  const transition = reducedMotion ? { duration: 0.01 } : { duration: 0.65, ease: [0.22, 0.7, 0.25, 1] as const };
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

      // Luxurious Rose-Wine Metallic Foil Gradient
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, "#a84c60");
      grad.addColorStop(0.25, "#c57384");
      grad.addColorStop(0.5, "#9c4255");
      grad.addColorStop(0.75, "#c97e8e");
      grad.addColorStop(1, "#833142");

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Gold shimmer dust particles
      ctx.fillStyle = "rgba(255, 238, 205, 0.32)";
      for (let i = 0; i < 220; i++) {
        const x = (i * 79) % width;
        const y = (i * 47) % height;
        const size = (i % 3) + 1;
        ctx.fillRect(x, y, size, size);
      }

      // Ornate inner gold foil border
      ctx.strokeStyle = "rgba(235, 205, 150, 0.55)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(12, 12, width - 24, height - 24);

      // Scratch callout text
      ctx.fillStyle = "#fff8f0";
      ctx.font = "italic 500 17px 'Playfair Display', Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(45, 15, 22, 0.65)";
      ctx.shadowBlur = 8;
      ctx.fillText("✨ Scratch with finger or cursor to reveal ✨", width / 2, height / 2);
      ctx.shadowBlur = 0;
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
    if (scratchedCount.current > 30) {
      reveal();
    }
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
    if (context && canvas) {
      context.clearRect(0, 0, canvas.width, canvas.height);
    }
    try {
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#d4af37", "#ba5f73", "#fcf5ec", "#e87a90"]
      });
    } catch {
      // safe fallback
    }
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

      <section id="top" className="min-h-[100svh] relative flex flex-col justify-center items-center px-3 sm:px-4 py-12 sm:py-16 overflow-hidden bg-radial-gradient">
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
          <section id="card-details" className="section-wrap pt-8 sm:pt-12 pb-4 sm:pb-6 text-center">
        <motion.div 
          className="max-w-2xl mx-auto rounded-2xl sm:rounded-3xl p-4 sm:p-12 border border-[#dfbe7f]/50 bg-gradient-to-b from-[#fdfaf5] via-[#faf3ec] to-[#f7ece4] shadow-[0_20px_50px_rgba(83,35,47,0.08)] relative overflow-hidden"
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
              onPointerDown={handlePointerDown}
              onPointerMove={scratch}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              onPointerCancel={handlePointerUp}
            />
          )}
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

        <AnimatePresence mode="wait">
          {!albumOpen ? (
            <motion.div
              key="closed-album"
              className="album-closed-wrapper"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, rotateY: -15 }}
              transition={{ duration: 0.55, ease: [0.22, 0.7, 0.25, 1] }}
            >
              <button
                type="button"
                className="album-closed-cover"
                onClick={() => setAlbumOpen(true)}
                aria-label="Tap to open the Roka photo album"
              >
                <div className="album-spine-edge" aria-hidden="true" />
                <div className="album-cover-emboss">
                  <div className="album-cover-header">
                    <span className="album-cover-eyebrow">A FAMILY KEEPSAKE</span>
                    <span className="album-cover-monogram">A <i>&amp;</i> S</span>
                  </div>

                  <div className="album-cover-center">
                    <span className="album-cover-rule" />
                    <h3 className="album-cover-title">The Roka Album</h3>
                    <p className="album-cover-quote">“Where our forever began”</p>
                    <span className="album-cover-date">Kanpur • With Our Families</span>
                    <span className="album-cover-rule" />
                  </div>

                  <div className="album-cover-cta">
                    <span className="album-cta-pill">
                      <BookOpen size={16} />
                      <span>Tap to Open Album</span>
                    </span>
                    <small>4 Cherished Memories Inside</small>
                  </div>
                </div>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="open-album"
              className="album-open-wrapper"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, rotateY: 15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.6, ease: [0.22, 0.7, 0.25, 1] }}
            >
              <div className="album-top-bar">
                <button
                  type="button"
                  className="album-close-btn"
                  onClick={() => setAlbumOpen(false)}
                  aria-label="Close album"
                >
                  <BookOpen size={13} />
                  <span>Close Album</span>
                </button>
                <div className="album-dots">
                  {albumPages.map((_, i) => (
                    <button
                      key={i}
                      className={`album-dot ${i === page ? "active" : ""}`}
                      onClick={() => setPage(i)}
                      aria-label={`Go to memory ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="album-book">
                <div className="book-spine" aria-hidden="true" />
                <div className="book-page book-page--left" aria-hidden="true">
                  <span>ANKITA &amp; SHIVAM</span>
                  <i>Roka • Our story</i>
                  <small className="book-page-date">9 February 2027</small>
                </div>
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
                            style={{ objectPosition: albumPages[page].objectPosition || "center 25%" }}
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
                <span className="album-instruction">Swipe or use buttons to turn</span>
                <button onClick={() => turnPage(1)} aria-label="Next album page"><span>Next</span><ChevronRight size={19} /></button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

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
