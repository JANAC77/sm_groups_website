import { useEffect, useRef } from 'react';
import '../pages/peacock.css';

export const REVEAL_AT = 6.0;
export const FAN_OPEN = 7.0;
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

    const thumbImgs = Array.from(hero.querySelectorAll('.thumb-img'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let revealed = false;
    let fanned = false;
    let bgSampled = false;
    let fallbackTimer = null;

    function sampleBackdrop() {
      if (bgSampled || video.readyState < 2 || !video.videoWidth || !video.videoHeight) return;
      try {
        const c = document.createElement('canvas');
        c.width = 1;
        c.height = 1;
        const ctx = c.getContext('2d');
        const sx = Math.floor(video.videoWidth * 0.94);
        const sy = Math.floor(video.videoHeight * 0.12);
        const sw = Math.max(1, Math.floor(video.videoWidth * 0.04));
        const sh = Math.max(1, Math.floor(video.videoHeight * 0.04));
        ctx.drawImage(video, sx, sy, sw, sh, 0, 0, 1, 1);
        const data = ctx.getImageData(0, 0, 1, 1).data;
        const r = data[0];
        const g = data[1];
        const b = data[2];
        if (r + g + b > 0 && rootRef.current) {
          rootRef.current.style.setProperty('--bg', `rgb(${r}, ${g}, ${b})`);
          rootRef.current.style.setProperty(
            '--ghost',
            `rgb(${Math.round(r * 0.8)}, ${Math.round(g * 0.8)}, ${Math.round(b * 0.8)})`
          );
          bgSampled = true;
        }
      } catch {
        // Cross-origin or file:// pixel readback blocked; fall back to CSS tokens.
      }
    }

    function showThumbnails() {
      thumbImgs.forEach((img) => img.classList.add('is-drawn'));
    }

    function hideThumbnails() {
      thumbImgs.forEach((img) => img.classList.remove('is-drawn'));
    }

    function revealHero() {
      if (!revealed) {
        revealed = true;
        hero.classList.add('is-revealed');
        if (fallbackTimer) {
          clearTimeout(fallbackTimer);
          fallbackTimer = null;
        }
      }
      showThumbnails();
    }

    function fanOpen() {
      if (!fanned) {
        fanned = true;
        hero.classList.add('is-fanned');
      }
    }

    function startPlayback() {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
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

    const onLoadedData = () => sampleBackdrop();
    const onPlaying = () => {
      if (playPill) playPill.classList.remove('is-visible');
      hero.classList.add('is-playing');
    };
    const onTimeUpdate = () => {
      if (video.currentTime >= REVEAL_AT) revealHero();
      if (video.currentTime >= FAN_OPEN) fanOpen();
    };
    const onEnded = () => {
      fanOpen();
      revealHero();
    };
    const onError = () => revealHero();

    fallbackTimer = setTimeout(revealHero, HARD_TIMEOUT_MS);

    video.addEventListener('loadeddata', onLoadedData);
    video.addEventListener('playing', onPlaying);
    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('ended', onEnded);
    video.addEventListener('error', onError);

    if (reducedMotion) {
      video.pause();
      hero.classList.add('is-playing');
      fanOpen();
      const seekToEnd = () => {
        if (Number.isFinite(video.duration) && video.duration > 0) {
          try {
            video.currentTime = Math.max(0, video.duration - 0.05);
          } catch {
            // Ignore seek errors before ready.
          }
        }
        sampleBackdrop();
        revealHero();
      };
      if (video.readyState >= 1) {
        seekToEnd();
      } else {
        video.addEventListener('loadedmetadata', seekToEnd, { once: true });
      }
    } else {
      if (video.readyState >= 2) {
        sampleBackdrop();
      }
      startPlayback();
    }

    const handlePlayClick = () => {
      if (playPill) playPill.classList.remove('is-visible');
      startPlayback();
    };

    const handleReplay = () => {
      revealed = false;
      fanned = false;
      hero.classList.remove('is-revealed', 'is-fanned', 'is-playing');
      hideThumbnails();
      if (fallbackTimer) clearTimeout(fallbackTimer);
      fallbackTimer = setTimeout(revealHero, HARD_TIMEOUT_MS);
      video.currentTime = 0;
      startPlayback();
    };

    const replayBtn = rootRef.current?.querySelector('#smHeroReplay');
    if (playPill) playPill.addEventListener('click', handlePlayClick);
    if (replayBtn) replayBtn.addEventListener('click', handleReplay);

    return () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
      video.removeEventListener('loadeddata', onLoadedData);
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('ended', onEnded);
      video.removeEventListener('error', onError);
      if (playPill) playPill.removeEventListener('click', handlePlayClick);
      if (replayBtn) replayBtn.removeEventListener('click', handleReplay);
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
    <section className="relative pt-16 md:pt-28 bg-white">
      <div className="peacock-root peacock-embedded" ref={rootRef}>
        <div className="hero" id="hero" ref={heroRef}>
          <video
            ref={videoRef}
            className="hero-video"
            src="https://thinkingods.com/demos/peacock-hero/hero.mp4"
            muted
            autoPlay
            playsInline
            preload="auto"
            crossOrigin="anonymous"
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
                <span>SM GROUP&apos;S · DESIGN · BUILD · EPC</span>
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

            <aside className="hero-cluster" aria-label="SM Group's core divisions">
              <div className="trust-row rv" style={{ '--d': 5 }}>
                <div className="avatars" aria-hidden="true">
                  <span className="avatar" />
                  <span className="avatar" />
                  <span className="avatar" />
                  <span className="avatar" />
                </div>
                <span className="mono trust-label">4 VERTICALS · 24+ SERVICES</span>
              </div>

              <div className="cards-pair">
                <article
                  className="feat-card rv cursor-pointer"
                  style={{ '--d': 6 }}
                  onClick={() => onNavigate?.('/construction')}
                >
                  <div className="feat-head mono">
                    <span>CONSTRUCTION</span>
                    <span>01</span>
                  </div>
                  <div className="thumb-wrap">
                    <img
                      className="thumb-img"
                      src="/images/hero-landmark.jpg"
                      alt="SM Construction turnkey residential and commercial landmark"
                      loading="eager"
                    />
                    <div className="thumb-caption">TURNKEY · PEB · VASTU</div>
                  </div>
                  <div className="feat-foot">
                    <span className="feat-stat">IS 456 RCC</span>
                    <span className="dots" aria-hidden="true">
                      <span /><span /><span />
                    </span>
                  </div>
                </article>

                <article
                  className="feat-card feat-card--offset rv cursor-pointer"
                  style={{ '--d': 7 }}
                  onClick={() => onNavigate?.('/interior')}
                >
                  <div className="feat-head mono">
                    <span>INTERIORS</span>
                    <span>02</span>
                  </div>
                  <div className="thumb-wrap">
                    <img
                      className="thumb-img"
                      src="/images/hero-interior.jpg"
                      alt="SM Interior luxury living room and modular craftsmanship"
                      loading="eager"
                    />
                    <div className="thumb-caption">MODULAR · CEILINGS</div>
                  </div>
                  <div className="feat-foot">
                    <span className="feat-stat">3D BIM</span>
                    <span className="dots" aria-hidden="true">
                      <span /><span /><span />
                    </span>
                  </div>
                </article>
              </div>
            </aside>
          </div>

          <div className="hero-strip rv" style={{ '--d': 8 }}>
            <div className="strip-species">
              <span className="mono">VERTICALS 04</span>
              <em>SM Group&apos;s</em>
            </div>

            <div className="mono strip-coords">TAMIL NADU · SOUTH INDIA</div>

            <button className="replay-pill" id="smHeroReplay" type="button">
              <span aria-hidden="true">↺</span>
              <span>Replay</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
