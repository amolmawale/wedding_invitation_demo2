import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { COUPLE_INFO, STORY_MILESTONES } from '../data/weddingData';
import { PhotoPortrait } from './PhotoPortrait';
import { OrnateDivider } from './RoyalArtwork';

export function CoupleAndStory() {
  const [activeChapter, setActiveChapter] = useState(0);
  const chapter = STORY_MILESTONES[activeChapter];

  return (
    <section
      id="story"
      className="bg-jali-pattern relative overflow-hidden bg-gradient-to-b from-[#041410] via-[#071E19] to-[#041410] py-16 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.24em] text-royalGold-300 sm:tracking-[0.32em]">
            The Bride &amp; The Groom
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-wide text-gold-foil sm:text-5xl">
            Two Hearts, One Heritage
          </h2>
          <OrnateDivider />
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8 lg:mt-12 lg:gap-12">
          <motion.article
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-[28px] border border-royalGold-400/40 bg-gradient-to-b from-[#2A0810]/90 to-[#140307]/95 p-5 text-center shadow-goldCard sm:p-8"
          >
            <span className="inline-block rounded-full border border-rose-300/40 bg-rose-900/50 px-4 py-1 font-cinzel text-[10px] font-semibold uppercase tracking-[0.22em] text-rose-100 sm:tracking-[0.28em]">
              The Bride
            </span>

            <motion.div
              initial={{ clipPath: 'inset(18% 0% 0% 0% round 999px 999px 18px 18px)' }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 999px 999px 18px 18px)' }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="mughal-arch-clip mx-auto mt-6 aspect-[4/5] max-w-[240px] overflow-hidden border-2 border-royalGold-400/60 p-1.5 sm:max-w-[260px]"
            >
              <PhotoPortrait
                src={COUPLE_INFO.photos.bridePortrait}
                alt="Portrait of Ananya, the bride"
                objectPosition="center 16%"
                className="mughal-arch-clip h-full w-full"
                imgClassName="transition duration-700 group-hover:scale-105"
              />
            </motion.div>

            <h3 className="mt-6 font-display text-[22px] font-bold tracking-wide text-gold-foil sm:text-3xl">
              {COUPLE_INFO.brideFull}
            </h3>
            <p className="mt-2 font-serifEditorial text-base italic text-ivorySilk-100/90 sm:text-lg">
              {COUPLE_INFO.brideParents}
            </p>
            <p className="mt-1 font-cinzel text-[11px] uppercase tracking-[0.18em] text-royalGold-300/80 sm:tracking-[0.24em]">
              {COUPLE_INFO.brideFamily}
            </p>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-[28px] border border-royalGold-400/40 bg-gradient-to-b from-[#0A2D24]/90 to-[#041410]/95 p-5 text-center shadow-goldCard sm:p-8"
          >
            <span className="inline-block rounded-full border border-emerald-300/40 bg-emerald-900/50 px-4 py-1 font-cinzel text-[10px] font-semibold uppercase tracking-[0.22em] text-emerald-100 sm:tracking-[0.28em]">
              The Groom
            </span>

            <motion.div
              initial={{ clipPath: 'inset(18% 0% 0% 0% round 999px 999px 18px 18px)' }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 999px 999px 18px 18px)' }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="mughal-arch-clip mx-auto mt-6 aspect-[4/5] max-w-[240px] overflow-hidden border-2 border-royalGold-400/60 p-1.5 sm:max-w-[260px]"
            >
              <PhotoPortrait
                src={COUPLE_INFO.photos.groomPortrait}
                alt="Portrait of Rohan, the groom"
                objectPosition="center 16%"
                className="mughal-arch-clip h-full w-full"
                imgClassName="transition duration-700 group-hover:scale-105"
              />
            </motion.div>

            <h3 className="mt-6 font-display text-[22px] font-bold tracking-wide text-gold-foil sm:text-3xl">
              {COUPLE_INFO.groomFull}
            </h3>
            <p className="mt-2 font-serifEditorial text-base italic text-ivorySilk-100/90 sm:text-lg">
              {COUPLE_INFO.groomParents}
            </p>
            <p className="mt-1 font-cinzel text-[11px] uppercase tracking-[0.18em] text-royalGold-300/80 sm:tracking-[0.24em]">
              {COUPLE_INFO.groomFamily}
            </p>
          </motion.article>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mt-14 rounded-[28px] border border-royalGold-400/35 bg-[#061C17]/85 p-5 shadow-goldCard backdrop-blur-md sm:mt-20 sm:rounded-[32px] sm:p-10"
        >
          <div className="text-center">
            <div className="inline-flex items-center gap-2 font-cinzel text-[11px] font-semibold uppercase tracking-[0.22em] text-royalGold-300 sm:tracking-[0.28em]">
              <Heart className="h-3.5 w-3.5 text-rose-400" />
              <span>Our Journey</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-ivorySilk-50 sm:text-4xl">
              How Two Souls Met
            </h3>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-2 sm:mt-8 sm:gap-3">
            {STORY_MILESTONES.map((milestone, idx) => {
              const selected = activeChapter === idx;
              return (
                <button
                  key={milestone.id}
                  type="button"
                  onClick={() => setActiveChapter(idx)}
                  className={`min-h-10 rounded-full border px-3.5 py-2.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.12em] transition sm:px-5 sm:text-xs sm:tracking-[0.18em] ${
                    selected
                      ? 'border-royalGold-200 bg-gradient-to-r from-[#B58B22] via-[#F5DF9A] to-[#D4AF37] text-[#1A1204] shadow-goldGlow'
                      : 'border-royalGold-400/35 bg-[#092720] text-ivorySilk-200/80 hover:border-royalGold-300'
                  }`}
                >
                  {milestone.year} • {milestone.city}
                </button>
              );
            })}
          </div>

          <motion.div
            key={chapter.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mx-auto mt-7 grid max-w-4xl items-center gap-5 overflow-hidden rounded-2xl border border-royalGold-400/30 bg-[#041410]/80 p-4 text-center sm:mt-8 sm:grid-cols-5 sm:p-6 sm:text-left"
          >
            <div className="mughal-arch-clip mx-auto aspect-[4/5] w-full max-w-[180px] overflow-hidden border border-royalGold-400/45 sm:col-span-2 sm:max-w-none">
              <PhotoPortrait
                src={chapter.imageSrc}
                alt={chapter.imageAlt}
                className="h-full w-full"
                imgClassName="object-center"
              />
            </div>
            <div className="sm:col-span-3">
              <span className="inline-flex items-center gap-1.5 font-cinzel text-[10px] uppercase tracking-[0.18em] text-royalGold-300 sm:text-[11px] sm:tracking-[0.26em]">
                <Sparkles className="h-3.5 w-3.5" />
                {chapter.subtitle}
              </span>
              <h4 className="mt-2 font-display text-2xl font-bold text-gold-foil sm:text-3xl">
                {chapter.title}
              </h4>
              <p className="mt-3 font-serifEditorial text-base leading-relaxed text-ivorySilk-100/90 sm:mt-4 sm:text-xl">
                {chapter.description}
              </p>
              <p className="mt-3 font-script text-xl text-royalGold-200 sm:mt-4 sm:text-2xl">
                {chapter.quote}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
