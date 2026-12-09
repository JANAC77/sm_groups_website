import { useEffect, useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageSquare, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO, DIVISIONS } from '../data/smData';
import RevealOnScroll from './RevealOnScroll';

export default function ContactSection({ prefilledInquiry }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    division: 'SM Construction',
    service: 'Residential Construction',
    area: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledInquiry?.division) {
      setForm((prev) => ({
        ...prev,
        division: prefilledInquiry.division,
        service: prefilledInquiry.service || prev.service,
      }));
    }
  }, [prefilledInquiry]);

  const activeDivisionObj =
    DIVISIONS.find((d) => d.name === form.division || form.division.includes(d.shortLabel)) || DIVISIONS[0];

  const buildMessageBody = () => {
    return [
      `Hello SM Group's Team,`,
      `Name: ${form.name || 'Client'}`,
      `Phone: ${form.phone || 'Not provided'}`,
      `Division: ${form.division}`,
      `Service Needed: ${form.service}`,
      `Plot / Requirement Size: ${form.area || 'To be discussed'}`,
      `Details: ${form.notes || 'Please schedule a site visit / estimate.'}`,
    ].join('\n');
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`SM Group's Quote Request - ${form.division} (${form.service})`);
    const body = encodeURIComponent(buildMessageBody());
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(buildMessageBody());
    window.open(`https://wa.me/${CONTACT_INFO.whatsappPrimary}?text=${text}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-20 lg:py-28 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Direct Contact Info */}
          <RevealOnScroll direction="left" className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-3 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#8C6205] font-semibold mb-3">
                <span className="h-4 w-0.5 bg-[#B8860B]" />
                Start Your Project
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A193B]">
                Connect With <span className="text-gold-animated">SM Group&apos;s</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Need turnkey construction, modular interiors, agro perimeter fencing, or column &amp; roof shuttering
                supply? Reach out directly by phone, email, or WhatsApp for a fast site consultation.
              </p>
            </div>

            <div className="space-y-4">
              {/* Contact Numbers */}
              <div className="glass-panel gold-border-glow rounded-2xl p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FDF8EA] border border-[#C89B2B]/35 flex items-center justify-center text-[#9E7210] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono-tech uppercase tracking-wider text-slate-500">
                    Contact Numbers
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-3">
                    {CONTACT_INFO.phones.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num}`}
                        className="font-mono-tech text-base sm:text-lg font-bold text-[#0A193B] hover:text-[#9E7210] transition-colors"
                      >
                        +91 {num}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="glass-panel gold-border-glow rounded-2xl p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FDF8EA] border border-[#C89B2B]/35 flex items-center justify-center text-[#9E7210] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono-tech uppercase tracking-wider text-slate-500">
                    Official Email
                  </div>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="mt-1 block font-mono-tech text-sm sm:text-base font-bold text-[#0A193B] hover:text-[#9E7210] break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="glass-panel gold-border-glow rounded-2xl p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FDF8EA] border border-[#C89B2B]/35 flex items-center justify-center text-[#9E7210] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono-tech uppercase tracking-wider text-slate-500">
                    Office Address
                  </div>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {CONTACT_INFO.address}
                  </p>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right Interactive Quote Builder */}
          <RevealOnScroll direction="right" delay={100} className="lg:col-span-7">
            <form
              onSubmit={handleEmailSubmit}
              className="glass-panel gold-border-glow rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                  <h3 className="font-display font-bold text-2xl text-[#0A193B]">
                    Instant Project &amp; Rental Inquiry
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Pre-fills your inquiry for direct Email or WhatsApp dispatch
                  </p>
                </div>
                {submitted && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Ready
                  </span>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono-tech uppercase text-slate-600 mb-1.5 font-semibold">
                    Your Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-[#0A193B] placeholder:text-slate-400 focus:outline-none focus:border-[#C89B2B] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono-tech uppercase text-slate-600 mb-1.5 font-semibold">
                    Phone / WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-[#0A193B] placeholder:text-slate-400 focus:outline-none focus:border-[#C89B2B] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono-tech uppercase text-slate-600 mb-1.5 font-semibold">
                    Division
                  </label>
                  <select
                    value={form.division}
                    onChange={(e) => {
                      const nextDiv = DIVISIONS.find((d) => d.name === e.target.value) || DIVISIONS[0];
                      setForm({
                        ...form,
                        division: nextDiv.name,
                        service: nextDiv.services[0].title,
                      });
                    }}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-[#0A193B] focus:outline-none focus:border-[#C89B2B] focus:bg-white"
                  >
                    {DIVISIONS.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono-tech uppercase text-slate-600 mb-1.5 font-semibold">
                    Specific Service
                  </label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-[#0A193B] focus:outline-none focus:border-[#C89B2B] focus:bg-white"
                  >
                    {activeDivisionObj.services.map((s) => (
                      <option key={s.title} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono-tech uppercase text-slate-600 mb-1.5 font-semibold">
                  Plot Area / Fencing Length / Shuttering Quantity
                </label>
                <input
                  type="text"
                  value={form.area}
                  onChange={(e) => setForm({ ...form, area: e.target.value })}
                  placeholder="e.g., 2,400 Sq.Ft G+1 Villa / 5 Acres Chain Link / 8ft Column Shuttering"
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-[#0A193B] placeholder:text-slate-400 focus:outline-none focus:border-[#C89B2B] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech uppercase text-slate-600 mb-1.5 font-semibold">
                  Project Location &amp; Notes
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Share site location, timeline, or Vastu / interior preferences..."
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-[#0A193B] placeholder:text-slate-400 focus:outline-none focus:border-[#C89B2B] focus:bg-white"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="btn-shimmer flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0A193B] to-[#16316B] border border-[#C89B2B]/50 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0A193B]/20 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#F3D06B]" />
                  Send via Email
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-50 px-6 py-3.5 text-sm font-bold text-emerald-700 hover:bg-emerald-100 transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  Send via WhatsApp
                </button>
              </div>
            </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
