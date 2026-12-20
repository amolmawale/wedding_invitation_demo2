import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  CalendarPlus,
  Clock,
  ExternalLink,
  MapPin,
  Shirt,
  Sparkles,
} from 'lucide-react';
import {
  WEDDING_EVENTS,
  WeddingEvent,
  buildGoogleCalendarUrl,
  downloadIcsFile,
} from '../data/weddingData';
import { OrnateDivider } from './RoyalArtwork';

const THEME_STYLES: Record<
  WeddingEvent['theme'],
  {
    bg: string;
    badge: string;
    accentText: string;
    confetti: string[];
  }
> = {
  emerald: {
    bg: 'from-[#0D3B2E] via-[#08261D] to-[#041410] border-emerald-400/35',
    badge: 'bg-emerald-950/80 border-emerald-400/40 text-emerald-200',
    accentText: 'text-emerald-200',
    confetti: ['#34D399', '#D4AF37', '#F5DF9A', '#FAF3E3'],
  },
  sapphire: {
    bg: 'from-[#171E48] via-[#0E1330] to-[#07091B] border-indigo-400/35',
    badge: 'bg-indigo-950/80 border-indigo-400/40 text-indigo-200',
    accentText: 'text-indigo-200',
    confetti: ['#818CF8', '#F5DF9A', '#D4AF37', '#E0E7FF'],
  },
  turmeric: {
    bg: 'from-[#5C3406] via-[#3D2103] to-[#211101] border-amber-400/40',
    badge: 'bg-amber-950/80 border-amber-400/45 text-amber-200',
    accentText: 'text-amber-200',
    confetti: ['#FBBF24', '#F59E0B', '#FFF5D6', '#F97316'],
  },
  crimson: {
    bg: 'from-[#58111D] via-[#3A0912] to-[#200409] border-rose-400/40',
    badge: 'bg-rose-950/80 border-rose-400/45 text-rose-200',
    accentText: 'text-rose-200',
    confetti: ['#FB7185', '#D4AF37', '#F5DF9A', '#FFF5D6'],
  },
};

export function CelebrationsSection() {
  const [openCalendarId, setOpenCalendarId] = useState<string | null>(null);

  const fireCelebration = (ev: WeddingEvent, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    confetti({
      particleCount: 55,
      spread: 75,
      origin: { x, y },
      colors: THEME_STYLES[ev.theme].confetti,
    });
  };

  return (
    <section
      id="events"
      className="bg-jali-pattern relative overflow-hidden bg-gradient-to-b from-[#041410] via-[#061D17] to-[#041410] py-16 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.32em] text-royalGold-300">
            Royal Itinerary
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-wide text-gold-foil sm:text-5xl">
            Celebrations &amp; Sacred Rituals
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-serifEditorial text-lg italic text-ivorySilk-200/80">
            Four vibrant chapters of music, turmeric blessings, vows beside the lake, and
            imperial hospitality.
          </p>
          <OrnateDivider />
        </motion.div>

        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {WEDDING_EVENTS.map((ev, index) => {
            const style = THEME_STYLES[ev.theme];
            const isCalOpen = openCalendarId === ev.id;
            return (
              <motion.article
                key={ev.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className={`relative flex flex-col justify-between overflow-hidden rounded-[28px] border bg-gradient-to-br p-6 shadow-goldCard transition sm:p-8 ${style.bg}`}
              >
                {/* Decorative corner filigree */}
                <span className="pointer-events-none absolute right-4 top-4 h-7 w-7 border-r border-t border-royalGold-400/50" />
                <span className="pointer-events-none absolute bottom-4 left-4 h-7 w-7 border-b border-l border-royalGold-400/50" />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-3.5 py-1 font-cinzel text-[10px] font-semibold uppercase tracking-[0.24em] ${style.badge}`}
                    >
                      {ev.indexLabel}
                    </span>
                    <span className="font-devanagari text-sm text-royalGold-200/90">
                      {ev.sanskritTag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-wide text-gold-foil sm:text-3xl">
                    {ev.title}
                  </h3>

                  <p className="mt-2 font-cinzel text-xs font-semibold uppercase tracking-[0.22em] text-ivorySilk-100">
                    {ev.date} • {ev.day}
                  </p>

                  <div className="mt-5 space-y-2.5 border-y border-royalGold-400/20 py-4 text-sm text-ivorySilk-200/90">
                    <p className="flex items-start gap-2.5">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-royalGold-300" />
                      <span>{ev.time}</span>
                    </p>
                    <p className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royalGold-300" />
                      <span>
                        <strong className="font-semibold text-ivorySilk-50">{ev.venue}</strong> —{' '}
                        {ev.address}
                      </span>
                    </p>
                    <p className="flex items-start gap-2.5">
                      <Shirt className="mt-0.5 h-4 w-4 shrink-0 text-royalGold-300" />
                      <span>
                        <span className="text-royalGold-200/90">Dress Code:</span> {ev.dressCode}
                      </span>
                    </p>
                  </div>

                  <p className="mt-4 font-serifEditorial text-base italic leading-relaxed text-ivorySilk-200/85">
                    {ev.highlights}
                  </p>
                </div>

                {/* Action Controls */}
                <div className="mt-6 space-y-3">
                  <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
                    <a
                      href={ev.mapsQuery}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-royalGold-400/45 bg-black/25 px-3 py-2.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.16em] text-royalGold-200 transition hover:border-royalGold-300 hover:bg-black/45 sm:px-4 sm:tracking-[0.18em]"
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>Directions</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setOpenCalendarId(isCalOpen ? null : ev.id)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-royalGold-400/45 bg-black/25 px-3 py-2.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.16em] text-royalGold-200 transition hover:border-royalGold-300 hover:bg-black/45 sm:px-4 sm:tracking-[0.18em]"
                    >
                      <CalendarPlus className="h-3.5 w-3.5 shrink-0" />
                      <span>Calendar</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => fireCelebration(ev, e)}
                      className="sheen-sweep relative col-span-2 inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-r from-[#B58B22] via-[#F5DF9A] to-[#D4AF37] px-4 py-2.5 font-cinzel text-[10px] font-bold uppercase tracking-[0.18em] text-[#1A1204] shadow-md transition hover:scale-105 sm:col-span-1"
                    >
                      <Sparkles className="h-3.5 w-3.5 shrink-0" />
                      <span>Celebrate</span>
                    </button>
                  </div>

                  <AnimatePresence>
                    {isCalOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-wrap gap-2 rounded-2xl border border-royalGold-400/30 bg-black/35 p-3">
                          <a
                            href={buildGoogleCalendarUrl(ev)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-xs font-medium text-ivorySilk-50 transition hover:bg-white/20"
                          >
                            <ExternalLink className="h-3.5 w-3.5 text-royalGold-300" />
                            <span>Google Calendar</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => downloadIcsFile(ev)}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-xs font-medium text-ivorySilk-50 transition hover:bg-white/20"
                          >
                            <CalendarPlus className="h-3.5 w-3.5 text-royalGold-300" />
                            <span>Apple / Outlook (.ics)</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
