import { useEffect, useRef, useState } from 'react';
import { MoveHorizontal, Sparkles } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const COMPARISONS = [
  {
    id: 'villa',
    label: 'Residential Luxury Villa',
    beforeLabel: 'RCC Shuttering & 3D CAD Frame',
    afterLabel: 'Completed Turnkey Villa',
    beforeImg: '/images/construction-rcc.jpg',
    afterImg: '/images/villa-luxury.jpg',
    spec: 'Vastu Planned • 4ft/7ft/8ft Column Formwork • Profile Lighting',
  },
  {
    id: 'commercial',
    label: 'Commercial & PEB Transformation',
    beforeLabel: 'Structural Concrete & Formwork',
    afterLabel: 'Completed Commercial Complex',
    beforeImg: '/images/shuttering-site.jpg',
    afterImg: '/images/commercial-peb.jpg',
    spec: 'PEB Steel Span • Curtain Glazing • Turnkey Civil Contracting',
  },
];

export default function RenderVsReality() {
  const [sliderPos, setSliderPos] = useState(52);
  const [activeSet, setActiveSet] = useState(COMPARISONS[0]);
  const [hasInteracted, setHasInteracted] = useState(false);
  const containerRef = useRef(null);
  const sectionRef = useRef(null);
  const draggingRef = useRef(false);

  // Subtle auto-glide demonstration when user first scrolls here
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasInteracted || typeof IntersectionObserver === 'undefined') return;

    let rafId;
    let started = false;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          const start = performance.now();
          const tick = (now) => {
            const elapsed = now - start;
            if (elapsed > 2600 || draggingRef.current) {
              setSliderPos(52);
              return;
            }
            const wave = Math.sin((elapsed / 2600) * Math.PI * 2) * 18;
            setSliderPos(52 + wave);
            rafId = requestAnimationFrame(tick);
          };
          rafId = requestAnimationFrame(tick);
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [hasInteracted]);

  const updateFromClientX = (clientX) => {
    const el = containerRef.current;
    if (!el) return;
    setHasInteracted(true);
    const rect = el.getBoundingClientRect();
    const pct = Math.min(96, Math.max(4, ((clientX - rect.left) / rect.width) * 100));
    setSliderPos(pct);
  };

  return (
    <section
      ref={sectionRef}
      id="blueprint-reality"
      className="relative py-20 lg:py-28 border-t border-slate-200/80 bg-[#F8FAFD]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-3 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#8C6205] font-semibold mb-3">
                <span className="h-4 w-0.5 bg-[#B8860B]" />
                3D Blueprint to Reality
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#0A193B]">
                From <span className="text-gold-animated">RCC Shuttering</span> to Landmark Finish
              </h2>
              <p className="mt-3 text-slate-600 max-w-2xl text-sm sm:text-base leading-relaxed">
                Drag the interactive comparison handle to inspect our precision structural engineering and shuttering
                execution alongside the completed architectural delivery.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {COMPARISONS.map((item) => {
                const active = item.id === activeSet.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSet(item)}
                    className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${
                      active
                        ? 'bg-[#0A193B] text-white shadow-sm'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-[#B8860B]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={120} direction="scale">
          <div className="gold-border-glow rounded-2xl p-2 sm:p-2.5 bg-white">
            <div
              key={activeSet.id}
              ref={containerRef}
              onPointerDown={(e) => {
                draggingRef.current = true;
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (draggingRef.current) updateFromClientX(e.clientX);
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              onPointerLeave={() => {
                draggingRef.current = false;
              }}
              className="relative w-full h-[300px] sm:h-[440px] lg:h-[520px] rounded-xl overflow-hidden select-none touch-none cursor-ew-resize animate-page-enter"
            >
              <img
                src={activeSet.afterImg}
                alt={activeSet.afterLabel}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src={activeSet.beforeImg}
                  alt={activeSet.beforeLabel}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 max-w-[44%] truncate rounded-lg bg-white/95 backdrop-blur-md border border-slate-200 shadow-sm px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[10px] sm:text-xs font-mono-tech font-medium text-[#0A193B]">
                {activeSet.beforeLabel}
              </div>
              <div className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 max-w-[44%] truncate rounded-lg bg-[#0A193B]/92 backdrop-blur-md border border-[#C99A2E]/45 shadow-sm px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[10px] sm:text-xs font-mono-tech text-[#E4BE5A] flex items-center gap-1 sm:gap-1.5">
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span className="truncate">{activeSet.afterLabel}</span>
              </div>

              <div className="pointer-events-none absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 rounded-lg bg-white/95 backdrop-blur-md border border-slate-200 shadow-md px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-mono-tech font-medium text-[#0A193B] text-center sm:whitespace-nowrap">
                {activeSet.spec}
              </div>

              <div
                className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#B8860B] via-white to-[#0A193B] shadow-[0_0_20px_rgba(10,25,59,0.5)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-2 border-[#B8860B] shadow-xl flex items-center justify-center text-[#0A193B] animate-pulse-gold">
                  <MoveHorizontal className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
