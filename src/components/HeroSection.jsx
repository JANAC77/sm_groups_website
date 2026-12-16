import { useEffect, useRef } from 'react';
import '../pages/peacock.css';

export const REVEAL_AT = 2.2;
export const FAN_OPEN = 3.8;
const PLAYBACK_RATE = 0.65;
const HARD_TIMEOUT_MS = 12000;

export default function HeroSection({ onNavigate, onQuoteClick }) {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const playPillRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const video = videoRef.current;
    const playPill = playPillRef.current;
    if (!hero || !video) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let revealed = false;
    let fanned = false;
    let fallbackTimer = null;

    function revealHero() {
      if (!revealed) {
        revealed = true;
        hero.classList.add('is-revealed');
        if (fallbackTimer) {
          clearTimeout(fallbackTimer);
          fallbackTimer = null;
        }
      }
    }

    function fanOpen() {
      if (!fanned) {
        fanned = true;
        hero.classList.add('is-fanned');
      }
    }

    function startPlayback() {
      video.muted = true;
      video.defaultPlaybackRate = PLAYBACK_RATE;
      video.playbackRate = PLAYBACK_RATE;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            video.playbackRate = PLAYBACK_RATE;
            if (playPill) playPill.classList.remove('is-visible');
            hero.classList.add('is-playing');
          })
          .catch(() => {
            if (playPill) playPill.classList.add('is-visible');
          });
      } else {
        hero.classList.add('is-playing');
      }
    }

    const onLoadedData = () => {
      video.playbackRate = PLAYBACK_RATE;
    };
    const onPlaying = () => {
      video.playbackRate = PLAYBACK_RATE;
      if (playPill) playPill.classList.remove('is-visible');
      hero.classList.add('is-playing');
    };
    const onTimeUpdate = () => {
      if (video.currentTime >= REVEAL_AT) revealHero();
      if (video.currentTime >= FAN_OPEN) fanOpen();
    };
    const onError = () => revealHero();

    fallbackTimer = setTimeout(revealHero, HARD_TIMEOUT_MS);

    video.addEventListener('loadeddata', onLoadedData);
    video.addEventListener('playing', onPlaying);
    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('error', onError);

    if (reducedMotion) {
      video.pause();
      hero.classList.add('is-playing');
      fanOpen();
      revealHero();
    } else {
      startPlayback();
    }

    const handlePlayClick = () => {
      if (playPill) playPill.classList.remove('is-visible');
      startPlayback();
    };

    if (playPill) playPill.addEventListener('click', handlePlayClick);

    return () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
      video.removeEventListener('loadeddata', onLoadedData);
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('error', onError);
      if (playPill) playPill.removeEventListener('click', handlePlayClick);
    };
  }, []);

  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate?.('/construction');
    }
  };

  return (
    <section className="relative pt-16 md:pt-28 bg-[#060E21]">
      <div className="peacock-root peacock-embedded sm-hero-theme" ref={rootRef}>
        <div className="hero" id="hero" ref={heroRef}>
          <video
            ref={videoRef}
            className="hero-video"
            src="/videos/hero-sm.mp4"
            muted
            autoPlay
            loop
            playsInline
            preload="auto"
          />

          <h2 className="word" aria-hidden="true">SM GROUP&apos;S</h2>
          <div className="scrim" aria-hidden="true" />

          <button
            ref={playPillRef}
            className="play-pill"
            type="button"
            aria-label="Play intro video"
          >
            <span>▶</span>
            <span>Play intro</span>
          </button>

          <div className="hero-main">
            <div className="hero-copy">
              <div className="eyebrow mono rv" style={{ '--d': 1 }}>
                <span className="eyebrow-rule" aria-hidden="true" />
                <span>SM GROUP&apos;S · DESIGN · BUILD · INTERIORS</span>
              </div>

              <h1 className="hero-h1 rv" style={{ '--d': 2 }}>
                Engineering landmarks, crafting <em>luxury spaces</em>
              </h1>

              <p className="hero-lede rv" style={{ '--d': 3 }}>
                End-to-end Design-Build Construction, Luxury Interiors, SM Agro
                &amp; Fencing, and SM Shuttering &amp; Civil Machinery Rentals
                across Tamil Nadu &amp; South India.
              </p>

              <div className="hero-cta-row rv" style={{ '--d': 4 }}>
                <button
                  type="button"
                  onClick={() => onQuoteClick?.()}
                  className="btn-gold"
                >
                  <span>Request a Quote</span>
                  <span className="btn-gold-circle" aria-hidden="true">→</span>
                </button>
                <a
                  href="#projects"
                  onClick={scrollToProjects}
                  className="link-underlined"
                >
                  Explore Projects ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
