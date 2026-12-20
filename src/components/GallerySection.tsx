import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PIECES } from '../data/weddingData';
import { PhotoPortrait } from './PhotoPortrait';
import { OrnateDivider } from './RoyalArtwork';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PIECES.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PIECES.length) % GALLERY_PIECES.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [selectedIndex]);

  const selected = selectedIndex !== null ? GALLERY_PIECES[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-ivory-jali relative overflow-hidden border-y border-royalGold-400/40 py-16 text-[#2C1F0A] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.24em] text-[#8A6612] sm:tracking-[0.32em]">
            Palace Portraits
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-wide text-gold-foil-dark sm:text-5xl">
            Moments &amp; Palace Portraits
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-serifEditorial text-base italic text-[#5B4523] sm:text-lg">
            Tap any framed miniature to inspect the full royal gallery.
          </p>
          <OrnateDivider dark={false} />
        </motion.div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6 lg:grid-cols-4">
          {GALLERY_PIECES.map((piece, idx) => (
            <motion.button
              key={piece.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: Math.min(idx * 0.05, 0.3) }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[24px] border-2 border-[#B58B22]/45 bg-[#061C17] p-2 text-left shadow-[0_18px_45px_rgba(74,50,12,0.18)] sm:rounded-[26px] sm:p-2.5"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] border border-royalGold-400/35">
                <PhotoPortrait
                  src={piece.imageSrc}
                  alt={piece.imageAlt}
                  objectPosition={piece.objectPosition}
                  className="h-full w-full"
                  imgClassName="transition duration-700 group-hover:scale-105"
                  kenBurns={idx % 2 === 0}
                />

                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-royalGold-400/40 bg-black/45 text-royalGold-200 backdrop-blur-sm transition group-hover:bg-royalGold-400 group-hover:text-[#140E02]">
                  <Expand className="h-3.5 w-3.5" />
                </div>

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#03100D] via-[#03100D]/80 to-transparent p-4 pt-12 sm:p-5 sm:pt-14">
                  <p className="font-cinzel text-[9px] font-semibold uppercase tracking-[0.16em] text-royalGold-300 sm:text-[10px] sm:tracking-[0.22em]">
                    {piece.number} • {piece.location}
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-ivorySilk-50 sm:text-lg">
                    {piece.title}
                  </h3>
                  <p className="mt-0.5 hidden font-serifEditorial text-sm italic text-ivorySilk-200/80 sm:block">
                    {piece.subtitle}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[60] flex items-end justify-center bg-black/85 p-3 backdrop-blur-md sm:items-center sm:p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-[26px] border-2 border-royalGold-400/60 bg-[#051B16] p-2.5 shadow-2xl sm:rounded-[30px] sm:p-3"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close gallery"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-royalGold-400/50 bg-black/60 text-royalGold-200 transition hover:bg-royalGold-400 hover:text-[#140E02] sm:right-5 sm:top-5"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative mx-auto aspect-[4/5] max-h-[78dvh] w-full overflow-hidden rounded-[20px] border border-royalGold-400/35 sm:rounded-[22px]">
                <img
                  src={selected.imageSrc}
                  alt={selected.imageAlt}
                  className="h-full w-full object-cover"
                  style={{ objectPosition: selected.objectPosition ?? 'center' }}
                />

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + GALLERY_PIECES.length) %
                        GALLERY_PIECES.length
                    )
                  }
                  aria-label="Previous portrait"
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-royalGold-400/40 bg-black/55 p-2.5 text-royalGold-200 transition hover:bg-royalGold-400 hover:text-[#140E02] sm:left-3"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % GALLERY_PIECES.length)
                  }
                  aria-label="Next portrait"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-royalGold-400/40 bg-black/55 p-2.5 text-royalGold-200 transition hover:bg-royalGold-400 hover:text-[#140E02] sm:right-3"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#03100D] via-[#03100D]/85 to-transparent p-5 pt-14 text-center sm:p-6 sm:pt-16">
                  <p className="font-cinzel text-[10px] uppercase tracking-[0.18em] text-royalGold-300 sm:text-[11px] sm:tracking-[0.26em]">
                      {selected.number} / {String(GALLERY_PIECES.length).padStart(2, '0')} • {selected.location}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-gold-foil sm:text-2xl">
                    {selected.title}
                  </h3>
                  <p className="mt-1 font-serifEditorial text-sm italic text-ivorySilk-200 sm:text-base">
                    {selected.subtitle}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
