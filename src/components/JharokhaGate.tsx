import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Volume2 } from 'lucide-react';
import { COUPLE_INFO } from '../data/weddingData';
import { scrollInvitationToTop } from '../utils/scrollToTop';
import { youtubeAudio } from '../utils/youtubeAudio';

interface JharokhaGateProps {
  onEnter: (withSound: boolean) => void;
}

export function JharokhaGate({ onEnter }: JharokhaGateProps) {
  const [opening, setOpening] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleOpen = (withSound: boolean) => {
    if (opening) return;
    scrollInvitationToTop();
    setOpening(true);
    if (withSound) {
      youtubeAudio.play();
    }

    confetti({
      particleCount: 70,
      spread: 85,
      origin: { y: 0.52 },
      colors: ['#D4AF37', '#F5DF9A', '#9E2A3B', '#185C47', '#FFF5D6'],
    });

    window.setTimeout(() => {
      onEnter(withSound);
    }, 1150);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#030F0C]"
        initial={{ opacity: 1 }}
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.55, delay: opening ? 0.65 : 0 }}
      >
        {/* Ambient radial sanctuary glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(16, 74, 58, 0.55) 0%, rgba(4, 20, 16, 0.96) 72%)',
          }}
        />

        {/* 3D Folding Palace Doors */}
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ perspective: '1600px' }}
        >
          {/* Left Carved Jharokha Door */}
          <motion.div
            className="bg-jali-pattern absolute inset-y-0 left-0 w-1/2 border-r border-royalGold-400/50 bg-gradient-to-br from-[#0B2C24] via-[#061A15] to-[#030E0B] shadow-[inset_-20px_0_60px_rgba(0,0,0,0.65)]"
            style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
            animate={
              opening
                ? { rotateY: -102, opacity: 0.25 }
                : { rotateY: 0, opacity: 1 }
            }
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-4 rounded-l-3xl border border-royalGold-400/25 sm:inset-8" />
          </motion.div>

          {/* Right Carved Jharokha Door */}
          <motion.div
            className="bg-jali-pattern absolute inset-y-0 right-0 w-1/2 border-l border-royalGold-400/50 bg-gradient-to-bl from-[#0B2C24] via-[#061A15] to-[#030E0B] shadow-[inset_20px_0_60px_rgba(0,0,0,0.65)]"
            style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
            animate={
              opening
                ? { rotateY: 102, opacity: 0.25 }
                : { rotateY: 0, opacity: 1 }
            }
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-4 rounded-r-3xl border border-royalGold-400/25 sm:inset-8" />
          </motion.div>

          {/* Center Royal Crest & Interactive Wax Seal */}
          <motion.div
            className="invite-gate-card relative z-10 mx-3 flex max-h-[92dvh] w-full max-w-md flex-col items-center overflow-y-auto rounded-[28px] border border-royalGold-400/45 bg-[#061B16]/90 px-5 py-6 text-center shadow-[0_30px_90px_rgba(0,0,0,0.75),0_0_50px_rgba(212,175,55,0.16)] backdrop-blur-md sm:mx-4 sm:rounded-[32px] sm:px-12 sm:py-12"
            animate={
              opening
                ? { scale: 1.14, opacity: 0, filter: 'blur(8px)' }
                : { scale: 1, opacity: 1, filter: 'blur(0px)' }
            }
            transition={{ duration: 0.6 }}
          >
            {/* Corner ornaments */}
            <span className="absolute left-3.5 top-3.5 h-5 w-5 border-l-2 border-t-2 border-royalGold-400/70" />
            <span className="absolute right-3.5 top-3.5 h-5 w-5 border-r-2 border-t-2 border-royalGold-400/70" />
            <span className="absolute bottom-3.5 left-3.5 h-5 w-5 border-b-2 border-l-2 border-royalGold-400/70" />
            <span className="absolute bottom-3.5 right-3.5 h-5 w-5 border-b-2 border-r-2 border-royalGold-400/70" />

            <p className="font-devanagari text-base tracking-wide text-royalGold-200/90">
              ॥ ॐ श्री गणेशाय नमः ॥
            </p>
            <p className="mt-2 font-cinzel text-[11px] uppercase tracking-[0.34em] text-royalGold-300/80">
              Royal Wedding Invitation
            </p>

            {/* 3D Tiltable Gold Wax Seal Monogram */}
            <motion.button
              type="button"
              onClick={() => handleOpen(true)}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
                const ny = ((e.clientY - rect.top) / rect.height - 0.5) * -18;
                setTilt({ x: ny, y: nx });
              }}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              animate={{ rotateX: tilt.x, rotateY: tilt.y }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              aria-label="Break the royal wax seal and open invitation"
              className="group relative my-4 flex h-28 w-28 shrink-0 items-center justify-center rounded-full focus:outline-none sm:my-6 sm:h-32 sm:w-32"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="animate-mandala-slow absolute -inset-3 rounded-full border border-dashed border-royalGold-400/55" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#F5DF9A] via-[#D4AF37] to-[#7D580C] p-[3px] shadow-[0_12px_35px_rgba(212,175,55,0.45)]">
                <div className="sheen-sweep relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-full border border-royalGold-100/40 bg-gradient-to-br from-[#8F1F2E] via-[#5E111C] to-[#34060D]">
                  <span className="font-display text-2xl font-bold tracking-widest text-gold-foil">
                    A ✦ R
                  </span>
                  <span className="mt-1 font-cinzel text-[9px] tracking-[0.25em] text-royalGold-200/85">
                    04 • 12 • 27
                  </span>
                </div>
              </div>
            </motion.button>

            <h1 className="font-display text-[26px] font-bold tracking-wide text-gold-foil sm:text-4xl">
              {COUPLE_INFO.brideFirst}{' '}
              <span className="font-script text-3xl font-normal text-royalGold-200">&amp;</span>{' '}
              {COUPLE_INFO.groomFirst}
            </h1>
            <p className="mt-2 font-serifEditorial text-base italic text-ivorySilk-200/85">
              Cordially invited by the Sharma &amp; Verma Families
            </p>
            <p className="mt-1 font-cinzel text-[10px] tracking-[0.16em] text-royalGold-300 sm:text-xs sm:tracking-[0.26em]">
              {COUPLE_INFO.weddingWeekDisplay} • UDAIPUR
            </p>

            {/* Primary CTA */}
            <motion.button
              type="button"
              onClick={() => handleOpen(true)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="sheen-sweep relative mt-6 inline-flex max-w-full items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#B58B22] via-[#F5DF9A] to-[#D4AF37] px-4 py-3 font-cinzel text-[10px] font-bold uppercase tracking-[0.12em] text-[#1A1204] shadow-[0_10px_30px_rgba(212,175,55,0.4)] transition sm:mt-7 sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.22em]"
            >
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>Break Seal &amp; Enter</span>
              <Volume2 className="h-4 w-4 shrink-0" />
            </motion.button>

            <button
              type="button"
              onClick={() => handleOpen(false)}
              className="mt-3 font-sansUi text-[11px] tracking-wider text-ivorySilk-300/65 underline decoration-royalGold-400/30 underline-offset-4 transition hover:text-royalGold-200"
            >
              Enter quietly without sound
            </button>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
