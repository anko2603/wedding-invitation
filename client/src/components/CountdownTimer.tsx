import { useState, useEffect } from "react";

const WEDDING_DATE = new Date("2027-02-09T18:00:00+05:30").getTime();

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = WEDDING_DATE - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#3B101A] via-[#26090F] to-[#3B101A] p-7 sm:p-12 border border-[#C19A62]/70 shadow-[0_26px_60px_rgba(0,0,0,0.45)] relative overflow-hidden text-center">
        <div className="absolute inset-2.5 sm:inset-3.5 rounded-xl sm:rounded-2xl border border-[#C19A62]/30 pointer-events-none" />

        <p className="relative z-10 text-[10px] uppercase tracking-[0.26em] text-[#C19A62] font-semibold">
          Counting Down
        </p>
        <h2 className="relative z-10 font-serif text-3xl sm:text-5xl text-[#F7EDE1] mt-2 mb-7">
          Until Our <em className="font-script text-[#C19A62] font-normal text-4xl sm:text-6xl">Forever</em> Begins.
        </h2>

        <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-6 text-[#F7EDE1]">
          {[
            { label: "Days", value: pad(timeLeft.days) },
            { label: "Hours", value: pad(timeLeft.hours) },
            { label: "Minutes", value: pad(timeLeft.minutes) },
            { label: "Seconds", value: pad(timeLeft.seconds) },
          ].map((unit, idx) => (
            <div key={unit.label} className="flex items-center gap-2 sm:gap-6">
              <div className="flex flex-col items-center">
                <span className="font-serif text-3xl sm:text-6xl font-medium tracking-wider tabular-nums text-[#F7EDE1]">
                  {unit.value}
                </span>
                <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.22em] text-[#C19A62] mt-1.5 font-medium">
                  {unit.label}
                </span>
              </div>
              {idx < 3 && (
                <span className="font-serif text-2xl sm:text-5xl text-[#C19A62]/80 -mt-5">
                  :
                </span>
              )}
            </div>
          ))}
        </div>

        <p className="relative z-10 text-xs sm:text-sm text-[#F7EDE1]/75 italic font-serif mt-6">
          9 February 2027 &middot; Kanpur, India
        </p>
      </div>
    </div>
  );
}
