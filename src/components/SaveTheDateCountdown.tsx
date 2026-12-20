import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Clock } from 'lucide-react';
import {
  COUPLE_INFO,
  WEDDING_EVENTS,
  downloadIcsFile,
} from '../data/weddingData';
import { PhotoPortrait } from './PhotoPortrait';
import { OrnateDivider } from './RoyalArtwork';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeRemaining(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const WEEK_STRIP = [
  { day: 'FRI', date: '03', label: 'Mehendi & Sangeet', highlight: false },
  { day: 'SAT', date: '04', label: 'Haldi & Shubh Vivah', highlight: true },
  { day: 'SUN', date: '05', label: 'Royal Reception', highlight: false },
];

export function SaveTheDateCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    getTimeRemaining(COUPLE_INFO.targetIsoDate)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeRemaining(COUPLE_INFO.targetIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(3, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      className="bg-ivory-jali relative overflow-hidden border-y border-royalGold-400/40 py-16 text-[#2C1F0A] sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="rounded-[28px] border-2 border-[#B58B22]/45 bg-gradient-to-b from-[#FFFDF8] to-[#F6E9CE] p-4 shadow-[0_24px_70px_rgba(110,77,10,0.16)] sm:rounded-[34px] sm:p-10"
        >
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="mx-auto w-full max-w-[240px] sm:max-w-[260px] lg:col-span-5">
              <div className="animate-frame-glow mughal-arch-clip overflow-hidden border-2 border-[#B58B22]/60 p-1.5 shadow-lg">
                <PhotoPortrait
                  src={COUPLE_INFO.photos.venuePichola}
                  alt="City Palace reflected across Lake Pichola, Udaipur"
                  objectPosition="center 48%"
                  className="mughal-arch-clip aspect-[4/5] w-full"
                />
              </div>
            </div>

            {/* Right Date & Live Countdown */}
            <div className="text-center lg:col-span-7 lg:text-left">
              <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.32em] text-[#8A6612]">
                Save The Auspicious Date
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-gold-foil-dark sm:text-4xl">
                {COUPLE_INFO.weddingDateDisplay}
              </h2>
              <p className="mt-1 font-cinzel text-xs font-semibold uppercase tracking-[0.26em] text-[#7B1E2A]">
                Saturday • Lake Pichola, Udaipur
              </p>

              <OrnateDivider dark={false} />

              {/* 3-Day Wedding Week Strip */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                {WEEK_STRIP.map((item) => (
                  <div
                    key={item.date}
                    className={`rounded-2xl border p-2 text-center transition sm:p-3 ${
                      item.highlight
                        ? 'border-[#B58B22] bg-gradient-to-b from-[#0D352B] to-[#051B16] text-ivorySilk-50 shadow-lg'
                        : 'border-[#B58B22]/35 bg-white/75 text-[#3B2A12]'
                    }`}
                  >
                    <p
                      className={`font-cinzel text-[9px] font-semibold uppercase tracking-[0.16em] sm:text-[10px] sm:tracking-[0.22em] ${
                        item.highlight ? 'text-royalGold-300' : 'text-[#8A6612]'
                      }`}
                    >
                      {item.day}
                    </p>
                    <p className="mt-0.5 font-display text-xl font-bold sm:text-2xl">{item.date}</p>
                    <p
                      className={`mt-1 font-sansUi text-[9px] font-medium leading-tight sm:text-[10px] ${
                        item.highlight ? 'text-ivorySilk-200' : 'text-[#5C4626]'
                      }`}
                    >
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Live Ticking Countdown */}
              <div className="mt-6">
                <div className="mb-2.5 flex items-center justify-center gap-1.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8A6612] lg:justify-start">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Counting Down To Shubh Vivah</span>
                </div>
                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                  {units.map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-2xl border border-[#B58B22]/45 bg-[#07211B] px-1.5 py-2.5 text-center shadow-md sm:px-2 sm:py-3"
                    >
                      <span className="block font-display text-xl font-bold tabular-nums text-gold-foil sm:text-3xl">
                        {unit.value}
                      </span>
                      <span className="mt-1 block font-cinzel text-[7.5px] uppercase tracking-[0.1em] text-royalGold-200/80 sm:text-[9px] sm:tracking-[0.22em]">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={() => downloadIcsFile(WEDDING_EVENTS[3])}
                  className="inline-flex items-center gap-2 rounded-full border border-[#8A6612] bg-[#07211B] px-5 py-2.5 font-cinzel text-[11px] font-semibold uppercase tracking-[0.2em] text-royalGold-200 shadow-md transition hover:bg-[#0D352B]"
                >
                  <CalendarPlus className="h-4 w-4 text-royalGold-300" />
                  <span>Save Wedding Date (.ics)</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
