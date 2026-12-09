import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  ListTree,
  Phone,
} from 'lucide-react';
import { CONTACT_INFO, DIVISIONS, PROJECTS } from '../data/smData';
import Tilt3DCard from '../components/Tilt3DCard';
import RevealOnScroll from '../components/RevealOnScroll';
import ContactSection from '../components/ContactSection';

export default function DivisionPage({ division, onNavigate }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [viewMode, setViewMode] = useState('inspector'); // 'inspector' | 'grid'
  const [prefilledInquiry, setPrefilledInquiry] = useState({
    division: division.name,
    service: division.services[0]?.title || '',
    ts: Date.now(),
  });

  const activeService = division.services[selectedIdx] || division.services[0];
  const activeVisual = activeService.image || division.image;

  const handleSelectService = (serviceTitle) => {
    setPrefilledInquiry({
      division: division.name,
      service: serviceTitle,
      ts: Date.now(),
    });
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const stepService = (delta) => {
    const total = division.services.length;
    setSelectedIdx((curr) => (curr + delta + total) % total);
  };

  const relatedProjects = PROJECTS.filter((p) => {
    if (division.id === 'construction') return p.category === 'Residential' || p.category === 'Commercial & PEB';
    if (division.id === 'interior') return p.category === 'Interiors';
    if (division.id === 'agro') return p.category === 'Agro & Fencing';
    return p.category === 'Shuttering';
  });

  const otherDivisions = DIVISIONS.filter((d) => d.id !== division.id);
  const [brandPrefix, ...brandRest] = division.name.split(' ');

  return (
    <div className="bg-white text-[#0A193B] pt-16 md:pt-28">
      {/* ADVANCED DIVISION ARCHITECTURAL HERO */}
      <section className="relative py-10 sm:py-12 lg:py-20 bg-white bg-white-radial border-b border-slate-200/80 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-blueprint-grid opacity-70" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-7">
            <button
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-1.5 hover:text-[#8C6205] font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span>Divisions</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#8C6205] font-semibold">{division.name}</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6205]">
                <span className="h-4 w-0.5 bg-[#B8860B]" />
                {division.badge}
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.06] text-[#0A193B]">
                {brandPrefix}{' '}
                <span className="italic font-normal text-gold-animated" style={{ fontFamily: 'var(--font-accent)' }}>
                  {brandRest.join(' ')}
                </span>
              </h1>

              <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-xl">
                {division.pageSubtitle}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  onClick={() => handleSelectService(activeService.title)}
                  className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-[#0A193B] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0A193B]/15 hover:bg-[#132A5E] hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
                >
                  Request {division.shortLabel} Quote
                  <ArrowRight className="w-4 h-4 text-[#E4BE5A]" />
                </button>
                <a
                  href={`tel:${CONTACT_INFO.phones[0]}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold tabular-nums text-[#0A193B] hover:border-[#B8860B] transition-all"
                >
                  <Phone className="w-4 h-4 text-[#B8860B]" />
                  +91 {CONTACT_INFO.phones[0]}
                </a>
              </div>

              <div className="pt-5 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {division.keyMetrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      {m.label}
                    </div>
                    <div className="mt-1 text-xs font-bold text-[#0A193B]">{m.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative">
                <Tilt3DCard
                  intensity={4}
                  className="h-[340px] sm:h-[430px] rounded-3xl overflow-hidden border border-slate-200 shadow-[0_32px_70px_-20px_rgba(10,25,59,0.18)]"
                >
                  <img src={division.image} alt={division.name} className="w-full h-full object-cover" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A193B]/65 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div className="text-white">
                      <div className="text-[11px] font-semibold uppercase tracking-widest text-[#E4BE5A]">
                        {division.services.length} Specialized Services
                      </div>
                      <div className="font-bold text-lg sm:text-xl mt-0.5">{division.headline}</div>
                    </div>
                  </div>
                </Tilt3DCard>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SERVICE SPECIFICATIONS EXPLORER */}
      <section className="py-16 lg:py-24 bg-[#F8FAFD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
              <div>
                <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6205] mb-2">
                  <span className="h-4 w-0.5 bg-[#B8860B]" />
                  Technical Scope &amp; Deliverables
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A193B]">
                  Explore <span className="text-gold-animated">{division.services.length} Core Services</span>
                </h2>
              </div>

              <div className="inline-flex items-center rounded-xl bg-white border border-slate-200 p-1 shadow-xs self-start sm:self-auto">
                <button
                  onClick={() => setViewMode('inspector')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === 'inspector' ? 'bg-[#0A193B] text-white' : 'text-slate-600 hover:text-[#0A193B]'
                  }`}
                >
                  <ListTree className="w-3.5 h-3.5" />
                  Interactive Inspector
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === 'grid' ? 'bg-[#0A193B] text-white' : 'text-slate-600 hover:text-[#0A193B]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  All Services Grid
                </button>
              </div>
            </div>
          </RevealOnScroll>

          {viewMode === 'inspector' ? (
            <div className="grid lg:grid-cols-12 gap-5 lg:gap-8 items-start">
              {/* Service Selector Rail */}
              <div className="lg:col-span-4 lg:sticky lg:top-28 flex lg:flex-col gap-2.5 lg:gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0">
                {division.services.map((srv, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={srv.title}
                      onClick={() => setSelectedIdx(idx)}
                      className={`relative min-w-[230px] sm:min-w-[260px] lg:min-w-0 lg:w-full shrink-0 snap-start text-left rounded-xl p-3.5 sm:p-4 border transition-all duration-250 cursor-pointer flex items-center justify-between gap-3 overflow-hidden ${
                        active
                          ? 'bg-[#0A193B] text-white border-[#0A193B] shadow-[0_14px_30px_-10px_rgba(10,25,59,0.35)] lg:translate-x-1'
                          : 'bg-white text-[#0A193B] border-slate-200 hover:border-[#B8860B]/60 lg:hover:translate-x-0.5'
                      }`}
                    >
                      {active && (
                        <span className="absolute left-0 top-0 bottom-0 w-1 bg-[#E4BE5A]" />
                      )}
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={srv.image || division.image}
                          alt={srv.title}
                          className={`w-10 h-10 rounded-lg object-cover shrink-0 border ${
                            active ? 'border-[#E4BE5A]/70' : 'border-slate-200'
                          }`}
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`text-[11px] font-bold tabular-nums shrink-0 ${
                                active ? 'text-[#E4BE5A]' : 'text-[#8C6205]'
                              }`}
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className={`text-[11px] truncate ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                              {srv.tag}
                            </span>
                          </div>
                          <div className="font-bold text-sm truncate mt-0.5">{srv.title}</div>
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          active ? 'text-[#E4BE5A] translate-x-0.5' : 'text-slate-400'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Active Service Stage with Panoramic Visual Banner */}
              <div
                key={activeService.title}
                className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-[0_24px_55px_-20px_rgba(10,25,59,0.14)] animate-page-enter"
              >
                {/* Panoramic Service Visual Header */}
                <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-900">
                  <img
                    src={activeVisual}
                    alt={activeService.title}
                    className="w-full h-full object-cover animate-ken-burns"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A193B]/90 via-[#0A193B]/30 to-transparent" />

                  <div className="absolute top-3.5 left-4 right-4 sm:top-4 sm:left-5 sm:right-5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 sm:gap-2 max-w-[72%] truncate rounded-full bg-white/94 backdrop-blur-md px-3 sm:px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#0A193B] shadow-sm tabular-nums">
                      <span className="text-[#8C6205]">{String(selectedIdx + 1).padStart(2, '0')}</span>
                      <span className="text-slate-300">/</span>
                      <span>{String(division.services.length).padStart(2, '0')}</span>
                      <span className="text-slate-400">•</span>
                      <span className="truncate">{activeService.tag}</span>
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => stepService(-1)}
                        aria-label="Previous service"
                        className="w-8 h-8 rounded-full bg-white/92 backdrop-blur-md text-[#0A193B] flex items-center justify-center hover:bg-[#E4BE5A] transition-colors cursor-pointer shadow-sm"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => stepService(1)}
                        aria-label="Next service"
                        className="w-8 h-8 rounded-full bg-white/92 backdrop-blur-md text-[#0A193B] flex items-center justify-center hover:bg-[#E4BE5A] transition-colors cursor-pointer shadow-sm"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="absolute bottom-5 left-6 right-6">
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                      {activeService.title}
                    </h3>
                  </div>
                </div>

                {/* Specification Body */}
                <div className="p-6 sm:p-8 lg:p-9">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                    <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                      {activeService.detail}
                    </p>
                    <div className="flex flex-wrap gap-1.5 shrink-0">
                      {activeService.badges.map((badge) => (
                        <span
                          key={badge}
                          className="rounded-lg bg-[#F4F6FA] border border-slate-200 px-3 py-1 text-xs font-semibold text-[#0A193B]"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 2x2 Staggered Technical Execution Cards */}
                  <div className="mt-6 grid sm:grid-cols-2 gap-3.5">
                    {activeService.specs.map((spec, sIdx) => (
                      <div
                        key={spec}
                        style={{ animationDelay: `${sIdx * 65}ms` }}
                        className="animate-spec-in rounded-xl bg-[#F8FAFD] border border-slate-200/80 hover:border-[#B8860B]/55 hover:bg-white p-4 flex items-start gap-3 transition-all"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                            Spec 0{sIdx + 1}
                          </div>
                          <div className="text-sm text-[#0A193B] font-medium leading-snug">{spec}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Stage Footer Actions */}
                  <div className="mt-7 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-sm text-slate-600">
                      <span className="font-semibold text-[#0A193B]">Ideal For:</span> {activeService.idealFor}
                    </div>
                    <button
                      onClick={() => handleSelectService(activeService.title)}
                      className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-[#0A193B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#132A5E] active:scale-[0.98] transition-all cursor-pointer shrink-0 self-start sm:self-auto"
                    >
                      Request Quote for This
                      <ArrowRight className="w-4 h-4 text-[#E4BE5A]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* VISUAL-FIRST ALL SERVICES GRID VIEW */
            <div className="grid md:grid-cols-2 gap-6 animate-page-enter">
              {division.services.map((service, idx) => (
                <RevealOnScroll key={service.title} delay={idx * 65}>
                  <Tilt3DCard
                    intensity={5}
                    className="h-full bg-white gold-border-glow rounded-2xl overflow-hidden flex flex-col justify-between group"
                  >
                    <div>
                      <div className="relative h-44 overflow-hidden">
                        <img
                          src={service.image || division.image}
                          alt={service.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A193B]/70 via-transparent to-transparent" />
                        <div className="absolute top-3 left-3 rounded-lg bg-white/95 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold tabular-nums text-[#0A193B]">
                          {String(idx + 1).padStart(2, '0')} • {service.tag}
                        </div>
                        <div className="absolute bottom-3 left-4 right-4 flex flex-wrap gap-1.5">
                          {service.badges.map((b) => (
                            <span
                              key={b}
                              className="rounded-md bg-[#0A193B]/80 backdrop-blur-md border border-white/20 px-2 py-0.5 text-[10px] font-semibold text-[#E4BE5A]"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="p-6">
                        <h3 className="font-bold text-xl text-[#0A193B] group-hover:text-[#8C6205] transition-colors">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">{service.detail}</p>

                        <ul className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                          {service.specs.map((point) => (
                            <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                              <CheckCircle2 className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-500 truncate">{service.idealFor}</span>
                      <button
                        onClick={() => handleSelectService(service.title)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A193B] hover:text-[#8C6205] cursor-pointer shrink-0"
                      >
                        Get Quote
                        <ArrowRight className="w-3.5 h-3.5 text-[#B8860B] group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </Tilt3DCard>
                </RevealOnScroll>
              ))}
            </div>
          )}
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section id="projects" className="py-16 lg:py-20 bg-white border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6205] mb-2">
                <span className="h-4 w-0.5 bg-[#B8860B]" />
                Proven Track Record
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0A193B] mb-8">
                Completed {division.shortLabel} Works
              </h3>
            </RevealOnScroll>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((project, idx) => (
                <RevealOnScroll key={project.id} delay={idx * 85}>
                  <Tilt3DCard
                    intensity={5}
                    className="h-full bg-white gold-border-glow rounded-2xl overflow-hidden group"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </div>
                    <div className="p-5">
                      <div className="text-xs text-[#8C6205] font-semibold">{project.category}</div>
                      <h4 className="font-bold text-lg text-[#0A193B] mt-1 group-hover:text-[#8C6205] transition-colors">
                        {project.title}
                      </h4>
                      <p className="text-xs font-medium text-[#1E40AF] mt-1">{project.specs}</p>
                      <p className="text-sm text-slate-600 mt-2">{project.summary}</p>
                    </div>
                  </Tilt3DCard>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* OTHER DIVISIONS SWITCHER */}
      <section className="py-14 bg-[#F8FAFD] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">
            Explore Other Divisions
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {otherDivisions.map((other) => (
              <button
                key={other.id}
                onClick={() => onNavigate(other.route)}
                className="text-left bg-white border border-slate-200 hover:border-[#B8860B] hover:-translate-y-0.5 rounded-2xl p-4 transition-all cursor-pointer group flex items-center gap-4 shadow-xs hover:shadow-md"
              >
                <img
                  src={other.image}
                  alt={other.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0 group-hover:scale-105 transition-transform"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-semibold text-[#8C6205] truncate">{other.badge}</div>
                  <div className="mt-0.5 font-bold text-base text-[#0A193B] group-hover:text-[#8C6205] truncate">
                    {other.name}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#B8860B] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <ContactSection prefilledInquiry={prefilledInquiry} />
    </div>
  );
}
