import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Flower2,
  HeartHandshake,
  Minus,
  Plus,
  Send,
  Sparkles,
  Ticket,
} from 'lucide-react';
import {
  BlessingNote,
  COUPLE_INFO,
  INITIAL_BLESSINGS,
  WEDDING_EVENTS,
} from '../data/weddingData';
import { OrnateDivider } from './RoyalArtwork';

interface RsvpSubmission {
  name: string;
  contact: string;
  attending: 'yes' | 'blessings';
  guests: number;
  events: string[];
  note: string;
  passCode: string;
}

const RSVP_STORAGE_KEY = 'ananya_rohan_rsvp_v1';
const BLESSINGS_STORAGE_KEY = 'ananya_rohan_blessings_v1';

export function RsvpAndBlessings() {
  const [savedRsvp, setSavedRsvp] = useState<RsvpSubmission | null>(() => {
    try {
      const raw = localStorage.getItem(RSVP_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as RsvpSubmission) : null;
    } catch {
      return null;
    }
  });

  const [name, setName] = useState(savedRsvp?.name ?? '');
  const [contact, setContact] = useState(savedRsvp?.contact ?? '');
  const [attending, setAttending] = useState<'yes' | 'blessings'>(
    savedRsvp?.attending ?? 'yes'
  );
  const [guests, setGuests] = useState(savedRsvp?.guests ?? 2);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(
    savedRsvp?.events ?? ['mehendi', 'sangeet', 'haldi', 'vivah']
  );
  const [note, setNote] = useState(savedRsvp?.note ?? '');
  const [error, setError] = useState('');

  const [blessings, setBlessings] = useState<BlessingNote[]>(() => {
    try {
      const raw = localStorage.getItem(BLESSINGS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as BlessingNote[]) : INITIAL_BLESSINGS;
    } catch {
      return INITIAL_BLESSINGS;
    }
  });
  const [blessingAuthor, setBlessingAuthor] = useState('');
  const [blessingRelation, setBlessingRelation] = useState('');
  const [blessingText, setBlessingText] = useState('');

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Kindly enter your full name for the royal guest list.');
      return;
    }
    if (attending === 'yes' && selectedEvents.length === 0) {
      setError('Please select at least one celebration you plan to attend.');
      return;
    }
    setError('');

    const submission: RsvpSubmission = {
      name: name.trim(),
      contact: contact.trim(),
      attending,
      guests: attending === 'yes' ? guests : 0,
      events: attending === 'yes' ? selectedEvents : [],
      note: note.trim(),
      passCode: `AR-${Math.floor(1000 + Math.random() * 9000)}`,
    };

    try {
      localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(submission));
    } catch {
      // ignore storage failure
    }
    setSavedRsvp(submission);
    confetti({
      particleCount: 90,
      spread: 95,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#F5DF9A', '#9E2A3B', '#185C47', '#FFF5D6'],
    });
  };

  const handleAddBlessing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blessingAuthor.trim() || !blessingText.trim()) return;

    const newNote: BlessingNote = {
      id: `b-${Date.now()}`,
      author: blessingAuthor.trim(),
      relation: blessingRelation.trim() || 'Dear Friend & Well-Wisher',
      message: blessingText.trim(),
      timestamp: 'Just now',
    };

    const next = [newNote, ...blessings];
    setBlessings(next);
    try {
      localStorage.setItem(BLESSINGS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage failure
    }
    setBlessingAuthor('');
    setBlessingRelation('');
    setBlessingText('');
    confetti({
      particleCount: 45,
      spread: 65,
      origin: { y: 0.7 },
      colors: ['#F59E0B', '#FBBF24', '#FB7185', '#F5DF9A'],
    });
  };

  const showerMarigolds = () => {
    confetti({
      particleCount: 80,
      spread: 110,
      origin: { y: 0.55 },
      colors: ['#F28C18', '#FFD24C', '#C94E0C', '#D4AF37', '#E11D48'],
    });
  };

  return (
    <section
      id="rsvp"
      className="bg-jali-pattern relative overflow-hidden bg-gradient-to-b from-[#041410] via-[#07211B] to-[#041410] pb-28 pt-16 sm:pb-32 sm:pt-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.32em] text-royalGold-300">
            Gracious Confirmation &amp; Wishes
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-wide text-gold-foil sm:text-5xl">
            RSVP &amp; Royal Blessings Wall
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-serifEditorial text-lg italic text-ivorySilk-200/80">
            Kindly confirm your attendance by 15 October 2027 so our hospitality team may
            curate your welcome in Udaipur.
          </p>
          <OrnateDivider />
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Interactive RSVP Card / E-Pass */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="rounded-[30px] border border-royalGold-400/45 bg-[#061C17]/90 p-6 shadow-goldCard backdrop-blur-md sm:p-8 lg:col-span-7"
          >
            {savedRsvp ? (
              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-royalGold-400/60 bg-royalGold-400/15 text-royalGold-300">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <p className="mt-4 font-cinzel text-[11px] font-semibold uppercase tracking-[0.28em] text-royalGold-300">
                  Royal E-Pass Confirmed
                </p>
                <h3 className="mt-1 font-display text-3xl font-bold text-gold-foil">
                  {savedRsvp.name}
                </h3>

                {/* Personalized Royal E-Pass */}
                <div className="relative mx-auto mt-6 max-w-md overflow-hidden rounded-3xl border-2 border-royalGold-400/60 bg-gradient-to-br from-[#0E392E] via-[#061C17] to-[#1D080D] p-6 text-left shadow-goldGlow">
                  <div className="flex items-center justify-between border-b border-royalGold-400/30 pb-3">
                    <span className="flex items-center gap-2 font-cinzel text-xs font-bold uppercase tracking-[0.2em] text-royalGold-200">
                      <Ticket className="h-4 w-4 text-royalGold-300" />
                      {COUPLE_INFO.brideFirst} &amp; {COUPLE_INFO.groomFirst}
                    </span>
                    <span className="rounded-full bg-royalGold-400/20 px-3 py-0.5 font-cinzel text-[10px] font-bold tracking-widest text-royalGold-200">
                      {savedRsvp.passCode}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 text-sm text-ivorySilk-100">
                    <p>
                      <span className="text-royalGold-300">Status:</span>{' '}
                      {savedRsvp.attending === 'yes'
                        ? `Joyfully Attending (${savedRsvp.guests} ${
                            savedRsvp.guests === 1 ? 'Guest' : 'Guests'
                          })`
                        : 'Sending Warm Blessings from Afar'}
                    </p>
                    {savedRsvp.events.length > 0 && (
                      <p>
                        <span className="text-royalGold-300">Celebrations:</span>{' '}
                        {savedRsvp.events
                          .map(
                            (id) =>
                              WEDDING_EVENTS.find((ev) => ev.id === id)?.title ?? id
                          )
                          .join(' • ')}
                      </p>
                    )}
                    {savedRsvp.note && (
                      <p className="italic text-ivorySilk-200/80">“{savedRsvp.note}”</p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSavedRsvp(null)}
                  className="mt-6 rounded-full border border-royalGold-400/45 px-5 py-2.5 font-cinzel text-[11px] font-semibold uppercase tracking-[0.2em] text-royalGold-200 transition hover:bg-royalGold-400/15"
                >
                  Update RSVP Details
                </button>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="space-y-5">
                <div className="flex items-center justify-between border-b border-royalGold-400/20 pb-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-gold-foil">
                      Reserve Your Seat
                    </h3>
                    <p className="mt-0.5 font-serifEditorial text-base italic text-ivorySilk-200/75">
                      Sharma &amp; Verma Royal Hospitality Desk
                    </p>
                  </div>
                  <Sparkles className="h-6 w-6 text-royalGold-300" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rsvp-guest-name"
                      className="mb-1.5 block font-cinzel text-[10px] font-semibold uppercase tracking-[0.2em] text-royalGold-200"
                    >
                      Guest / Family Name *
                    </label>
                    <input
                      id="rsvp-guest-name"
                      name="guestName"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Dr. Arjun & Priya Nair"
                      className="w-full rounded-xl border border-royalGold-400/35 bg-[#041410]/90 px-4 py-3 text-sm text-ivorySilk-50 placeholder:text-ivorySilk-300/35 focus:border-royalGold-300 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rsvp-contact"
                      className="mb-1.5 block font-cinzel text-[10px] font-semibold uppercase tracking-[0.2em] text-royalGold-200"
                    >
                      Phone or Email
                    </label>
                    <input
                      id="rsvp-contact"
                      name="contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-royalGold-400/35 bg-[#041410]/90 px-4 py-3 text-sm text-ivorySilk-50 placeholder:text-ivorySilk-300/35 focus:border-royalGold-300 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Attendance Toggle */}
                <div>
                  <label className="mb-2 block font-cinzel text-[10px] font-semibold uppercase tracking-[0.2em] text-royalGold-200">
                    Will You Grace Us With Your Presence?
                  </label>
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => setAttending('yes')}
                      className={`rounded-xl border px-2.5 py-3 font-cinzel text-[10px] font-semibold uppercase tracking-[0.1em] transition sm:px-4 sm:text-xs sm:tracking-[0.14em] ${
                        attending === 'yes'
                          ? 'border-royalGold-200 bg-gradient-to-r from-[#B58B22] to-[#D4AF37] text-[#1A1204]'
                          : 'border-royalGold-400/30 bg-[#041410]/70 text-ivorySilk-200/80'
                      }`}
                    >
                      Joyfully Accepts
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttending('blessings')}
                      className={`rounded-xl border px-2.5 py-3 font-cinzel text-[10px] font-semibold uppercase tracking-[0.1em] transition sm:px-4 sm:text-xs sm:tracking-[0.14em] ${
                        attending === 'blessings'
                          ? 'border-royalGold-200 bg-gradient-to-r from-[#B58B22] to-[#D4AF37] text-[#1A1204]'
                          : 'border-royalGold-400/30 bg-[#041410]/70 text-ivorySilk-200/80'
                      }`}
                    >
                      Blessing From Afar
                    </button>
                  </div>
                </div>

                {attending === 'yes' && (
                  <>
                    {/* Guest Count Stepper */}
                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-royalGold-400/25 bg-[#041410]/70 px-4 py-3">
                      <span className="font-cinzel text-[11px] font-semibold uppercase tracking-[0.18em] text-royalGold-200">
                        Number of Guests
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.max(1, g - 1))}
                          aria-label="Decrease guest count"
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-royalGold-400/40 text-royalGold-200 transition hover:bg-royalGold-400/20"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center font-display text-lg font-bold text-ivorySilk-50">
                          {guests}
                        </span>
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.min(8, g + 1))}
                          aria-label="Increase guest count"
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-royalGold-400/40 text-royalGold-200 transition hover:bg-royalGold-400/20"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Multi-select Events */}
                    <div>
                      <label className="mb-2 block font-cinzel text-[10px] font-semibold uppercase tracking-[0.2em] text-royalGold-200">
                        Celebrations Attending
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {WEDDING_EVENTS.map((ev) => {
                          const active = selectedEvents.includes(ev.id);
                          return (
                            <button
                              key={ev.id}
                              type="button"
                              onClick={() => toggleEvent(ev.id)}
                              className={`min-h-10 rounded-full border px-3.5 py-2.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.14em] transition ${
                                active
                                  ? 'border-royalGold-300 bg-royalGold-400/25 text-royalGold-100'
                                  : 'border-royalGold-400/25 bg-[#041410]/60 text-ivorySilk-300/65'
                              }`}
                            >
                              {active ? '✓ ' : ''}
                              {ev.title}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label
                    htmlFor="rsvp-note"
                    className="mb-1.5 block font-cinzel text-[10px] font-semibold uppercase tracking-[0.2em] text-royalGold-200"
                  >
                    Dietary Preferences or Sangeet Song Request
                  </label>
                  <textarea
                    id="rsvp-note"
                    name="rsvpNote"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Jain / pure vegetarian meal request, arrival flight, or favorite dance track..."
                    className="w-full rounded-xl border border-royalGold-400/35 bg-[#041410]/90 px-4 py-2.5 text-sm text-ivorySilk-50 placeholder:text-ivorySilk-300/35 focus:border-royalGold-300 focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-rose-300">{error}</p>
                )}

                <button
                  type="submit"
                  className="sheen-sweep relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#B58B22] via-[#F5DF9A] to-[#D4AF37] px-6 py-3.5 font-cinzel text-xs font-bold uppercase tracking-[0.22em] text-[#191103] shadow-[0_10px_28px_rgba(212,175,55,0.35)] transition hover:scale-[1.01]"
                >
                  <Send className="h-4 w-4" />
                  <span>Confirm Royal RSVP</span>
                </button>
              </form>
            )}
          </motion.div>

          {/* Right: Live Blessings & Wishes Wall */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between rounded-[30px] border border-royalGold-400/45 bg-[#061C17]/90 p-6 shadow-goldCard backdrop-blur-md sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 font-display text-xl font-bold text-gold-foil sm:text-2xl">
                  <HeartHandshake className="h-5 w-5 shrink-0 text-royalGold-300" />
                  <span>Blessings Wall</span>
                </h3>
                <button
                  type="button"
                  onClick={showerMarigolds}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-500/15 px-3.5 py-2 font-cinzel text-[9px] font-semibold uppercase tracking-[0.14em] text-amber-200 transition hover:bg-amber-500/25"
                >
                  <Flower2 className="h-3.5 w-3.5 shrink-0" />
                  <span>Shower Flowers</span>
                </button>
              </div>

              <form onSubmit={handleAddBlessing} className="mt-4 space-y-2.5">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <input
                    id="blessing-author"
                    name="blessingAuthor"
                    aria-label="Your Name"
                    type="text"
                    value={blessingAuthor}
                    onChange={(e) => setBlessingAuthor(e.target.value)}
                    placeholder="Your Name"
                    className="min-w-0 rounded-xl border border-royalGold-400/30 bg-[#041410]/90 px-3 py-2.5 text-xs text-ivorySilk-50 placeholder:text-ivorySilk-300/35 focus:border-royalGold-300 focus:outline-none"
                  />
                  <input
                    id="blessing-relation"
                    name="blessingRelation"
                    aria-label="Relation or City"
                    type="text"
                    value={blessingRelation}
                    onChange={(e) => setBlessingRelation(e.target.value)}
                    placeholder="Relation / City"
                    className="min-w-0 rounded-xl border border-royalGold-400/30 bg-[#041410]/90 px-3 py-2.5 text-xs text-ivorySilk-50 placeholder:text-ivorySilk-300/35 focus:border-royalGold-300 focus:outline-none"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    id="blessing-message"
                    name="blessingMessage"
                    aria-label="Blessing message for Ananya and Rohan"
                    type="text"
                    value={blessingText}
                    onChange={(e) => setBlessingText(e.target.value)}
                    placeholder="Write a warm blessing for Ananya & Rohan..."
                    className="min-w-0 flex-1 rounded-xl border border-royalGold-400/30 bg-[#041410]/90 px-3 py-2.5 text-xs text-ivorySilk-50 placeholder:text-ivorySilk-300/35 focus:border-royalGold-300 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="min-h-11 shrink-0 rounded-xl border border-royalGold-300/50 bg-royalGold-400/20 px-4 py-2.5 font-cinzel text-[10px] font-bold uppercase tracking-wider text-royalGold-100 transition hover:bg-royalGold-400 hover:text-[#140E02]"
                  >
                    Post
                  </button>
                </div>
              </form>

              {/* Scrollable Wishes Feed */}
              <div className="mt-5 max-h-[340px] space-y-3 overflow-y-auto pr-1">
                {blessings.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-royalGold-400/25 bg-[#041410]/80 p-4"
                  >
                    <p className="font-serifEditorial text-base italic leading-relaxed text-ivorySilk-100">
                      “{item.message}”
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[11px]">
                      <span className="font-cinzel font-semibold text-royalGold-300">
                        — {item.author}
                      </span>
                      <span className="text-ivorySilk-300/60">
                        {item.relation} • {item.timestamp}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
