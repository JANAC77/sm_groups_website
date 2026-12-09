import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const HERO_STEPS = [
  {
    id: 'construction',
    num: '01',
    name: 'SM Construction',
    shortName: 'Construction',
    route: '/construction',
    image: '/images/hero-landmark.jpg',
    headlineTop: 'Building',
    headlineAccent: 'Precision',
    headlineBottom: 'Into Landmarks.',
    summary: 'Turnkey Residential, Commercial, Industrial, PEB & Vastu Construction.',
    ctaLabel: 'Explore Construction',
  },
  {
    id: 'interior',
    num: '02',
    name: 'SM Interior',
    shortName: 'Interior',
    route: '/interior',
    image: '/images/hero-interior.jpg',
    headlineTop: 'Crafting',
    headlineAccent: 'Refined',
    headlineBottom: 'Living Spaces.',
    summary: 'Modular Kitchens, Wardrobes, False Ceilings, Profile Lights & Landscaping.',
    ctaLabel: 'Explore Interiors',
  },
  {
    id: 'agro',
    num: '03',
    name: 'SM Agro & Fencing',
    shortName: 'Agro & Fencing',
    route: '/agro-fencing',
    image: '/images/hero-agro.jpg',
    headlineTop: 'Securing',
    headlineAccent: 'Estates',
    headlineBottom: '& Farmlands.',
    summary: 'Galvanized Chain Link, High-Tensile Barbed Wire & Rigid Weld Mesh.',
    ctaLabel: 'Explore Agro & Fencing',
  },
  {
    id: 'shuttering',
    num: '04',
    name: 'SM Shuttering',
    shortName: 'Shuttering',
    route: '/shuttering',
    image: '/images/hero-shuttering.jpg',
    headlineTop: 'Engineering',
    headlineAccent: 'Formwork',
    headlineBottom: 'At Scale.',
    summary: '4/7/8 ft Column Shuttering, Roof Centering, Span Jacks & Site Machinery.',
    ctaLabel: 'Explore Shuttering',
  },
];

export default function HeroSection({ onNavigate, onQuoteClick }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [direction, setDirection] = useState('next');
  const [transitionId, setTransitionId] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cameraTilt, setCameraTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const [scrollScale, setScrollScale] = useState(0);
  const stageRef = useRef(null);
  const touchStartX = useRef(null);

  const goToSlide = (nextIdx, explicitDirection) => {
    const normalized = (nextIdx + HERO_STEPS.length) % HERO_STEPS.length;
    if (normalized === activeIndex) return;
    const inferredDirection =
      explicitDirection ||
      (normalized > activeIndex || (activeIndex === HERO_STEPS.length - 1 && normalized === 0)
        ? 'next'
        : 'prev');
    setDirection(inferredDirection);
    setPrevIndex(activeIndex);
    setActiveIndex(normalized);
    setTransitionId((id) => id + 1);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => {
      setDirection('next');
      setPrevIndex(activeIndex);
      setActiveIndex((activeIndex + 1) % HERO_STEPS.length);
      setTransitionId((id) => id + 1);
    }, 5500);
    return () => clearTimeout(timer);
  }, [activeIndex, paused]);

  useEffect(() => {
    const onScroll = () => {
      const y = Math.min(window.scrollY, 600);
      setScrollScale(y / 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMouseMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const nx = px / 100 - 0.5;
    const ny = py / 100 - 0.5;

    setSpotlight({ x: px, y: py, active: true });
    setCameraTilt({
      rx: -ny * 1.6,
      ry: nx * 1.8,
      tx: -nx * 14,
      ty: -ny * 10,
    });
  };

  const handleMouseLeave = () => {
    setSpotlight((s) => ({ ...s, active: false }));
    setCameraTilt({ rx: 0, ry: 0, tx: 0, ty: 0 });
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) {
      goToSlide(activeIndex + 1, 'next');
    } else {
      goToSlide(activeIndex - 1, 'prev');
    }
  };

  const current = HERO_STEPS[activeIndex];
  const previous = HERO_STEPS[prevIndex];

  return (
    <section className="relative pt-16 md:pt-28 bg-white">
      {/* FULL-SCREEN ARCHITECTURAL HERO STAGE */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative min-h-[590px] sm:min-h-[650px] lg:h-[calc(100dvh-7rem)] lg:max-h-[890px] w-full overflow-hidden bg-[#060E21]"
      >
        {/* Spatial 3D Cinema Camera Wrapper */}
        <div
          className="absolute inset-0 will-change-transform preserve-3d"
          style={{
            transform: `perspective(1600px) rotateX(${cameraTilt.rx}deg) rotateY(${cameraTilt.ry}deg) translate3d(${cameraTilt.tx}px, ${cameraTilt.ty + scrollScale * 24}px, 0) scale(${1.04 + scrollScale * 0.04})`,
            transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Outgoing slide swinging backward into 3D space */}
          {transitionId > 0 && (
            <div
              key={`out-${previous.id}-${transitionId}`}
              className={`absolute inset-0 overflow-hidden will-change-transform ${
                direction === 'next' ? 'animate-hero-3d-out-next' : 'animate-hero-3d-out-prev'
              }`}
            >
              <img
                src={previous.image}
                alt={previous.name}
                className="w-full h-full object-cover brightness-[1.03] contrast-[1.05] saturate-[1.06]"
              />
            </div>
          )}

          {/* Incoming slide swinging forward out of 3D space + Ken Burns motion */}
          <div
            key={`in-${current.id}-${transitionId}`}
            className={`absolute inset-0 overflow-hidden will-change-transform shadow-[0_30px_90px_rgba(0,0,0,0.65)] ${
              transitionId > 0
                ? direction === 'next'
                  ? 'animate-hero-3d-in-next'
                  : 'animate-hero-3d-in-prev'
                : ''
            }`}
          >
            <img
              src={current.image}
              alt={current.name}
              className="w-full h-full object-cover brightness-[1.03] contrast-[1.05] saturate-[1.06] animate-ken-burns"
            />
          </div>
        </div>

        {/* Soft Ambient Cursor Gold Light Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[4] transition-opacity duration-500"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(circle 360px at ${spotlight.x}% ${spotlight.y}%, rgba(244, 210, 122, 0.16), transparent 72%)`,
          }}
        />

        {/* Directional Champagne-Gold Sweep Beam + Soft Trailing Aura */}
        {transitionId > 0 && (
          <div
            key={`sweep-${transitionId}`}
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 bottom-0 z-[5] -translate-x-1/2 flex items-center ${
              direction === 'next' ? 'animate-gold-sweep-next' : 'animate-gold-sweep-prev'
            }`}
          >
            <div className="h-full w-20 bg-gradient-to-r from-transparent via-[#F4D27A]/18 to-transparent blur-md" />
            <div className="absolute left-1/2 top-0 bottom-0 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#FFF0B5] to-transparent shadow-[0_0_26px_rgba(244,210,122,0.95)]" />
          </div>
        )}

        {/* Balanced Architectural Atmospheric Scrim */}
        <div className="pointer-events-none absolute inset-0 z-[6] bg-gradient-to-t from-[#050C1B]/86 via-[#050C1B]/24 to-black/10" />
        <div className="pointer-events-none absolute inset-0 z-[6] bg-gradient-to-r from-[#050C1B]/66 via-[#050C1B]/18 to-transparent" />

        {/* Refined Architectural Perimeter Frame & Gold Corner Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-4 z-[7] rounded-2xl border border-white/15"
        >
          <span className="absolute top-0 left-6 h-[1px] w-14 bg-gradient-to-r from-[#F4D27A]/70 to-transparent" />
          <span className="absolute bottom-0 right-6 h-[1px] w-14 bg-gradient-to-l from-[#F4D27A]/70 to-transparent" />
        </div>

        {/* HERO EDITORIAL CONTENT */}
        <div className="relative z-10 min-h-[590px] sm:min-h-[650px] lg:h-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col justify-end pb-8 sm:pb-11 lg:pb-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div key={`copy-${current.id}`} className="max-w-xl space-y-4">
              <h1 className="text-[2.25rem] sm:text-5xl lg:text-[3.85rem] xl:text-[4.4rem] font-bold tracking-tight leading-[1.06] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                <span className="block overflow-hidden">
                  <span className="block animate-hero-text">
                    {current.headlineTop}{' '}
                    <span className="bg-gradient-to-r from-[#FFF1B8] via-[#F4D27A] to-[#D4A738] bg-clip-text text-transparent">
                      {current.headlineAccent}
                    </span>
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span
                    style={{ animationDelay: '70ms' }}
                    className="block opacity-0 animate-hero-text"
                  >
                    {current.headlineBottom}
                  </span>
                </span>
              </h1>

              <p
                style={{ animationDelay: '130ms' }}
                className="text-sm sm:text-base text-slate-100/95 leading-relaxed font-normal opacity-0 animate-hero-text drop-shadow-[0_2px_14px_rgba(0,0,0,0.5)]"
              >
                {current.summary}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
                <button
                  onClick={() => onNavigate(current.route)}
                  className="btn-shimmer group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#0A193B] shadow-[0_16px_36px_rgba(0,0,0,0.32)] hover:bg-[#F4D27A] hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
                >
                  {current.ctaLabel}
                  <ArrowUpRight className="w-4 h-4 text-[#B8860B] group-hover:text-[#0A193B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </button>
                <button
                  onClick={() => onQuoteClick(current.name)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/10 backdrop-blur-md px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 hover:border-[#F4D27A]/80 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  Book Site Visit
                  <ArrowRight className="w-4 h-4 text-[#F4D27A]" />
                </button>
              </div>
            </div>

            {/* Minimal Floating Hairline Slide Indicators (No Box, No Labels) */}
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="flex items-center gap-2 self-start md:self-end py-1"
            >
              {HERO_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    aria-label={`Switch to ${step.name}`}
                    onClick={() => goToSlide(idx)}
                    className="py-2 cursor-pointer group focus:outline-none"
                  >
                    <span
                      className={`relative block h-[3px] rounded-full overflow-hidden transition-all duration-500 ${
                        isActive
                          ? 'w-11 sm:w-14 bg-white/25'
                          : 'w-4 sm:w-5 bg-white/35 group-hover:bg-white/65'
                      }`}
                    >
                      {isActive && (
                        <span
                          key={`progress-${activeIndex}-${paused ? 'p' : 'r'}`}
                          className={`absolute inset-y-0 left-0 w-full rounded-full bg-gradient-to-r from-[#FFF1B8] via-[#F4D27A] to-[#D4A738] shadow-[0_0_10px_rgba(244,210,122,0.85)] ${
                            paused ? '' : 'animate-hero-progress'
                          }`}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
