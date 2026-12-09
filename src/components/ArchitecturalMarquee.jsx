const MARQUEE_ITEMS = [
  'Residential Villas & Duplexes',
  'Commercial Complexes',
  'PEB Steel Buildings',
  'Vastu Consultancy',
  'Modular Kitchens & Wardrobes',
  'Profile Lights & False Ceilings',
  'Chain Link & Weld Mesh Fencing',
  '4 ft / 7 ft / 8 ft Column Shuttering',
  'Span Jacks & Scaffolding',
  'Civil Machinery Rentals',
];

export default function ArchitecturalMarquee() {
  return (
    <div className="marquee-wrapper relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFD] py-4 select-none">
      {/* Soft edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#F8FAFD] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#F8FAFD] to-transparent z-10" />

      <div className="animate-marquee items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-8 pr-8">
            {MARQUEE_ITEMS.map((item) => (
              <div key={`${dup}-${item}`} className="flex items-center gap-8 whitespace-nowrap">
                <span className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#0A193B]/80">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#B8860B]" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

