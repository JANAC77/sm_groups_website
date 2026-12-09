import { PROCESS_STEPS } from '../data/smData';
import Tilt3DCard from './Tilt3DCard';
import RevealOnScroll from './RevealOnScroll';

export default function ProcessTimeline() {
  return (
    <section id="process" className="relative py-20 lg:py-28 bg-white border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-2xl mb-14">
            <div className="inline-flex items-center gap-3 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#8C6205] font-semibold mb-3">
              <span className="h-4 w-0.5 bg-[#B8860B]" />
              Turnkey Execution Methodology
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0A193B]">
              4-Stage <span className="text-gold-animated">Design-Build</span> Precision
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              Single-point accountability from Vastu plot appraisal and 3D visualization to column shuttering,
              structural execution, and bespoke interior finishing.
            </p>
          </div>
        </RevealOnScroll>

        <div className="relative">
          {/* Desktop Animated Architectural Connector Rail */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-8 right-8 h-px bg-gradient-to-r from-[#B8860B]/40 via-[#0A193B]/20 to-[#B8860B]/40 pointer-events-none"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item, idx) => (
              <RevealOnScroll key={item.step} delay={idx * 110}>
                <Tilt3DCard
                  intensity={7}
                  className="h-full glass-panel gold-border-glow rounded-xl p-6 flex flex-col justify-between group hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                      <span className="text-3xl font-display font-extrabold text-gold-animated group-hover:scale-110 transition-transform origin-left">
                        {item.step}
                      </span>
                      <span className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-500 font-medium">
                        {item.subtitle}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#0A193B] mb-2 group-hover:text-[#8C6205] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-6 h-0.5 w-12 group-hover:w-full bg-gradient-to-r from-[#B8860B] to-[#0A193B] transition-all duration-500" />
                </Tilt3DCard>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
