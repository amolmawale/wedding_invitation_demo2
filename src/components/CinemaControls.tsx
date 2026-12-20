import { motion, useScroll, useSpring } from 'framer-motion';
import { ExternalLink, Film, Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { MusicSourceState, YOUTUBE_TRACK } from '../utils/youtubeAudio';

interface CinemaControlsProps {
  soundOn: boolean;
  musicSource: MusicSourceState;
  embedBlocked: boolean;
  onToggleSound: () => void;
  autoScrolling: boolean;
  onToggleAutoScroll: () => void;
  activeSection: string;
}

const CHAPTERS = [
  { id: 'hero', label: 'Home' },
  { id: 'blessing', label: 'Blessing' },
  { id: 'story', label: 'Story' },
  { id: 'countdown', label: 'Date' },
  { id: 'events', label: 'Events' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'rsvp', label: 'RSVP' },
];

export function CinemaControls({
  soundOn,
  musicSource,
  embedBlocked,
  onToggleSound,
  autoScrolling,
  onToggleAutoScroll,
  activeSection,
}: CinemaControlsProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Top golden scroll progress bar */}
      <motion.div
        className="fixed left-0 right-0 top-0 z-40 h-1 origin-left bg-gradient-to-r from-[#8A6612] via-[#F5DF9A] to-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.65)]"
        style={{ scaleX }}
      />

      {/* Top floating audio & cinema reel controls */}
      <div className="pointer-events-none fixed left-3 right-3 top-3 z-40 mx-auto flex max-w-6xl items-center justify-between sm:left-4 sm:right-4 sm:top-4">
        <div className="pointer-events-auto hidden items-center gap-2 rounded-full border border-royalGold-400/35 bg-[#041410]/80 px-4 py-1.5 backdrop-blur-md sm:flex">
          <span className="h-2 w-2 rounded-full bg-royalGold-400 animate-pulse" />
          <span className="font-cinzel text-[10px] font-semibold uppercase tracking-[0.26em] text-royalGold-200">
            Ananya &amp; Rohan • Udaipur 2027
          </span>
        </div>

        <div className="pointer-events-auto ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundOn ? 'Turn wedding music off' : 'Play wedding music'}
            title={
              soundOn
                ? musicSource === 'youtube'
                  ? `Playing: ${YOUTUBE_TRACK.title}`
                  : 'Playing Royal Ambient Chimes (YouTube embed restricted)'
                : `Play ${YOUTUBE_TRACK.title}`
            }
            className="inline-flex h-10 w-10 items-center justify-center gap-1.5 rounded-full border border-royalGold-400/40 bg-[#041410]/85 px-0 font-cinzel text-[10px] font-semibold uppercase tracking-[0.12em] text-royalGold-200 shadow-lg backdrop-blur-md transition hover:border-royalGold-300 hover:bg-[#0B2B24] sm:h-auto sm:w-auto sm:px-3.5 sm:py-2 sm:tracking-[0.16em]"
          >
            {soundOn ? (
              musicSource === 'youtube' ? (
                <Music2 className="h-3.5 w-3.5 animate-pulse text-royalGold-300" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-royalGold-300" />
              )
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-ivorySilk-300/70" />
            )}
            <span className="hidden sm:inline">
              {soundOn
                ? musicSource === 'youtube'
                  ? 'Mangal Rang'
                  : 'Ambient On'
                : 'Sound Off'}
            </span>
          </button>

          {embedBlocked && (
            <a
              href={YOUTUBE_TRACK.url}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Mangal Rang on YouTube"
              className="inline-flex items-center gap-1 rounded-full border border-royalGold-400/35 bg-[#041410]/85 px-2.5 py-2 font-cinzel text-[9px] font-semibold uppercase tracking-[0.12em] text-royalGold-200 shadow-lg backdrop-blur-md transition hover:border-royalGold-300"
            >
              <ExternalLink className="h-3 w-3" />
              <span className="hidden sm:inline">YT</span>
            </a>
          )}

          <button
            type="button"
            onClick={onToggleAutoScroll}
            aria-label={autoScrolling ? 'Pause cinema reel' : 'Play cinema reel'}
            className={`inline-flex h-10 w-10 items-center justify-center gap-1.5 rounded-full border px-0 font-cinzel text-[10px] font-semibold uppercase tracking-[0.12em] shadow-lg backdrop-blur-md transition sm:h-auto sm:w-auto sm:px-3.5 sm:py-2 sm:tracking-[0.18em] ${
              autoScrolling
                ? 'border-royalGold-300 bg-gradient-to-r from-[#B58B22] to-[#D4AF37] text-[#140E02]'
                : 'border-royalGold-400/40 bg-[#041410]/85 text-royalGold-200 hover:border-royalGold-300 hover:bg-[#0B2B24]'
            }`}
          >
            {autoScrolling ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Film className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">{autoScrolling ? 'Pause Reel' : 'Cinema Reel'}</span>
            {!autoScrolling && <Play className="hidden h-2.5 w-2.5 sm:inline" />}
          </button>
        </div>
      </div>

      {/* Bottom floating chapter dock */}
      <nav
        aria-label="Invitation Chapters"
        className="fixed bottom-[max(0.6rem,env(safe-area-inset-bottom))] left-1/2 z-40 w-[min(97vw,720px)] -translate-x-1/2 sm:bottom-4"
      >
        <div className="no-scrollbar flex items-center gap-0.5 overflow-x-auto rounded-full border border-royalGold-400/45 bg-[#051410]/[0.94] p-1 shadow-[0_14px_40px_rgba(0,0,0,0.72)] backdrop-blur-lg sm:gap-1 sm:p-1.5">
          {CHAPTERS.map((chapter) => {
            const active = activeSection === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => jumpTo(chapter.id)}
                className={`relative flex min-h-9 flex-1 items-center justify-center whitespace-nowrap rounded-full px-1.5 py-2 font-cinzel text-[8.5px] font-semibold uppercase tracking-[0.04em] transition sm:min-h-0 sm:flex-none sm:px-3 sm:py-1.5 sm:text-[10px] sm:tracking-[0.16em] ${
                  active ? 'text-[#181103]' : 'text-ivorySilk-100/90 hover:text-royalGold-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeChapterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#B58B22] via-[#F5DF9A] to-[#D4AF37]"
                  />
                )}
                <span className="relative z-10">{chapter.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
