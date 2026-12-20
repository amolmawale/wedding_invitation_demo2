import { motion } from 'framer-motion';
import { ChevronDown, MapPin, Sparkles } from 'lucide-react';
import { COUPLE_INFO } from '../data/weddingData';
import { PhotoPortrait } from './PhotoPortrait';
import {
  BrassDiya,
  MarigoldToran,
  OrnateDivider,
} from './RoyalArtwork';

export function HeroSection() {
  const scrollToNext = () => {
    document.getElementById('blessing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="bg-jali-pattern relative min-h-[100dvh] overflow-hidden bg-gradient-to-b from-[#041410] via-[#07211B] to-[#041410] pb-20 pt-16 sm:pb-24 sm:pt-14"
    >
      {/* Atmospheric emerald & gold halo */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(212, 175, 55, 0.14) 0%, rgba(13, 53, 43, 0.35) 38%, transparent 70%)',
        }}
      />

      {/* Hanging Marigold Toran & Bells */}
      <MarigoldToran />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-2 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Invitation typography */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left"
          >
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-royalGold-400/40 bg-[#0B2B24]/70 px-3 py-1.5 backdrop-blur-sm sm:px-4">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-royalGold-300" />
              <span className="font-cinzel text-[9px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-royalGold-200 sm:text-[10px] sm:tracking-[0.28em]">
                Shubh Vivah Invitation • Sharma &amp; Verma Families
              </span>
            </div>

            <p className="mt-5 font-devanagari text-lg text-royalGold-200/95 sm:mt-6 sm:text-xl">
              ॥ ॐ श्री गणेशाय नमः ॥
            </p>

            <h1 className="mt-3 font-display text-[28px] font-bold leading-[1.16] tracking-wide text-gold-foil sm:mt-4 sm:text-6xl lg:text-[64px]">
              {COUPLE_INFO.brideFirst}
              <span className="mx-1.5 inline-block font-script text-3xl font-normal text-royalGold-200 sm:mx-3 sm:text-6xl">
                &amp;
              </span>
              {COUPLE_INFO.groomFirst}
            </h1>

            <p className="mx-auto mt-4 max-w-xl font-serifEditorial text-lg italic text-ivorySilk-100/90 sm:text-2xl lg:mx-0">
              “Two souls, one auspicious dawn beside the palaces of Lake Pichola.”
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-7 sm:gap-4 lg:justify-start">
              <div className="w-full max-w-[280px] rounded-2xl border border-royalGold-400/35 bg-[#051B16]/85 px-4 py-3 shadow-goldCard sm:w-auto sm:max-w-none sm:px-5">
                <p className="font-cinzel text-[10px] uppercase tracking-[0.22em] text-royalGold-300/80 sm:tracking-[0.26em]">
                  Wedding Celebrations
                </p>
                <p className="mt-1 font-cinzel text-sm font-semibold tracking-wider text-ivorySilk-50 sm:tracking-widest">
                  {COUPLE_INFO.weddingWeekDisplay}
                </p>
              </div>

              <div className="w-full max-w-[280px] rounded-2xl border border-royalGold-400/35 bg-[#051B16]/85 px-4 py-3 shadow-goldCard sm:w-auto sm:max-w-none sm:px-5">
                <p className="font-cinzel text-[10px] uppercase tracking-[0.22em] text-royalGold-300/80 sm:tracking-[0.26em]">
                  Royal Venue
                </p>
                <p className="mt-1 flex items-center justify-center gap-1.5 font-cinzel text-sm font-semibold tracking-wider text-ivorySilk-50 lg:justify-start">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-royalGold-300" />
                  <span>Udaipur, Rajasthan</span>
                </p>
              </div>
            </div>

            <OrnateDivider />

            <p className="mx-auto max-w-xl font-serifEditorial text-base leading-relaxed text-ivorySilk-200/85 sm:text-lg lg:mx-0">
              With the blessings of our elders, Smt. Meera &amp; Shri Rajesh Sharma together with
              Smt. Sunita &amp; Shri Vikram Verma joyfully invite your gracious presence as our
              families unite in sacred matrimony.
            </p>

            <div className="mt-7 flex flex-col items-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
              <motion.button
                type="button"
                onClick={() =>
                  document.getElementById('rsvp')?.scrollIntoView({ behavior: 'smooth' })
                }
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="sheen-sweep relative w-full max-w-xs overflow-hidden rounded-full bg-gradient-to-r from-[#B58B22] via-[#F5DF9A] to-[#D4AF37] px-7 py-3.5 font-cinzel text-xs font-bold uppercase tracking-[0.18em] text-[#191103] shadow-[0_12px_32px_rgba(212,175,55,0.38)] sm:w-auto sm:tracking-[0.22em]"
              >
                Confirm Your Presence
              </motion.button>

              <button
                type="button"
                onClick={scrollToNext}
                className="inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-full border border-royalGold-400/45 bg-[#0A2921]/70 px-6 py-3.5 font-cinzel text-xs font-semibold uppercase tracking-[0.16em] text-royalGold-200 transition hover:border-royalGold-300 hover:bg-[#103B30] sm:w-auto sm:tracking-[0.2em]"
              >
                <span>Begin Story</span>
                <ChevronDown className="h-4 w-4 animate-bounce" />
              </button>
            </div>
          </motion.div>

          {/* Couple portrait in a living Mughal arch */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 relative mx-auto w-full max-w-[280px] sm:max-w-sm lg:order-2 lg:col-span-5 lg:max-w-sm"
          >
            <div className="animate-mandala-slow pointer-events-none absolute -inset-4 rounded-full border border-dashed border-royalGold-400/25 sm:-inset-6" />

            <div className="animate-portrait-invite mughal-arch-clip relative overflow-hidden border-2 border-royalGold-400/60 bg-[#051B16] p-2 shadow-[0_25px_80px_rgba(0,0,0,0.75),0_0_55px_rgba(212,175,55,0.18)] sm:p-2.5">
              <div className="mughal-arch-clip relative aspect-[4/5] overflow-hidden border border-royalGold-400/40">
                <PhotoPortrait
                  src={COUPLE_INFO.photos.coupleArch}
                  alt="Ananya and Rohan beneath a carved palace archway"
                  eager
                  objectPosition="center 32%"
                  className="h-full w-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#03100D] via-[#03100D]/75 to-transparent px-4 pb-4 pt-12 text-center sm:px-5 sm:pb-5 sm:pt-14">
                  <p className="font-cinzel text-[10px] uppercase tracking-[0.22em] text-royalGold-300 sm:tracking-[0.28em]">
                    Chi. Sow. Ka. &amp; Chi.
                  </p>
                  <p className="mt-1 font-display text-lg font-bold tracking-wide text-ivorySilk-50">
                    Ananya &amp; Rohan
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between px-1 sm:px-6">
              <BrassDiya />
              <span className="font-cinzel text-[9px] uppercase tracking-[0.14em] text-royalGold-300/80 sm:text-[10px] sm:tracking-[0.28em]">
                ✦ Shubh Aarambh ✦
              </span>
              <BrassDiya />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
