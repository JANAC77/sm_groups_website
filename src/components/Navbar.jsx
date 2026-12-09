import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Phone,
  ArrowUpRight,
  Mail,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/smData';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Construction', path: '/construction' },
  { label: 'Interior', path: '/interior' },
  { label: 'Agro & Fencing', path: '/agro-fencing' },
  { label: 'Shuttering', path: '/shuttering' },
  { label: 'Projects', path: '/#projects', sectionId: 'projects' },
  { label: 'Contact', path: '#contact', sectionId: 'contact' },
];

export default function Navbar({ currentPath = '/', onNavigate, onQuoteClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPath]);

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    setMobileOpen(false);

    if (link.sectionId === 'contact') {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (link.sectionId === 'projects') {
      if (currentPath !== '/') {
        onNavigate('/');
        setTimeout(() => {
          const el = document.getElementById('projects');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        const el = document.getElementById('projects');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    onNavigate(link.path);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Slim Executive Top Info Strip */}
      <div
        className={`hidden md:block bg-[#0A193B] text-white/85 transition-all duration-300 overflow-hidden ${
          scrolled ? 'h-0 opacity-0' : 'h-8 opacity-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between text-[11px] font-medium">
          <div className="tracking-[0.14em] uppercase text-[#E4BE5A]">
            SM Group&apos;s • Design • Build • Interior • Agro Fencing • Shuttering
          </div>
          <div className="flex items-center gap-5 tabular-nums">
            <a href={`mailto:${CONTACT_INFO.email}`} className="inline-flex items-center gap-1.5 hover:text-[#E4BE5A] transition-colors">
              <Mail className="w-3 h-3 text-[#E4BE5A]" />
              {CONTACT_INFO.email}
            </a>
            <span className="text-white/25">|</span>
            <a href={`tel:${CONTACT_INFO.phones[0]}`} className="inline-flex items-center gap-1.5 hover:text-[#E4BE5A] transition-colors">
              <Phone className="w-3 h-3 text-[#E4BE5A]" />
              +91 {CONTACT_INFO.phones[0]} / {CONTACT_INFO.phones[1]}
            </a>
          </div>
        </div>
      </div>

      {/* Main Frosted Glass Navigation Bar */}
      <div
        className={`relative transition-all duration-300 ${
          scrolled
            ? 'bg-white/96 backdrop-blur-xl border-b border-slate-200 shadow-[0_10px_30px_rgba(10,25,59,0.07)]'
            : 'bg-white/94 backdrop-blur-md border-b border-slate-200/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, { path: '/' })}
            className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
          >
            <img
              src="/sm-logo.png"
              alt="SM Group's Logo"
              className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div className="border-l border-slate-200 pl-2.5 sm:pl-3 leading-tight">
              <div className="font-bold text-sm sm:text-[16px] tracking-tight text-[#0A193B]">
                SM <span className="text-gold-gradient">GROUP&apos;S</span>
              </div>
              <div className="hidden sm:block text-[10px] font-medium tracking-[0.14em] uppercase text-slate-500 mt-0.5">
                EPC &amp; Turnkey Solutions
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = !link.sectionId && currentPath === link.path;
              return (
                <a
                  key={link.label}
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`relative whitespace-nowrap px-3.5 py-2 text-[13.5px] font-semibold transition-colors rounded-lg ${
                    active
                      ? 'text-[#0A193B] bg-[#F4F6FA]'
                      : 'text-slate-600 hover:text-[#0A193B] hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] rounded-full bg-[#B8860B]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Executive CTA */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <a
              href={`tel:${CONTACT_INFO.phones[0]}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold tabular-nums text-[#0A193B] hover:border-[#B8860B] hover:text-[#8C6205] transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-[#B8860B]" />
              +91 {CONTACT_INFO.phones[0]}
            </a>
            <button
              onClick={onQuoteClick}
              className="btn-shimmer inline-flex items-center gap-1.5 rounded-lg bg-[#0A193B] px-4 py-2.5 text-[13px] font-semibold text-white shadow-sm hover:bg-[#132A5E] active:scale-[0.98] transition-all cursor-pointer"
            >
              Get Quote
              <ArrowUpRight className="w-3.5 h-3.5 text-[#E4BE5A]" />
            </button>
          </div>

          {/* Mobile Quick Call + Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={`tel:${CONTACT_INFO.phones[0]}`}
              aria-label="Call SM Group's"
              className="md:hidden p-2 rounded-lg border border-slate-200 bg-white text-[#0A193B]"
            >
              <Phone className="w-4 h-4 text-[#B8860B]" />
            </a>
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="p-2 rounded-lg border border-slate-200 bg-white text-[#0A193B]"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Dynamic Scroll Reading Progress Hairline */}
        <div className="h-[2px] w-full bg-transparent overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#0A193B] via-[#B8860B] to-[#E4BE5A] transition-all duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-5 space-y-1.5 shadow-xl animate-dropdown-in max-h-[calc(100dvh-4rem)] overflow-y-auto">
          {NAV_LINKS.map((link) => {
            const active = !link.sectionId && currentPath === link.path;
            return (
              <a
                key={link.label}
                href={link.path}
                onClick={(e) => handleLinkClick(e, link)}
                className={`block py-2.5 px-3.5 rounded-lg text-sm font-semibold ${
                  active
                    ? 'bg-[#F4F6FA] text-[#0A193B] border-l-2 border-[#B8860B]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#0A193B]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-3 mt-2 border-t border-slate-200 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {CONTACT_INFO.phones.map((num) => (
                <a
                  key={num}
                  href={`tel:${num}`}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 py-2 text-xs font-semibold tabular-nums text-[#0A193B]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B8860B]" />
                  {num}
                </a>
              ))}
            </div>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 py-2 text-xs font-medium text-slate-700"
            >
              <Mail className="w-3.5 h-3.5 text-[#B8860B]" />
              {CONTACT_INFO.email}
            </a>
            <button
              onClick={() => {
                setMobileOpen(false);
                onQuoteClick();
              }}
              className="w-full rounded-lg bg-[#0A193B] py-3 text-sm font-semibold text-white"
            >
              Request Free Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
