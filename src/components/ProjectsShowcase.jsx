import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS } from '../data/smData';
import Tilt3DCard from './Tilt3DCard';
import RevealOnScroll from './RevealOnScroll';

const CATEGORIES = ['All', 'Residential', 'Commercial & PEB', 'Interiors', 'Agro & Fencing', 'Shuttering'];

export default function ProjectsShowcase({ onInquireProject }) {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-20 lg:py-28 bg-[#F8FAFD] bg-blueprint-grid border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-3 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#8C6205] font-semibold mb-3">
                <span className="h-4 w-0.5 bg-[#B8860B]" />
                Completed &amp; Active Works
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0A193B]">
                Signature <span className="text-gold-animated">Projects</span> Across Verticals
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all active:scale-[0.97] cursor-pointer ${
                    filter === cat
                      ? 'bg-[#0A193B] text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-[#B8860B] hover:text-[#0A193B]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, idx) => (
            <RevealOnScroll key={`${filter}-${project.id}`} delay={idx * 75}>
              <Tilt3DCard
                intensity={6}
                className="h-full glass-panel gold-border-glow rounded-2xl overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A193B]/55 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded-md bg-white/95 backdrop-blur-md border border-slate-200 px-2.5 py-1 text-[11px] font-mono-tech font-semibold text-[#0A193B]">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="text-[11px] font-mono-tech uppercase tracking-wider text-slate-500 mb-1">
                      {project.division}
                    </div>
                    <h3 className="font-display font-bold text-xl text-[#0A193B] group-hover:text-[#8C6205] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs font-mono-tech font-medium text-[#1E40AF]">
                      {project.specs}
                    </p>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A193B] hover:text-[#8C6205] cursor-pointer"
                  >
                    Inspect Project Specs
                    <ArrowUpRight className="w-4 h-4 text-[#B8860B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </Tilt3DCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-[#0A193B]/65 backdrop-blur-md flex items-center justify-center p-4 animate-backdrop-in"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full max-h-[90dvh] overflow-y-auto shadow-2xl animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 sm:h-72 shrink-0">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 border border-slate-200 text-[#0A193B] flex items-center justify-center hover:border-[#B8860B] shadow-md cursor-pointer transition-transform hover:scale-105"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-[#F4F6FA] border border-slate-200 text-xs font-mono-tech font-semibold text-[#8C6205]">
                  {selectedProject.category}
                </span>
                <span className="text-xs font-mono-tech text-slate-500">
                  {selectedProject.division}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0A193B]">
                {selectedProject.title}
              </h3>
              <p className="text-xs font-mono-tech font-medium text-[#1E40AF]">
                {selectedProject.specs}
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {selectedProject.summary}
              </p>
              <div className="pt-4 flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    const p = selectedProject;
                    setSelectedProject(null);
                    onInquireProject(p.division, p.title);
                  }}
                  className="rounded-lg bg-[#0A193B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#132A5E] active:scale-[0.98] transition-all cursor-pointer"
                >
                  Request Similar Build / Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
