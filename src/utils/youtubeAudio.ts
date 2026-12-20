import { royalAudio } from './sound';

export const YOUTUBE_TRACK = {
  videoId: 'tdGLInZJF9I',
  title: 'Mangal Rang — Ramayana',
  url: 'https://www.youtube.com/watch?v=tdGLInZJF9I',
};

export type MusicSourceState = 'youtube' | 'fallback' | 'off';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (vol: number) => void;
  unMute: () => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTGlobal {
  Player: new (
    elementId: string | HTMLElement,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  }
}

type Listener = (state: {
  playing: boolean;
  source: MusicSourceState;
  embedBlocked: boolean;
}) => void;

class YouTubeBackgroundAudio {
  private player: YTPlayerInstance | null = null;
  private ready = false;
  private initialized = false;
  private wantPlay = false;
  private embedBlocked = false;
  private playing = false;
  private listeners = new Set<Listener>();

  public subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    fn(this.getSnapshot());
    return () => {
      this.listeners.delete(fn);
    };
  }

  public getSnapshot() {
    const source: MusicSourceState = !this.playing
      ? 'off'
      : this.embedBlocked
        ? 'fallback'
        : 'youtube';
    return {
      playing: this.playing,
      source,
      embedBlocked: this.embedBlocked,
    };
  }

  private notify() {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  public init(hostElementId: string): void {
    if (this.initialized || typeof window === 'undefined') return;
    this.initialized = true;

    const createPlayer = () => {
      const host = document.getElementById(hostElementId);
      if (!host || !window.YT?.Player) return;

      this.player = new window.YT.Player(host, {
        height: '200',
        width: '200',
        videoId: YOUTUBE_TRACK.videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: YOUTUBE_TRACK.videoId,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            this.ready = true;
            event.target.setVolume(65);
            if (this.wantPlay && !this.embedBlocked) {
              event.target.unMute();
              event.target.playVideo();
            }
          },
          onStateChange: (event) => {
            // 0 = ENDED, 1 = PLAYING, 2 = PAUSED
            if (event.data === 0 && this.wantPlay && this.player) {
              this.player.playVideo();
            } else if (event.data === 1) {
              this.playing = true;
              this.notify();
            } else if (event.data === 2 && !this.wantPlay) {
              this.playing = false;
              this.notify();
            }
          },
          onError: () => {
            // YouTube embed disabled (101/150/153) or blocked — fall back smoothly
            this.embedBlocked = true;
            if (this.wantPlay) {
              royalAudio.startAmbient();
              this.playing = true;
            }
            this.notify();
          },
        },
      });
    };

    if (window.YT?.Player) {
      createPlayer();
      return;
    }

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      createPlayer();
    };

    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        this.embedBlocked = true;
        if (this.wantPlay) {
          royalAudio.startAmbient();
          this.playing = true;
        }
        this.notify();
      };
      document.head.appendChild(script);
    }
  }

  public play(): void {
    this.wantPlay = true;
    this.playing = true;

    if (this.embedBlocked) {
      royalAudio.startAmbient();
      this.notify();
      return;
    }

    if (this.ready && this.player) {
      try {
        this.player.unMute();
        this.player.setVolume(65);
        this.player.playVideo();
      } catch {
        this.embedBlocked = true;
        royalAudio.startAmbient();
      }
    }
    this.notify();
  }

  public pause(): void {
    this.wantPlay = false;
    this.playing = false;
    royalAudio.stopAmbient();
    if (this.ready && this.player && !this.embedBlocked) {
      try {
        this.player.pauseVideo();
      } catch {
        // ignore
      }
    }
    this.notify();
  }

  public toggle(): void {
    if (this.playing) {
      this.pause();
    } else {
      this.play();
    }
  }
}

export const youtubeAudio = new YouTubeBackgroundAudio();
