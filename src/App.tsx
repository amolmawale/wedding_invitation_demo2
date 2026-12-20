import { useEffect, useRef, useState } from 'react';
import { CelebrationsSection } from './components/CelebrationsSection';
import { CinemaControls } from './components/CinemaControls';
import { CoupleAndStory } from './components/CoupleAndStory';
import { FloatingCanvas } from './components/FloatingCanvas';
import { GallerySection } from './components/GallerySection';
import { GaneshaBlessing } from './components/GaneshaBlessing';
import { HeroSection } from './components/HeroSection';
import { JharokhaGate } from './components/JharokhaGate';
import { RsvpAndBlessings } from './components/RsvpAndBlessings';
import { SaveTheDateCountdown } from './components/SaveTheDateCountdown';
import { VenueHashtagFooter } from './components/VenueHashtagFooter';
import {
  lockInvitationScroll,
  scrollInvitationToTop,
  unlockInvitationScroll,
} from './utils/scrollToTop';
import { MusicSourceState, youtubeAudio } from './utils/youtubeAudio';

const SECTION_IDS = [
  'hero',
  'blessing',
  'story',
  'countdown',
  'events',
  'gallery',
  'rsvp',
];

export function App() {
  const [entered, setEntered] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [musicSource, setMusicSource] = useState<MusicSourceState>('off');
  const [embedBlocked, setEmbedBlocked] = useState(false);
  const [autoScrolling, setAutoScrolling] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const enteredRef = useRef(false);
  enteredRef.current = entered;

  useEffect(() => {
    youtubeAudio.init('yt-bg-music-host');
    return youtubeAudio.subscribe((snap) => {
      setSoundOn(snap.playing);
      setMusicSource(snap.source);
      setEmbedBlocked(snap.embedBlocked);
    });
  }, []);

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    scrollInvitationToTop();

    const resetIfClosed = () => {
      if (!enteredRef.current) {
        scrollInvitationToTop();
      }
    };

    window.addEventListener('pageshow', resetIfClosed);
    window.addEventListener('scroll', resetIfClosed, { passive: true });
    return () => {
      window.removeEventListener('pageshow', resetIfClosed);
      window.removeEventListener('scroll', resetIfClosed);
    };
  }, []);

  useEffect(() => {
    if (!entered) {
      scrollInvitationToTop();
      lockInvitationScroll();
      return () => {
        unlockInvitationScroll();
      };
    }

    unlockInvitationScroll();
    scrollInvitationToTop();
    const frame = window.requestAnimationFrame(() => scrollInvitationToTop());
    const settle = window.setTimeout(() => scrollInvitationToTop(), 80);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(settle);
    };
  }, [entered]);

  const handleEnterGate = (withSound: boolean) => {
    scrollInvitationToTop();
    setEntered(true);
    if (withSound) {
      youtubeAudio.play();
    }
  };

  const handleToggleSound = () => {
    youtubeAudio.toggle();
  };

  // Track currently visible chapter for bottom navigation dock
  useEffect(() => {
    if (!entered) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [entered]);

  // Smooth Cinema Reel auto-scroll
  useEffect(() => {
    if (!autoScrolling) return;

    let animId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      window.scrollBy({ top: dt * 62, behavior: 'instant' as ScrollBehavior });

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setAutoScrolling(false);
        return;
      }
      animId = window.requestAnimationFrame(step);
    };

    const stopOnUserInput = () => setAutoScrolling(false);
    window.addEventListener('wheel', stopOnUserInput, { passive: true });
    window.addEventListener('touchstart', stopOnUserInput, { passive: true });

    animId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('wheel', stopOnUserInput);
      window.removeEventListener('touchstart', stopOnUserInput);
    };
  }, [autoScrolling]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#041410] text-ivorySilk-50">
      {/* Offscreen YouTube IFrame host for background song playback */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 right-0 -z-10 h-[200px] w-[200px] overflow-hidden opacity-[0.001]"
      >
        <div id="yt-bg-music-host" />
      </div>

      <FloatingCanvas />

      {!entered && <JharokhaGate onEnter={handleEnterGate} />}

      {entered && (
        <CinemaControls
          soundOn={soundOn}
          musicSource={musicSource}
          embedBlocked={embedBlocked}
          onToggleSound={handleToggleSound}
          autoScrolling={autoScrolling}
          onToggleAutoScroll={() => setAutoScrolling((prev) => !prev)}
          activeSection={activeSection}
        />
      )}

      <main className="relative z-10">
        <HeroSection />
        <GaneshaBlessing />
        <CoupleAndStory />
        <SaveTheDateCountdown />
        <CelebrationsSection />
        <GallerySection />
        <RsvpAndBlessings />
      </main>

      <VenueHashtagFooter />
    </div>
  );
}

export default App;
