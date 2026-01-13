import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GiftBox } from "@/components/GiftBox";
import { MusicPlayer } from "@/components/MusicPlayer";
import { useGeneratePoem } from "@/hooks/use-ai";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ArrowRight, Heart, Star, Sparkles, Send, Share2, QrCode, MessageCircle } from "lucide-react";
import photo from "@assets/stock_images/WhatsApp_Image_2026-01-13_at_5.50.32_PM_1768306809415.jpeg";
import finalPhoto from "@assets/stock_images/WhatsApp_Image_2026-01-13_at_5.50.32_PM_1768306809415.jpeg";
import { QRCodeSVG } from "qrcode.react";

// Animation Variants
const pageVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 }
};

import songPath from "@/assets/song.mp3";

export default function Home() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [showContent, setShowContent] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);
  const [showQR, setShowQR] = useState(false);
  
  const currentUrl = window.location.href;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`Check out this special birthday surprise: ${currentUrl}`)}`;
  
  useEffect(() => {
    const startMusic = () => {
      if (!musicStarted) {
        setMusicStarted(true);
      }
    };

    window.addEventListener('click', startMusic);
    window.addEventListener('touchstart', startMusic);

    return () => {
      window.removeEventListener('click', startMusic);
      window.removeEventListener('touchstart', startMusic);
    };
  }, [musicStarted]);

  // Handlers
  const handleOpenGift = () => {
    setShowContent(true);
    setMusicStarted(true);
  };

  const nextStep = () => {
    setStep(prev => (prev < 3 ? prev + 1 : prev) as 1 | 2 | 3);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 md:p-8 overflow-hidden relative">
      <MusicPlayer autoPlay={musicStarted} />
      
      {/* Share Button & QR Modal */}
      <div className="fixed top-6 right-6 z-50 flex gap-2">
        <button 
          onClick={() => setShowQR(!showQR)}
          className="p-3 rounded-full bg-white/80 backdrop-blur-sm border border-primary/20 text-primary shadow-lg hover-elevate active-elevate-2"
          title="Share QR Code"
        >
          <QrCode size={20} />
        </button>
      </div>

      <AnimatePresence>
        {showQR && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowQR(false)}
          >
            <div 
              className="bg-white p-8 rounded-3xl shadow-2xl flex flex-col items-center gap-6 max-w-sm w-full"
              onClick={e => e.stopPropagation()}
            >
              <h3 className="text-2xl font-bold text-primary">Share the Love</h3>
              <div className="flex flex-col items-center gap-4 w-full">
                <div id="qr-code-to-download" className="p-4 bg-white border-8 border-primary/10 rounded-2xl shadow-inner">
                  <QRCodeSVG value={currentUrl} size={200} />
                </div>
                
                <p className="text-sm text-muted-foreground text-center italic">
                  Take a screenshot of this QR code to share it!
                </p>

                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-xl bg-[#25D366] text-white font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform shadow-lg shadow-[#25D366]/20"
                >
                  <MessageCircle size={20} />
                  Share Link on WhatsApp
                </a>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                Scan this QR code to open the birthday surprise on another device!
              </p>
              <button 
                onClick={() => setShowQR(false)}
                className="w-full py-3 rounded-xl bg-primary text-white font-bold hover-elevate"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            key="step1"
            className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[80vh]"
            initial="initial" animate="animate" exit="exit" variants={pageVariants}
            transition={{ duration: 0.5 }}
          >
            {!showContent ? (
              <div className="flex flex-col items-center">
                <h1 className="text-4xl md:text-5xl lg:text-6xl text-center mb-12 text-primary drop-shadow-sm">
                  A Special Surprise <br/> <span className="text-foreground/80 text-3xl md:text-4xl">For My Love</span>
                </h1>
                <GiftBox onOpen={handleOpenGift} />
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card rounded-3xl p-8 md:p-12 text-center max-w-lg mx-auto relative overflow-hidden"
              >
                {/* Decorative background elements */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary/50 via-accent/50 to-primary/50" />
                <Sparkles className="absolute top-6 right-6 text-accent w-8 h-8 opacity-50" />
                
                <h2 className="text-5xl md:text-6xl text-primary mb-6 heartbeat">Happy Birthday!</h2>
                <div className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 font-hand whitespace-pre-line text-left">
                  {`Hamari pehli baat LinkedIn pe hui thi start,  
Professional journey se dil ne liya personal wala part.  
Thode gusse wale ho, par ho bilkul pure heart,  
Bacche jaise ho, par ho meri life ka sabse pyara part.  

Career ke raaste pe ab saath zindagi bhar chalna hai,  
Har janamdin pe tumhe aur zor se apna kehna hai.  
Main bohot grateful hoon, jo mila mujhe tera pyar,  
I love you my love, tu hi mera duniya bhar ka yaar.`}
                </div>
                <button
                  onClick={nextStep}
                  className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-200 bg-primary rounded-full hover:bg-primary/90 hover:scale-105 hover:shadow-lg hover:shadow-primary/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                >
                  Take a walk down memory lane
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            className="w-full max-w-4xl mx-auto flex flex-col items-center min-h-[80vh] justify-center"
            initial="initial" animate="animate" exit="exit" variants={pageVariants}
            transition={{ duration: 0.5 }}
          >
            <div className="grid md:grid-cols-2 gap-8 items-center glass-card rounded-3xl p-6 md:p-10 w-full">
              {/* Photo Side */}
              <div className="relative transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                <div className="absolute inset-0 bg-white shadow-lg rounded-sm transform translate-x-2 translate-y-2" />
                <div className="relative bg-white p-4 pb-16 shadow-xl rounded-sm">
                  <div className="aspect-[4/5] overflow-hidden bg-gray-100 rounded-sm">
                    {/* STOCK IMAGE IMPORTED FROM ASSETS */}
                    <img 
                      src={photo} 
                      alt="Us together" 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <p className="absolute bottom-4 left-0 w-full text-center font-hand text-2xl text-gray-600">
                    Just the two of us...
                  </p>
                </div>
                {/* Tape effect */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-white/40 backdrop-blur-sm shadow-sm rotate-2" />
              </div>

              {/* Text Side */}
              <div className="text-center md:text-left space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium">
                  <Heart className="w-4 h-4 fill-current" />
                  <span>Cherished Memories</span>
                </div>
                
                <h2 className="text-4xl md:text-5xl leading-tight">
                  Every moment with you is a <span className="text-primary italic">treasure</span>.
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Looking at this photo, I'm reminded of why I fall for you every single day. Your smile is my favorite sight, and being with you is my favorite place to be.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Every moment we spend together is a memory I'll cherish forever. You are my best friend and my greatest adventure. I love you so much.
                </p>

                <div className="pt-4">
                  <button
                    onClick={nextStep}
                    className="w-full md:w-auto inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-200 bg-primary rounded-full hover:bg-primary/90 hover:scale-105 hover:shadow-lg hover:shadow-primary/30"
                  >
                    One last surprise for you
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <PoemGenerator key="step3" />
        )}
      </AnimatePresence>
    </div>
  );
}

function PoemGenerator() {
  const [topic, setTopic] = useState("");
  const { mutate, isPending, data, error } = useGeneratePoem();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      toast({
        title: "Please tell me something",
        description: "I need a little inspiration to write your poem!",
        variant: "destructive",
      });
      return;
    }
    mutate({ topic, tone: "romantic" });
  };

  return (
    <motion.div
      className="w-full max-w-2xl mx-auto"
      initial="initial" animate="animate" exit="exit" variants={pageVariants}
    >
      <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
        <div className="mb-8 overflow-hidden rounded-2xl aspect-video border-4 border-white/50 shadow-lg">
          <img 
            src={finalPhoto} 
            alt="Our final memory" 
            className="w-full h-full object-cover"
          />
        </div>
        {/* Decorative Circles */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />

        <div className="relative z-10">
          {!data ? (
            <div className="text-center space-y-8">
              <div>
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-6">
                  <Sparkles size={24} />
                </div>
                <h2 className="text-4xl font-bold mb-3">A Poem Just For You</h2>
                <p className="text-muted-foreground text-lg">
                  Tell me what you love most about our relationship, a fond memory, or just a word that describes us. I'll turn it into poetry.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="relative">
                  <textarea
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., our first date at the coffee shop, the way you laugh, our road trip..."
                    className="w-full min-h-[120px] p-4 rounded-xl border-2 border-border bg-white/50 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all resize-none text-lg placeholder:text-muted-foreground/50"
                    disabled={isPending}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-primary to-primary/90 text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none transition-all duration-200 flex items-center justify-center gap-2"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="animate-spin" />
                      Weaving magic words...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Generate Poem
                    </>
                  )}
                </button>
              </form>
              
              {error && (
                <p className="text-destructive mt-4 font-medium">
                  Oops! The muse is shy. Please try again.
                </p>
              )}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="mb-8">
                <Star className="w-8 h-8 text-accent mx-auto mb-2 fill-current" />
                <h3 className="text-3xl font-bold text-primary mb-2">My Dearest...</h3>
                <div className="w-16 h-1 bg-primary/20 mx-auto rounded-full" />
              </div>

              <div className="bg-white/80 p-8 rounded-xl shadow-inner border border-white/50 mb-8 relative">
                 <div className="font-hand text-2xl md:text-3xl leading-relaxed text-foreground/90 whitespace-pre-wrap">
                  {data.poem}
                 </div>
                 <div className="mt-8 text-right font-hand text-xl text-primary opacity-80">
                   - Forever Yours
                 </div>
              </div>

              <div className="flex justify-center gap-4">
                 <button 
                   onClick={() => window.location.reload()}
                   className="px-6 py-2 rounded-full border border-border hover:bg-muted text-muted-foreground transition-colors"
                 >
                   Start Over
                 </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
