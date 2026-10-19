import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CalendarHeart, Clock } from "lucide-react";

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

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="w-full max-w-xl mx-auto my-6 sm:my-10 px-0 sm:px-4">
      <div className="text-center mb-5">
        <p className="text-[10px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#c59b5d] font-semibold flex items-center justify-center gap-1.5 sm:gap-2">
          <CalendarHeart size={13} className="text-[#ba5f73]" />
          <span>Counting Down To Forever</span>
          <CalendarHeart size={13} className="text-[#ba5f73]" />
        </p>
        <p className="text-[11px] sm:text-xs text-[#8c6d72] italic font-serif mt-1">
          Until we celebrate Ankita &amp; Shivam's wedding day
        </p>
      </div>

      <div className="grid grid-cols-4 gap-1.5 sm:gap-4">
        {timeUnits.map((unit) => (
          <motion.div
            key={unit.label}
            className="flex flex-col items-center justify-center p-2 sm:p-4 rounded-xl bg-white/70 backdrop-blur-sm border border-[#dfbe7f]/40 shadow-[0_4px_16px_rgba(83,35,47,0.05)] text-center"
            whileHover={{ y: -2 }}
          >
            <span className="font-serif font-bold text-xl sm:text-4xl text-[#53232f] tracking-tight">
              {String(unit.value).padStart(2, "0")}
            </span>
            <span className="text-[8px] sm:text-[11px] font-sans uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#ba5f73] mt-0.5 sm:mt-1 font-semibold">
              {unit.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
