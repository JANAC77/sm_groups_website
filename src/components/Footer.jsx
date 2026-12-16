import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  ArrowUp,
  Check,
  Copy,
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { CONTACT_INFO, DIVISIONS } from '../data/smData';
import RevealOnScroll from './RevealOnScroll';

const QUICK_SERVICES = [
  { label: 'Residential & Commercial Build', route: '/construction' },
  { label: 'PEB & Industrial Construction', route: '/construction' },
  { label: 'Vastu & Civil Labour Works', route: '/construction' },
  { label: 'Modular Kitchen & Wardrobes', route: '/interior' },
  { label: 'False Ceiling & Profile Lighting', route: '/interior' },
  { label: 'Chain Link, Barbed & Weld Mesh', route: '/agro-fencing' },
  { label: '4 / 7 / 8 ft Column Shuttering', route: '/shuttering' },
  { label: 'Span Jacks, Scaffolding & Machinery', route: '/shuttering' },
];

export default function Footer({ onNavigate }) {
  const [copiedValue, setCopiedValue] = useState('');

  const handleCopy = (value) => {
    navigator.clipboard?.writeText(value);
    setCopiedValue(value);
    setTimeout(() => setCopiedValue(''), 1800);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-200 bg-[#F8FAFD] text-[#0A193B] overflow-hidden">
      {/* Executive Architectural Pre-Footer CTA Banner */}
      <RevealOnScroll direction="scale" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="relative rounded-3xl bg-[#0A193B] text-white p-8 sm:p-10 lg:p-12 overflow-hidden shadow-[0_28px_60px_-20px_rgba(10,25,59,0.4)]">
          <div className="pointer-events-none absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#D4AF37]/15 blur-3xl" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E4BE5A]">
                Start Your Project With SM Group&apos;s
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mt-2 leading-tight">
                Ready to Engineer Your Next{' '}
                <span className="italic font-normal text-[#E4BE5A]" style={{ fontFamily: 'var(--font-accent)' }}>
                  Landmark?
                </span>
              </h3>
              <p className="mt-2.5 text-sm text-slate-300 max-w-xl">
                Speak directly with our civil, interior, fencing, or shuttering specialists for an itemized BOQ and site inspection.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`tel:${CONTACT_INFO.phones[0]}`}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold tabular-nums text-[#0A193B] hover:bg-[#E4BE5A] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B8860B]" />
                +91 {CONTACT_INFO.phones[0]}
              </a>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappPrimary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 backdrop-blur-md px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                WhatsApp Consultation
              </a>
            </div>
          </div>
        </div>
      </RevealOnScroll>

      {/* Main 4-Column Architectural Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          {/* Col 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-3"
            >
              <img src="/sm-logo.png" alt="SM Group's" className="h-12 w-auto object-contain" />
              <div className="border-l border-slate-200 pl-3 leading-tight">
                <div className="font-bold text-lg text-[#0A193B]">
                  SM <span className="text-gold-gradient">GROUP&apos;S</span>
                </div>
                <div className="text-[11px] font-medium tracking-wider uppercase text-slate-500">
                  Design • Build • Interior • Infra
                </div>
              </div>
            </a>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Single-point engineering, Vastu planning, luxury interiors, agro perimeter fencing, and steel shuttering
              &amp; civil machinery delivered with structural precision.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {['Vastu Aligned', 'Turnkey & Labour', 'On-Time Dispatch'].map((badge) => (
                <span
                  key={badge}
                  className="rounded-md bg-white border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Col 2: Divisions */}
          <div className="lg:col-span-2 space-y-3.5">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#8C6205]">
              Divisions
            </div>
            <ul className="space-y-2.5 text-sm font-medium text-slate-600">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="hover:text-[#0A193B] transition-colors"
                >
                  Home Overview
                </a>
              </li>
              {DIVISIONS.map((d) => (
                <li key={d.id}>
                  <a
                    href={d.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(d.route);
                    }}
                    className="inline-flex items-center justify-between w-full max-w-[190px] hover:text-[#0A193B] transition-colors group"
                  >
                    <span>{d.name}</span>
                    <span className="text-[11px] font-semibold text-slate-400 group-hover:text-[#B8860B]">
                      {String(d.services.length).padStart(2, '0')}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Specialized Services */}
          <div className="lg:col-span-3 space-y-3.5">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#8C6205]">
              Core Services
            </div>
            <ul className="space-y-2 text-sm text-slate-600">
              {QUICK_SERVICES.map((srv) => (
                <li key={srv.label}>
                  <a
                    href={srv.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(srv.route);
                    }}
                    className="inline-flex items-center gap-1 hover:text-[#0A193B] transition-colors group"
                  >
                    <span>{srv.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[#B8860B] transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Direct Contact with Copy Feedback */}
          <div className="lg:col-span-3 space-y-3.5">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#8C6205]">
              Direct Contact
            </div>
            <div className="space-y-3 text-sm text-slate-700">
              {CONTACT_INFO.phones.map((num) => (
                <div key={num} className="flex items-center justify-between gap-2 bg-white border border-slate-200/80 rounded-lg px-3 py-2">
                  <a
                    href={`tel:${num}`}
                    className="inline-flex items-center gap-2 font-semibold tabular-nums text-[#0A193B] hover:text-[#8C6205]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#B8860B]" />
                    +91 {num}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(num)}
                    title="Copy phone number"
                    className="text-slate-400 hover:text-[#0A193B] cursor-pointer"
                  >
                    {copiedValue === num ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              ))}

              <div className="flex items-center justify-between gap-2 bg-white border border-slate-200/80 rounded-lg px-3 py-2">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#0A193B] hover:text-[#8C6205] truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-[#B8860B] shrink-0" />
                  <span className="truncate">{CONTACT_INFO.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_INFO.email)}
                  title="Copy email"
                  className="text-slate-400 hover:text-[#0A193B] cursor-pointer shrink-0"
                >
                  {copiedValue === CONTACT_INFO.email ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed pt-1">
                <MapPin className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Oversized Subtle Architectural Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none py-4 text-center font-extrabold text-5xl sm:text-7xl lg:text-[6.5rem] tracking-tighter leading-none text-[#0A193B]/[0.04]"
        >
          SM GROUP&apos;S
        </div>

        {/* Bottom Copyright & Back-to-Top Row */}
        <div className="pt-4 pb-16 sm:pb-2 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>© {new Date().getFullYear()} SM Group&apos;s. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <span className="hidden sm:inline font-medium text-slate-500">
              Construction • Interior • Agro &amp; Fencing • Shuttering
            </span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-200 px-3 py-1.5 font-semibold text-[#0A193B] hover:border-[#B8860B] transition-colors cursor-pointer"
            >
              Back to Top
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
