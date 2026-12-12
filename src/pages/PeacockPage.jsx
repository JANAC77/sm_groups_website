import { useEffect, useRef } from 'react';
import './peacock.css';

export const REVEAL_AT = 6.0;
export const FAN_OPEN = 7.0;
const HARD_TIMEOUT_MS = 12000;

export default function PeacockPage() {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const playPillRef = useRef(null);
  const canvasOneRef = useRef(null);
  const canvasTwoRef = useRef(null);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'PEACOCK — Cinematic Prompt Library';

    const hero = heroRef.current;
    const video = videoRef.current;
    const playPill = playPillRef.current;
    const canvases = [canvasOneRef.current, canvasTwoRef.current].filter(Boolean);
    if (!hero || !video) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let revealed = false;
    let fanned = false;
    let thumbsDrawn = false;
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

    function drawThumbnails(force = false) {
      if ((thumbsDrawn && !force) || video.readyState < 2 || !video.videoWidth || !video.videoHeight) return;
      const vw = video.videoWidth;
      const vh = video.videoHeight;

      canvases.forEach((canvas) => {
        const spec = (canvas.dataset.crop || '0.4,0.3,0.2').split(',').map(Number);
        const [fx, fy, fsize] = spec;
        const size = Math.max(1, Math.min(vw, vh) * fsize);
        const sx = Math.max(0, Math.min(vw - size, vw * fx - size / 2));
        const sy = Math.max(0, Math.min(vh - size, vh * fy - size / 2));

        try {
          const ctx = canvas.getContext('2d');
          ctx.drawImage(video, sx, sy, size, size, 0, 0, canvas.width, canvas.height);
          canvas.classList.add('is-drawn');
        } catch {
          // Keep gradient placeholder if drawing fails.
        }
      });

      thumbsDrawn = true;
    }

    function clearThumbnails() {
      thumbsDrawn = false;
      canvases.forEach((canvas) => canvas.classList.remove('is-drawn'));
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
      drawThumbnails(false);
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
      drawThumbnails(true);
    };
    const onError = () => revealHero();
    const onSeeked = () => drawThumbnails(true);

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
      video.addEventListener('seeked', onSeeked, { once: true });
    } else {
      if (video.readyState >= 2) {
        sampleBackdrop();
      }
      startPlayback();
    }

    const srItems = rootRef.current ? Array.from(rootRef.current.querySelectorAll('.sr')) : [];
    let io = null;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      srItems.forEach((el) => el.classList.add('is-in'));
    } else {
      io = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.18 }
      );
      srItems.forEach((el) => io.observe(el));
    }

    const handlePlayClick = () => {
      if (playPill) playPill.classList.remove('is-visible');
      startPlayback();
    };

    const handleReplay = () => {
      revealed = false;
      fanned = false;
      hero.classList.remove('is-revealed', 'is-fanned', 'is-playing');
      clearThumbnails();
      if (fallbackTimer) clearTimeout(fallbackTimer);
      fallbackTimer = setTimeout(revealHero, HARD_TIMEOUT_MS);
      video.currentTime = 0;
      startPlayback();
    };

    const replayBtn = rootRef.current?.querySelector('#peacockReplay');
    if (playPill) playPill.addEventListener('click', handlePlayClick);
    if (replayBtn) replayBtn.addEventListener('click', handleReplay);

    return () => {
      document.title = prevTitle;
      if (fallbackTimer) clearTimeout(fallbackTimer);
      video.removeEventListener('loadeddata', onLoadedData);
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('ended', onEnded);
      video.removeEventListener('error', onError);
      video.removeEventListener('seeked', onSeeked);
      if (playPill) playPill.removeEventListener('click', handlePlayClick);
      if (replayBtn) replayBtn.removeEventListener('click', handleReplay);
      if (io) io.disconnect();
    };
  }, []);

  return (
    <div className="peacock-root" ref={rootRef}>
      <header className="hero" id="hero" ref={heroRef}>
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

        <h2 className="word" aria-hidden="true">PEACOCK</h2>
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

        <nav className="nav rv" style={{ '--d': 0 }} aria-label="Primary">
          <a href="#hero" className="brand">
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
              <line x1="13" y1="24" x2="13" y2="17" stroke="#10201F" strokeWidth="1.5" strokeLinecap="round" />
              <ellipse cx="13" cy="11" rx="8.5" ry="9.5" stroke="#B8862A" strokeWidth="1.5" />
              <ellipse cx="13" cy="11.5" rx="5.5" ry="6.2" fill="#0E7A5F" fillOpacity="0.22" stroke="#0E7A5F" strokeWidth="1.4" />
              <ellipse cx="13" cy="12" rx="2.7" ry="3.2" fill="#1F55A8" />
            </svg>
            <span className="brand-name">PEACOCK</span>
          </a>

          <div className="nav-links mono">
            <a href="#why">LIBRARY</a>
            <a href="#why">TEMPLATES</a>
            <a href="#why">PROMPTS</a>
            <a href="#access">PRICING</a>
          </div>

          <div className="nav-actions">
            <a href="#access" className="mono nav-signin">SIGN IN</a>
            <a href="#access" className="pill-dark">GET ACCESS</a>
          </div>
        </nav>

        <div className="hero-main">
          <div className="hero-copy">
            <div className="eyebrow mono rv" style={{ '--d': 1 }}>
              <span className="eyebrow-rule" aria-hidden="true" />
              <span>CINEMATIC PROMPT LIBRARY</span>
            </div>

            <h1 className="hero-h1 rv" style={{ '--d': 2 }}>
              Websites that open in <em>full colour</em>
            </h1>

            <p className="hero-lede rv" style={{ '--d': 3 }}>
              Production-grade hero choreography, blend-mode typography, and
              scroll-paced field notes—packaged as copy-ready prompts for teams
              who ship.
            </p>

            <div className="hero-cta-row rv" style={{ '--d': 4 }}>
              <a href="#access" className="btn-gold">
                <span>Get the library</span>
                <span className="btn-gold-circle" aria-hidden="true">→</span>
              </a>
              <a href="#why" className="link-underlined">Watch a build ↗</a>
            </div>
          </div>

          <aside className="hero-cluster" aria-label="Library highlights">
            <div className="trust-row rv" style={{ '--d': 5 }}>
              <div className="avatars" aria-hidden="true">
                <span className="avatar" />
                <span className="avatar" />
                <span className="avatar" />
                <span className="avatar" />
              </div>
              <span className="mono trust-label">BUILT FOR CREATORS WHO SHIP</span>
            </div>

            <div className="cards-pair">
              <article className="feat-card rv" style={{ '--d': 6 }}>
                <div className="feat-head mono">
                  <span>PROMPTS</span>
                  <span>01</span>
                </div>
                <div className="thumb-wrap">
                  <canvas
                    ref={canvasOneRef}
                    className="thumb-canvas"
                    width={480}
                    height={480}
                    data-crop="0.50,0.42,0.18"
                    aria-label="Cropped frame of the peacock's crest and head"
                  />
                  <div className="thumb-caption">CREST &amp; TYPE</div>
                </div>
                <div className="feat-foot">
                  <span className="feat-stat">Copy · Paste</span>
                  <span className="dots" aria-hidden="true">
                    <span /><span /><span />
                  </span>
                </div>
              </article>

              <article className="feat-card feat-card--offset rv" style={{ '--d': 7 }}>
                <div className="feat-head mono">
                  <span>MOTION</span>
                  <span>02</span>
                </div>
                <div className="thumb-wrap">
                  <canvas
                    ref={canvasTwoRef}
                    className="thumb-canvas"
                    width={480}
                    height={480}
                    data-crop="0.36,0.30,0.22"
                    aria-label="Cropped frame of the peacock's eye-spot feathers"
                  />
                  <div className="thumb-caption">TRAIN FLARE</div>
                </div>
                <div className="feat-foot">
                  <span className="feat-stat">60fps</span>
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
            <span className="mono">SPECIES 03</span>
            <em>Pavo cristatus</em>
          </div>

          <div className="mono strip-coords">DELHI NCR · 28.61° N</div>

          <button className="replay-pill" id="peacockReplay" type="button">
            <span aria-hidden="true">↺</span>
            <span>Replay</span>
          </button>
        </div>
      </header>

      <main>
        <section className="why-section" id="why" aria-labelledby="why-heading">
          <div className="why-inner">
            <header className="why-header sr" style={{ '--sd': 0 }}>
              <div>
                <span className="mono kicker"><span className="kicker-num">02</span> FIELD NOTES — WHY A PEACOCK</span>
                <h2 className="why-h2" id="why-heading">It lands, it settles, then opens in full colour.</h2>
              </div>
              <p className="why-intro">
                A peacock doesn&apos;t show everything at once. It lands, settles on the
                branch, and only then opens the whole display in one decisive move—which
                is how every template in the library is built.
              </p>
            </header>

            <div className="bento">
              <article className="note note--dark sr" style={{ '--sd': 1 }}>
                <div>
                  <span className="mono note-kicker">NOTE 01 · ANATOMY</span>
                  <h3 className="note-title">The tail isn&apos;t actually the tail</h3>
                  <p className="note-body">
                    The train is elongated upper-tail coverts—over a hundred
                    iridescent plumes. The real tail sits underneath and props the
                    entire fan upright.
                  </p>
                </div>

                <div className="fan-stage">
                  <div className="mono fan-labels">
                    <span>REST</span>
                    <span>DISPLAY</span>
                  </div>
                  <svg className="fan-svg" viewBox="0 0 280 155" fill="none" aria-hidden="true">
                    <line x1="20" y1="142" x2="260" y2="142" stroke="rgba(243,240,231,0.16)" strokeWidth="1" />
                    <path className="fan-ray" style={{ '--i': 0 }} d="M140 142 L34 108" stroke="rgba(184,134,42,0.55)" strokeWidth="1.2" />
                    <path className="fan-ray" style={{ '--i': 1 }} d="M140 142 L50 74" stroke="rgba(14,122,95,0.65)" strokeWidth="1.2" />
                    <path className="fan-ray" style={{ '--i': 2 }} d="M140 142 L78 46" stroke="rgba(31,85,168,0.75)" strokeWidth="1.2" />
                    <path className="fan-ray" style={{ '--i': 3 }} d="M140 142 L112 28" stroke="rgba(226,184,90,0.75)" strokeWidth="1.2" />
                    <path className="fan-ray" style={{ '--i': 4 }} d="M140 142 L140 22" stroke="rgba(14,122,95,0.8)" strokeWidth="1.2" />
                    <path className="fan-ray" style={{ '--i': 5 }} d="M140 142 L168 28" stroke="rgba(226,184,90,0.75)" strokeWidth="1.2" />
                    <path className="fan-ray" style={{ '--i': 6 }} d="M140 142 L202 46" stroke="rgba(31,85,168,0.75)" strokeWidth="1.2" />
                    <path className="fan-ray" style={{ '--i': 7 }} d="M140 142 L230 74" stroke="rgba(14,122,95,0.65)" strokeWidth="1.2" />
                    <path className="fan-ray" style={{ '--i': 8 }} d="M140 142 L246 108" stroke="rgba(184,134,42,0.55)" strokeWidth="1.2" />
                    <g className="fan-eye" style={{ '--i': 0 }}>
                      <circle cx="34" cy="108" r="7" fill="#0E7A5F" stroke="#E2B85A" strokeWidth="1.2" />
                      <circle cx="34" cy="108" r="3" fill="#1F55A8" />
                    </g>
                    <g className="fan-eye" style={{ '--i': 1 }}>
                      <circle cx="50" cy="74" r="7" fill="#0E7A5F" stroke="#E2B85A" strokeWidth="1.2" />
                      <circle cx="50" cy="74" r="3" fill="#1F55A8" />
                    </g>
                    <g className="fan-eye" style={{ '--i': 2 }}>
                      <circle cx="78" cy="46" r="7" fill="#0E7A5F" stroke="#E2B85A" strokeWidth="1.2" />
                      <circle cx="78" cy="46" r="3" fill="#1F55A8" />
                    </g>
                    <g className="fan-eye" style={{ '--i': 3 }}>
                      <circle cx="112" cy="28" r="7" fill="#0E7A5F" stroke="#E2B85A" strokeWidth="1.2" />
                      <circle cx="112" cy="28" r="3" fill="#1F55A8" />
                    </g>
                    <g className="fan-eye" style={{ '--i': 4 }}>
                      <circle cx="140" cy="22" r="8" fill="#0E7A5F" stroke="#E2B85A" strokeWidth="1.3" />
                      <circle cx="140" cy="22" r="3.4" fill="#1F55A8" />
                    </g>
                    <g className="fan-eye" style={{ '--i': 5 }}>
                      <circle cx="168" cy="28" r="7" fill="#0E7A5F" stroke="#E2B85A" strokeWidth="1.2" />
                      <circle cx="168" cy="28" r="3" fill="#1F55A8" />
                    </g>
                    <g className="fan-eye" style={{ '--i': 6 }}>
                      <circle cx="202" cy="46" r="7" fill="#0E7A5F" stroke="#E2B85A" strokeWidth="1.2" />
                      <circle cx="202" cy="46" r="3" fill="#1F55A8" />
                    </g>
                    <g className="fan-eye" style={{ '--i': 7 }}>
                      <circle cx="230" cy="74" r="7" fill="#0E7A5F" stroke="#E2B85A" strokeWidth="1.2" />
                      <circle cx="230" cy="74" r="3" fill="#1F55A8" />
                    </g>
                    <g className="fan-eye" style={{ '--i': 8 }}>
                      <circle cx="246" cy="108" r="7" fill="#0E7A5F" stroke="#E2B85A" strokeWidth="1.2" />
                      <circle cx="246" cy="108" r="3" fill="#1F55A8" />
                    </g>
                    <circle cx="140" cy="142" r="4" fill="#E2B85A" />
                  </svg>
                </div>
              </article>

              <article className="note note--light sr" style={{ '--sd': 2 }}>
                <div>
                  <span className="mono note-kicker">NOTE 02 · COLOUR</span>
                  <h3 className="note-title">That blue isn&apos;t pigment</h3>
                  <p className="note-body">
                    Microscopic photonic crystals in the feather barbules bend light
                    into structural colour—shifting with every angle of the viewer.
                  </p>
                </div>

                <div className="swatches">
                  <span className="swatch">
                    <span className="swatch-dot" style={{ background: 'var(--cobalt)' }} />
                    <span>Cobalt</span>
                  </span>
                  <span className="swatch">
                    <span className="swatch-dot" style={{ background: 'var(--emerald)' }} />
                    <span>Emerald</span>
                  </span>
                  <span className="swatch">
                    <span className="swatch-dot" style={{ background: 'var(--gold)' }} />
                    <span>Bronze</span>
                  </span>
                </div>
              </article>

              <article className="note note--light sr" style={{ '--sd': 3 }}>
                <div>
                  <span className="mono note-kicker">NOTE 03 · RENEWAL</span>
                  <h3 className="note-title">A new train every year</h3>
                  <p className="note-body">
                    After the breeding season he sheds the entire train and regrows
                    a fresh one—lighter to carry, sharper on return.
                  </p>
                </div>

                <div className="mono lesson-line">→ REFRESH THE SHOW, KEEP THE BIRD</div>
              </article>

              <article className="note note--light note--wide sr" style={{ '--sd': 4 }}>
                <div>
                  <span className="mono note-kicker">NOTE 04 · HOME</span>
                  <h3 className="note-title">India&apos;s national bird</h3>
                  <p className="note-body">
                    Designated in 1963 for its unmistakable silhouette and presence
                    across the subcontinent—from monsoon forests to quiet morning
                    branches in Delhi NCR.
                  </p>
                </div>

                <div className="eyespot-orbit" aria-hidden="true">
                  <svg width="128" height="128" viewBox="0 0 128 128" fill="none">
                    <g className="eyespot-spin">
                      <circle cx="64" cy="64" r="56" stroke="#B8862A" strokeWidth="1.2" strokeDasharray="5 6" />
                      <circle cx="64" cy="64" r="42" stroke="#0E7A5F" strokeWidth="1.5" strokeDasharray="18 7" />
                      <circle cx="64" cy="64" r="28" stroke="#1F55A8" strokeWidth="1.6" strokeDasharray="10 5" />
                    </g>
                    <circle cx="64" cy="64" r="14" fill="#0E7A5F" fillOpacity="0.18" stroke="#0E7A5F" strokeWidth="1.4" />
                    <circle cx="64" cy="64" r="6" fill="#1F55A8" />
                  </svg>
                </div>
              </article>
            </div>

            <div className="stats-band sr" style={{ '--sd': 5 }} aria-label="Peacock measurements">
              <div className="stat-cell">
                <div>
                  <span className="mono stat-label">TRAIN</span>
                  <p className="stat-val">~1.5 m</p>
                </div>
                <div className="ruler-track" aria-hidden="true">
                  <div className="ruler-fill" />
                </div>
              </div>

              <div className="stat-cell">
                <div>
                  <span className="mono stat-label">EYE-SPOTS</span>
                  <p className="stat-val">150+</p>
                </div>
                <div className="pop-dots" aria-hidden="true">
                  <span style={{ '--p': 0 }} />
                  <span style={{ '--p': 1 }} />
                  <span style={{ '--p': 2 }} />
                  <span style={{ '--p': 3 }} />
                  <span style={{ '--p': 4 }} />
                  <span style={{ '--p': 5 }} />
                </div>
              </div>

              <div className="stat-cell">
                <div>
                  <span className="mono stat-label">COLOUR</span>
                  <p className="stat-val">Zero</p>
                  <span className="stat-sub">(blue pigment)</span>
                </div>
                <div className="shimmer-bar" aria-hidden="true" />
              </div>

              <div className="stat-cell">
                <div>
                  <span className="mono stat-label">DISPLAY</span>
                  <p className="stat-val stat-val--gold">One fan</p>
                </div>
                <svg className="arc-svg" viewBox="0 0 140 24" fill="none" aria-hidden="true">
                  <path className="arc-path" d="M6 20 Q70 -8 134 20" stroke="#E2B85A" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            <div className="why-close sr" id="access" style={{ '--sd': 6 }}>
              <p className="why-close-line">Pick a template. Paste the prompt. Open it in full colour.</p>
              <a href="#hero" className="btn-gold">
                <span>Get the library</span>
                <span className="btn-gold-circle" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
