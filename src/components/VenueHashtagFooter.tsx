import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Check, Copy, ExternalLink, MapPin, Share2, Sparkles } from 'lucide-react';
import { COUPLE_INFO } from '../data/weddingData';
import { BrassDiya, OrnateDivider } from './RoyalArtwork';

function StyledVenueQr() {
  // Deterministic decorative + scannable-style geometric matrix SVG
  const cells = [
    1, 1, 1, 0, 1, 0, 1, 1, 1,
    1, 0, 1, 1, 0, 1, 1, 0, 1,
    1, 1, 1, 0, 1, 0, 1, 1, 1,
    0, 1, 0, 1, 1, 1, 0, 1, 0,
    1, 0, 1, 1, 0, 1, 1, 0, 1,
    0, 1, 1, 0, 1, 0, 0, 1, 1,
    1, 1, 1, 0, 1, 1, 1, 0, 1,
    1, 0, 1, 1, 0, 0, 1, 1, 0,
    1, 1, 1, 0, 1, 1, 0, 1, 1,
  ];
  return (
    <div className="mx-auto inline-flex flex-col items-center rounded-2xl border-2 border-[#B58B22]/55 bg-[#FFFDF8] p-3.5 shadow-md">
      <svg viewBox="0 0 90 90" className="h-28 w-28">
        {cells.map((filled, idx) => {
          if (!filled) return null;
          const x = (idx % 9) * 10 + 1;
          const y = Math.floor(idx / 9) * 10 + 1;
          return (
            <rect
              key={idx}
              x={x}
              y={y}
              width="8"
              height="8"
              rx="1.6"
              fill="#07211B"
            />
          );
        })}
      </svg>
      <span className="mt-2 font-cinzel text-[9px] font-bold uppercase tracking-[0.22em] text-[#8A6612]">
        Udaipur Palace Pin
      </span>
    </div>
  );
}

export function VenueHashtagFooter() {
  const [copiedHashtag, setCopiedHashtag] = useState(false);
  const [copiedMaps, setCopiedMaps] = useState(false);

  const handleCopyHashtag = async () => {
    try {
      await navigator.clipboard.writeText(COUPLE_INFO.hashtag);
    } catch {
      // fallback ignored
    }
    setCopiedHashtag(true);
    confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.72 },
      colors: ['#D4AF37', '#F5DF9A', '#9E2A3B', '#FAF3E3'],
    });
    window.setTimeout(() => setCopiedHashtag(false), 2600);
  };

  const handleCopyMaps = async () => {
    try {
      await navigator.clipboard.writeText(COUPLE_INFO.mapsUrl);
    } catch {
      // fallback ignored
    }
    setCopiedMaps(true);
    window.setTimeout(() => setCopiedMaps(false), 2600);
  };

  const whatsappText = encodeURIComponent(
    `You are cordially invited to the Royal Wedding of ${COUPLE_INFO.brideFirst} & ${COUPLE_INFO.groomFirst} (${COUPLE_INFO.weddingWeekDisplay}) at ${COUPLE_INFO.venueName}, Udaipur! ${window.location.href}`
  );

  return (
    <footer className="bg-ivory-jali relative overflow-hidden border-t border-royalGold-400/40 pb-28 pt-20 text-[#2C1F0A]">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Venue & QR Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="rounded-[28px] border-2 border-[#B58B22]/40 bg-white/75 p-7 text-center shadow-lg backdrop-blur-sm"
          >
            <p className="font-cinzel text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8A6612]">
              Join Us At
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-[#0D352B]">
              {COUPLE_INFO.venueName}
            </h3>
            <p className="mt-1 font-serifEditorial text-base text-[#5B4523]">
              {COUPLE_INFO.venueCity}
            </p>

            <div className="my-5">
              <StyledVenueQr />
            </div>

            <div className="flex flex-wrap justify-center gap-2.5">
              <a
                href={COUPLE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#07211B] px-5 py-2.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.18em] text-royalGold-200 transition hover:bg-[#0D352B]"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Open Google Maps</span>
              </a>
              <button
                type="button"
                onClick={handleCopyMaps}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#8A6612]/50 bg-white px-4 py-2.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5B4523] transition hover:border-[#8A6612]"
              >
                {copiedMaps ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedMaps ? 'Link Copied' : 'Copy Link'}</span>
              </button>
            </div>
          </motion.div>

          {/* Non-wrapping Hashtag & WhatsApp Share Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="flex flex-col items-center justify-center rounded-[28px] border-2 border-[#B58B22]/40 bg-gradient-to-b from-[#07211B] to-[#041410] p-7 text-center text-ivorySilk-50 shadow-goldCard"
          >
            <p className="font-cinzel text-[10px] font-semibold uppercase tracking-[0.28em] text-royalGold-300">
              Share Your Memories
            </p>
            <p className="mt-3 break-words font-display text-xl font-bold tracking-wide text-gold-foil sm:text-3xl">
              {COUPLE_INFO.hashtag}
            </p>
            <p className="mt-2 max-w-xs font-serifEditorial text-base italic text-ivorySilk-200/80">
              Tag your portraits, dance clips, and lakeside moments with our official
              celebration hashtag.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleCopyHashtag}
                className="sheen-sweep relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#B58B22] via-[#F5DF9A] to-[#D4AF37] px-5 py-2.5 font-cinzel text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1204]"
              >
                {copiedHashtag ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedHashtag ? 'Hashtag Copied!' : 'Copy Hashtag'}</span>
              </button>

              <a
                href={`https://wa.me/?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-800/40 px-5 py-2.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-100 transition hover:bg-emerald-700/50"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Share on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Closing Royal Blessing Footer */}
        <div className="mt-16 text-center">
          <div className="flex items-center justify-center gap-3 sm:gap-6">
            <BrassDiya />
            <p className="font-devanagari text-lg text-[#7B1E2A] sm:text-2xl">
              ॥ शुभ विवाह ॥
            </p>
            <BrassDiya />
          </div>

          <OrnateDivider dark={false} />

          <p className="mx-auto max-w-xl font-serifEditorial text-xl italic text-[#4A3A20]">
            “Your presence and blessings are the greatest gift we could ever ask for as we
            step into forever.”
          </p>
          <p className="mt-4 font-display text-lg font-bold tracking-wider text-gold-foil-dark">
            With Love, {COUPLE_INFO.brideFirst} &amp; {COUPLE_INFO.groomFirst}
          </p>
          <p className="mt-1 font-cinzel text-[11px] uppercase tracking-[0.28em] text-[#8A6612]">
            Sharma Family &amp; Verma Family • Udaipur 2027
          </p>
        </div>

        {/* Code and Kala Agency Credit Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-14 max-w-2xl"
        >
          <div className="flex flex-col items-center justify-between gap-4 rounded-[26px] border border-[#E5CFA3]/80 bg-white/95 px-5 py-4 shadow-[0_14px_40px_rgba(74,50,12,0.09)] backdrop-blur-sm sm:flex-row sm:gap-6 sm:rounded-full sm:px-6 sm:py-3.5">
            <div className="flex items-center gap-3.5">
              {/* Code and Kala Official Logo Badge */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-purple-200/80 bg-[#F8F8F8] p-1 shadow-inner">
                <img
                  src="/images/code-and-kala-logo.jpg"
                  alt="Code & कला logo"
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </div>

              <div className="text-left">
                <p className="font-sansUi text-[9px] font-semibold uppercase tracking-[0.18em] text-[#7A869A]">
                  Designed &amp; Crafted By
                </p>
                <p className="font-sansUi text-lg font-extrabold leading-tight tracking-tight text-[#1E1B2E]">
                  Code &amp; <span className="font-devanagari">कला</span>
                </p>
                <p className="font-sansUi text-xs font-medium text-[#6D28D9]">
                  Digital Creative Agency
                </p>
              </div>
            </div>

            <a
              href="https://www.instagram.com/codeandkala?lqvp=MWtzOGd0ZG03ZG94MQ%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E9D5FF] bg-gradient-to-r from-[#FAF5FF] via-[#FDF2F8] to-[#FEFCE8] px-4 py-2.5 text-center font-sansUi text-[11px] font-semibold leading-snug text-[#7E22CE] shadow-sm transition hover:scale-[1.02] hover:border-[#D8B4FE] hover:shadow-md sm:w-auto sm:px-5 sm:text-xs"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#DB2777]" />
              <span>Want a custom digital invite like this? Get in touch!</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#7E22CE]" />
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
