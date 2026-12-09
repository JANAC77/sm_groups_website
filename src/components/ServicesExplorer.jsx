import { useState } from 'react';
import {
  Building2,
  Sofa,
  ShieldCheck,
  Wrench,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Compass,
} from 'lucide-react';
import { DIVISIONS } from '../data/smData';
import Tilt3DCard from './Tilt3DCard';
import Division3DViewer from './Division3DViewer';

const DIVISION_ICONS = {
  construction: Building2,
  interior: Sofa,
  agro: ShieldCheck,
  shuttering: Wrench,
};

export default function ServicesExplorer({ onSelectService, onNavigate }) {
  const [activeId, setActiveId] = useState('construction');
  const activeDivision = DIVISIONS.find((d) => d.id === activeId) || DIVISIONS[0];

  return (
    <section id="divisions" className="relative py-20 lg:py-28 bg-white bg-blueprint-grid border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B2B]/40 bg-[#FDF8EA] px-3.5 py-1 text-xs font-mono-tech uppercase tracking-widest text-[#9E7210] mb-4">
              <Compass className="w-3.5 h-3.5" />
              4 Integrated Group Verticals
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A193B]">
              One Ecosystem. <span className="text-gold-gradient">4 Dedicated Pages.</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Preview each vertical below or open its dedicated page for complete technical specs, size charts,
              estimators, and execution scope.
            </p>
          </div>
          <button
            onClick={() => onNavigate(activeDivision.route)}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#0A193B] border border-[#C89B2B]/50 px-5 py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#132C63] transition-all cursor-pointer shrink-0 self-start lg:self-auto"
          >
            Open {activeDivision.name} Page
            <ArrowUpRight className="w-4 h-4 text-[#F3D06B]" />
          </button>
        </div>

        {/* 4-Division 3D Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10">
          {DIVISIONS.map((div) => {
            const Icon = DIVISION_ICONS[div.id];
            const isActive = div.id === activeId;
            return (
              <div
                key={div.id}
                onClick={() => setActiveId(div.id)}
                className={`group text-left rounded-2xl p-4 sm:p-5 transition-all duration-300 cursor-pointer border flex flex-col justify-between ${
                  isActive
                    ? 'bg-gradient-to-br from-[#0A193B] to-[#132C63] border-[#C89B2B] shadow-[0_18px_40px_-12px_rgba(10,25,59,0.35)] -translate-y-1 text-white'
                    : 'bg-white border-slate-200 hover:border-[#C89B2B]/60 hover:-translate-y-0.5 shadow-sm text-[#0A193B]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-[#D4AF37] text-[#050B18]'
                          : 'bg-[#F3F6FC] text-[#0A193B] group-hover:bg-[#FDF8EA] group-hover:text-[#9E7210]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-[11px] font-mono-tech ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                      {div.services.length} Services
                    </span>
                  </div>
                  <div className={`font-display font-bold text-base sm:text-lg ${isActive ? 'text-white' : 'text-[#0A193B]'}`}>
                    {div.name}
                  </div>
                  <div className={`mt-1 text-xs line-clamp-1 ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                    {div.highlights[0]}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate(div.route);
                  }}
                  className={`mt-3 pt-2.5 border-t text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                    isActive
                      ? 'border-white/15 text-[#F3D06B] hover:text-white'
                      : 'border-slate-100 text-[#0A193B] hover:text-[#9E7210]'
                  }`}
                >
                  View Full Page
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Active Division Detail Stage */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Showcase Column */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
            <div className="glass-panel gold-border-glow rounded-3xl p-5 sm:p-6 space-y-5">
              <div>
                <div className="text-xs font-mono-tech uppercase tracking-widest text-[#9E7210] font-semibold">
                  {activeDivision.badge}
                </div>
                <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0A193B]">
                  {activeDivision.headline}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {activeDivision.description}
                </p>
              </div>

              <Division3DViewer activeDivision={activeDivision.id} />

              <div className="relative h-44 rounded-2xl overflow-hidden border border-slate-200">
                <img
                  src={activeDivision.image}
                  alt={activeDivision.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
                  {activeDivision.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-white/95 backdrop-blur-md border border-[#C89B2B]/40 px-2.5 py-1 text-[11px] font-semibold text-[#0A193B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onNavigate(activeDivision.route)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0A193B] to-[#16316B] border border-[#C89B2B]/45 py-3 text-sm font-bold text-white hover:brightness-110 transition-all cursor-pointer"
              >
                Explore Full {activeDivision.name} Specs &amp; Details
                <ArrowRight className="w-4 h-4 text-[#F3D06B]" />
              </button>
            </div>
          </div>

          {/* Right Services Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {activeDivision.services.map((service, idx) => (
              <Tilt3DCard
                key={service.title}
                intensity={7}
                className="glass-panel gold-border-glow rounded-2xl p-5 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono-tech text-xs px-2.5 py-1 rounded-md bg-[#F3F6FC] border border-[#C89B2B]/30 text-[#9E7210] font-semibold">
                      {String(idx + 1).padStart(2, '0')} • {service.tag}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-[#C89B2B] shrink-0" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-[#0A193B] group-hover:text-[#9E7210] transition-colors">
                    {service.title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {service.detail}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200/80 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onNavigate(activeDivision.route)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#9E7210] hover:underline cursor-pointer"
                  >
                    Full Specs
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onSelectService(activeDivision.name, service.title)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0A193B] hover:text-[#9E7210] transition-colors cursor-pointer"
                  >
                    Quote
                    <ArrowRight className="w-3.5 h-3.5 text-[#C89B2B]" />
                  </button>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
