import { motion } from 'framer-motion';
import { GaneshaMandala, OrnateDivider } from './RoyalArtwork';

export function GaneshaBlessing() {
  return (
    <section
      id="blessing"
      className="bg-ivory-jali relative overflow-hidden border-y border-royalGold-400/40 py-16 text-[#2C1F0A] sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
        >
          <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.32em] text-[#8A6612]">
            Auspicious Invocation
          </p>
          <h2 className="mt-2 font-display text-[26px] font-bold tracking-wide text-gold-foil-dark sm:text-4xl">
            With The Blessings of Lord Ganesha
          </h2>
        </motion.div>

        <div className="my-6">
          <GaneshaMandala />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="mx-auto max-w-2xl"
        >
          <p className="font-devanagari text-xl leading-relaxed text-[#7B1E2A] sm:text-2xl">
            वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।
            <br />
            निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥
          </p>
          <p className="mt-3 font-serifEditorial text-lg italic text-[#5B4523]">
            “O Lord of wisdom and radiant grace, bless this sacred union with harmony,
            prosperity, and eternal joy.”
          </p>

          <OrnateDivider dark={false} />

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#B58B22]/35 bg-white/65 p-6 shadow-sm backdrop-blur-sm">
              <p className="font-cinzel text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8A6612]">
                Bride’s Family
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#143D32]">
                Sharma Family
              </h3>
              <p className="mt-1.5 font-serifEditorial text-base text-[#4A3A20]">
                Smt. Meera &amp; Shri Rajesh Sharma
              </p>
              <p className="text-xs tracking-wide text-[#735A34]">Jaipur, Rajasthan</p>
            </div>

            <div className="rounded-2xl border border-[#B58B22]/35 bg-white/65 p-6 shadow-sm backdrop-blur-sm">
              <p className="font-cinzel text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8A6612]">
                Groom’s Family
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#7B1E2A]">
                Verma Family
              </h3>
              <p className="mt-1.5 font-serifEditorial text-base text-[#4A3A20]">
                Smt. Sunita &amp; Shri Vikram Verma
              </p>
              <p className="text-xs tracking-wide text-[#735A34]">New Delhi</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
