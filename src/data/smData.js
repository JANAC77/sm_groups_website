export const CONTACT_INFO = {
  companyName: "SM Group's",
  tagline: "Engineering Landmarks. Crafting Luxury Spaces.",
  phones: ["9585866700", "9159666800"],
  email: "smconstruction.info1@gmail.com",
  address:
    "Head Office — Site Visit & Consultation Across Tamil Nadu & South India (Exact Office Street Address Updating Soon)",
  whatsappPrimary: "919585866700",
};

export const HERO_METRICS = [
  { value: "4", label: "Integrated Verticals", sub: "Build • Interior • Agro • Shuttering" },
  { value: "24+", label: "Specialized Services", sub: "Turnkey Single-Point Execution" },
  { value: "3D BIM", label: "Design Before Build", sub: "Vastu & Structural Precision" },
  { value: "100%", label: "Transparent BOQ", sub: "Quality Material & Timely Handover" },
];

export const DIVISIONS = [
  {
    id: "construction",
    route: "/construction",
    name: "SM Construction",
    shortLabel: "Construction",
    badge: "01 / EPC & Turnkey Civil Contracting",
    headline: "Architectural Civil Engineering & Turnkey Contracting",
    pageSubtitle:
      "Complete end-to-end civil construction — from Vastu-compliant residential villas and commercial complexes to industrial plants, PEB steel structures, renovations, and skilled civil labour contracting.",
    description:
      "From Vastu-aligned residential villas and commercial complexes to Pre-Engineered Buildings (PEB), industrial plants, and skilled civil labour contracting — built with structural precision.",
    image: "/images/villa-luxury.jpg",
    secondaryImage: "/images/commercial-peb.jpg",
    accentColor: "#D4AF37",
    highlights: ["Residential, Commercial & Industrial", "PEB & Renovation Works", "Vastu & Civil Labour Works"],
    keyMetrics: [
      { label: "Structural Standard", value: "IS 456 & Seismic RCC" },
      { label: "Planning", value: "2D CAD + 3D Elevation + Vastu" },
      { label: "Execution Modes", value: "Turnkey Material / Labour Rate" },
      { label: "Steel & Concrete", value: "Fe550D TMT & M20/M25 Grade" },
    ],
    services: [
      {
        title: "Residential Construction",
        tag: "Villas, Duplex & Apartments",
        image: "/images/villa-luxury.jpg",
        detail:
          "Custom duplexes, luxury independent villas, and multi-storey apartments engineered with seismic-grade RCC framing and thermal-smart finishes.",
        specs: [
          "Complete soil testing, foundation engineering (isolated, combined, or pile) & plinth beam protection",
          "Anti-termite soil treatment, underground RCC sump, septic tank & rainwater harvesting setup",
          "Brickwork / AAC block masonry, double-coat waterproof plastering & weather-shield exterior painting",
          "Full electrical, plumbing, tiling, elevation cladding & compound wall turnkey handover",
        ],
        badges: ["G+1 / G+2 / G+3 Villas", "Fe550D Steel", "Turnkey or Labour"],
        idealFor: "Homeowners, plot owners, and residential villa developers",
      },
      {
        title: "Commercial Building",
        tag: "Showrooms, Offices & Plazas",
        image: "/images/srv-commercial.jpg",
        detail:
          "Multi-level commercial complexes, showrooms, corporate offices, and mixed-use retail plazas designed for high footfall and maximum ROI.",
        specs: [
          "Wide column-free floor plates engineered for showrooms, clinics, offices & retail outlets",
          "Stilt/basement parking layout optimization, heavy-load slab design & lift/staircase cores",
          "Modern ACP, structural glazing, toughened glass storefronts & rolling shutter portals",
          "Three-phase electrical load planning, fire-safety passages & commercial sanitation",
        ],
        badges: ["Mixed-Use Plazas", "Glazed Facades", "High-Load Slabs"],
        idealFor: "Business owners, retail brands, hospitals & commercial investors",
      },
      {
        title: "Industrial Construction",
        tag: "Factories, Godowns & Plants",
        image: "/images/srv-industrial.jpg",
        detail:
          "Heavy-load industrial flooring, manufacturing bays, logistics warehouses, and robust utility structures built to industrial safety codes.",
        specs: [
          "Heavy-duty Tremix / Vacuum Dewatered Flooring (VDF) with hardener & expansion joints for forklift traffic",
          "Machine foundations, crane gantry pedestals, loading/unloading docks & dock leveler pits",
          "High-clearance compound walls, security cabins, ETP/STP civil tanks & utility rooms",
          "Ventilated masonry walls, fire-tank reservoirs & heavy storm-water drainage lines",
        ],
        badges: ["VDF Industrial Floors", "Machine Foundations", "Heavy RCC"],
        idealFor: "Manufacturing units, cold storages, mills & logistics hubs",
      },
      {
        title: "Renovation Work",
        tag: "Retrofitting & Remodeling",
        image: "/images/srv-renovation.jpg",
        detail:
          "Complete structural strengthening, facade modernization, waterproofing, extensions, and interior-exterior restoration for existing properties.",
        specs: [
          "Structural column/beam jacketing, rebar anchoring & safe load-bearing wall modifications",
          "Additional floor extensions, terrace weatherproofing, chemical injection & damp-proof treatments",
          "Contemporary front elevation makeovers using cladding, louvres & glass railings",
          "Full plumbing, electrical rewiring, bathroom remodeling & flooring replacement",
        ],
        badges: ["Floor Extensions", "Waterproofing", "Elevation Makeover"],
        idealFor: "Old residential homes, heritage properties & commercial upgrades",
      },
      {
        title: "PEB Construction",
        tag: "Pre-Engineered Steel Buildings",
        image: "/images/commercial-peb.jpg",
        detail:
          "Rapid-erection Pre-Engineered Steel Buildings with wide clear spans, high-tensile portal frames, and insulated roofing systems.",
        specs: [
          "Precision-fabricated tapered I-beam primary frames with Z/C galvanized secondary purlins",
          "Clear unobstructed spans up to 30m+ without intermediate columns for maximum usable floor space",
          "Colour-coated Galvalume / PUF insulated sandwich roof & wall cladding panels",
          "Turbo roof ventilators, polycarbonate skylight strips, mezzanine steel decks & industrial sliding doors",
        ],
        badges: ["Wide Clear Spans", "PUF / Galvalume", "Fast Erection"],
        idealFor: "Warehouses, workshops, marriage halls, showrooms & sheds",
      },
      {
        title: "Vastu Consultant",
        tag: "Scientific Spatial Harmony",
        image: "/images/srv-vastu.jpg",
        detail:
          "Scientific Vastu-compliant plot orientation, room zoning, entrance placement, and structural alignment before construction begins.",
        specs: [
          "Detailed site direction check (North, East, South & West facing plots) & magnetic axis alignment",
          "Optimal zoning for Main Entrance, Kitchen (Agni), Master Bedroom (SW), Pooja (NE) & Staircase",
          "Borewell, underground water sump & septic tank placement strictly per Vastu norms",
          "Practical non-structural Vastu correction guidance for existing homes and commercial shops",
        ],
        badges: ["Plot Evaluation", "2D Vastu Plans", "Sump & Bore Zoning"],
        idealFor: "New home builders, commercial setups & renovation clients",
      },
      {
        title: "All Types of Civil Labour Contractor Works",
        tag: "Skilled Site Workforce",
        image: "/images/construction-rcc.jpg",
        detail:
          "Dedicated teams of masons, bar benders, shuttering carpenters, plasterers, and site supervisors for item-rate or sq.ft labour contracts.",
        specs: [
          "Experienced bar-bending teams executing BBS (Bar Bending Schedule) with zero steel wastage",
          "Skilled shuttering & centering crews for columns, beams, staircases & roof slabs",
          "Precision brick/block masonry, plumb-checked wall plastering, waterproofing & tile/granite laying",
          "Dedicated site supervisor ensuring daily progress, curing discipline & blueprint adherence",
        ],
        badges: ["Masons & Bar Benders", "Sq.Ft / Item Rate", "Supervised Crews"],
        idealFor: "Self-procurement owners, builders & subcontractors",
      },
      {
        title: "Our Completed Projects",
        tag: "Proven Delivery Track Record",
        image: "/images/hero-landmark.jpg",
        detail:
          "Explore our delivered residential villas, commercial complexes, PEB warehouses, and renovation landmarks built across the region.",
        specs: [
          "Emerald Crest Duplex Villa — 3,850 Sq.Ft G+1 Vastu residence delivered turnkey",
          "Apex Hub Commercial & PEB Complex — 18,000 Sq.Ft mixed commercial & steel span facility",
          "Blueprint-to-Build Turnkey Apartment Tower — Seismic RCC frame with full elevation finish",
          "On-site structural quality checks & transparent stage-by-stage client sign-offs",
        ],
        badges: ["Verified Builds", "On-Time Handover", "Client Approved"],
        idealFor: "Clients wanting live project references & site visits",
        isPortfolioLink: true,
      },
    ],
  },
  {
    id: "interior",
    route: "/interior",
    name: "SM Interior",
    shortLabel: "Interior",
    badge: "02 / Bespoke Living & Spatial Design",
    headline: "Luxury Interiors, Modular Craftsmanship & Architectural Lighting",
    pageSubtitle:
      "Complete interior design & turnkey execution — combining profile lighting, custom wardrobes, modular kitchens, false ceilings, PVC/CPVC work, wall decor, landscaping, and designer wallpaper.",
    description:
      "Transforming bare concrete shells into refined living and working environments — combining profile lighting, custom wardrobes, modular kitchens, false ceilings, and landscaping.",
    image: "/images/interior-luxury.jpg",
    secondaryImage: "/images/villa-luxury.jpg",
    accentColor: "#F3D06B",
    highlights: ["Profile Lights & False Ceiling", "Modular Kitchen & Wardrobes", "PVC/CPVC, Wall Decor & Landscaping"],
    keyMetrics: [
      { label: "Core Boards", value: "BWP Marine Ply & HDHMR" },
      { label: "Hardware", value: "Soft-Close Telescopic & Hydraulic" },
      { label: "Lighting", value: "Recessed LED Profile & Magnetic Track" },
      { label: "Warranty", value: "Moisture & Termite Resistant" },
    ],
    services: [
      {
        title: "All Types of Light & Profile Light",
        tag: "Architectural Lighting",
        image: "/images/srv-lighting.jpg",
        detail:
          "Recessed LED profile strips, magnetic track systems, warm cove lighting, pendant chandeliers, and ambient facade illumination.",
        specs: [
          "Concealed aluminum LED profile lights integrated into ceilings, wardrobes, walls & stair treads",
          "Architectural magnetic track lights, glare-free COB downlighters & adjustable spotlights",
          "Warm (3000K), Natural (4000K) & 3-in-1 tunable cove strip lighting with driver concealment",
          "Dining chandeliers, bedside pendant drops, mirror backlit halos & outdoor IP65 facade washers",
        ],
        badges: ["LED Profile Strips", "Magnetic Tracks", "Cove & Chandeliers"],
        idealFor: "Living rooms, bedrooms, showrooms & luxury facades",
      },
      {
        title: "Cupboard & Wardrobe",
        tag: "Custom Joinery & Closets",
        image: "/images/srv-wardrobe.jpg",
        detail:
          "Floor-to-ceiling sliding & hinged wardrobes, walk-in closets, loft storage, and soft-close marine-ply or HDHMR cabinetry.",
        specs: [
          "Built with 18mm BWP Marine Plywood, Action Tesa HDHMR, or waterproof WPC boards",
          "Space-saving sliding doors, frosted/tinted glass shutters with aluminum frames & hinged units",
          "Internal accessory fittings: pull-out trouser racks, jewelry organizers, sensor LED bars & safes",
          "Choice of Matte Acrylic, Gloss Laminate, Fluted Veneer, or PU spray finishes",
        ],
        badges: ["Sliding & Hinged", "BWP / HDHMR", "Sensor LED Inside"],
        idealFor: "Master suites, kids bedrooms, dressing rooms & lofts",
      },
      {
        title: "Modular Kitchen",
        tag: "Ergonomic Culinary Spaces",
        image: "/images/hero-interior.jpg",
        detail:
          "L-shaped, U-shaped, parallel, and island modular kitchens with quartz/granite countertops, soft-close hardware, and chimney integration.",
        specs: [
          "Ergonomic work-triangle planning for L-shape, U-shape, Parallel, Straight & Island kitchens",
          "Soft-close tandem drawers, tall pantry pull-outs, magic corners, oil pull-outs & cutlery trays",
          "BWP boiling-water-proof carcass with granite/quartz dado & seamless under-cabinet profile light",
          "Integrated spaces for built-in hob, auto-clean chimney, microwave, oven & dishwasher",
        ],
        badges: ["L / U / Island Layouts", "Soft-Close Tandem", "Waterproof Carcass"],
        idealFor: "Modern villas, apartments & open-plan dining spaces",
      },
      {
        title: "False Ceiling",
        tag: "Gypsum, POP & Wooden",
        image: "/images/srv-ceiling.jpg",
        detail:
          "Multi-layered gypsum, POP, grid, and timber-slat false ceilings engineered for acoustic comfort and concealed linear light channels.",
        specs: [
          "Saint-Gobain Gyproc 12.5mm moisture/fire-grade boards on heavy GI perimeter & ceiling channels",
          "Peripheral cove ceilings, floating island drops, step trays & recessed curtain pelmet boxes",
          "WPC timber-batten accent ceilings and acoustic mineral-fiber 2x2 grid ceilings for offices",
          "Precision routing for recessed profile lights, concealed AC ducts & ceiling fan reinforcement",
        ],
        badges: ["Gyproc Gypsum", "Cove & Pelmet", "Acoustic Grids"],
        idealFor: "Halls, bedrooms, home theaters & corporate offices",
      },
      {
        title: "PVC & CPVC Interior Work",
        tag: "Waterproof & Concealed Piping",
        image: "/images/srv-pvc-cpvc.jpg",
        detail:
          "Termite-proof, waterproof PVC wall/ceiling panels, fluted louvers, and precision concealed CPVC/UPVC plumbing installations.",
        specs: [
          "100% waterproof, zero-maintenance PVC wall cladding, marble-look UV sheets & ceiling panels",
          "Heavy-duty PVC interior doors & bathroom loft shutters resistant to humidity and warping",
          "Concealed CPVC hot & cold water plumbing lines with pressure-tested elbow/tee manifolds",
          "Ideal for damp-prone walls, utility areas, rental apartments & fast commercial makeovers",
        ],
        badges: ["100% Waterproof", "UV Marble & Louvers", "CPVC Plumbing"],
        idealFor: "Bathrooms, utility zones, damp walls & commercial cabins",
      },
      {
        title: "Wall Decor",
        tag: "3D Panels, Flutes & TV Units",
        image: "/images/srv-wall-decor.jpg",
        detail:
          "3D textured panels, fluted wood accents, CNC-cut jali partitions, bookmatched stone cladding, and metallic brass inlays.",
        specs: [
          "Custom floating TV console walls with fluted WPC/charcoal louvers & backlit stone panels",
          "CNC-routed MDF, WPC, or metal jali dividers for pooja rooms and living-dining separation",
          "Bookmatched marble/porcelain slab walls accented with brushed gold/brass T-profiles",
          "3D geometric PU/gypsum wall tiles, acoustic felt slats & bespoke foyer console mirrors",
        ],
        badges: ["Fluted Louvers", "CNC Jali Partitions", "Brass Inlays"],
        idealFor: "TV feature walls, foyers, pooja units & reception lobbies",
      },
      {
        title: "Landscaping",
        tag: "Gardens, Terraces & Courtyards",
        image: "/images/srv-landscaping.jpg",
        detail:
          "Courtyard gardens, terrace lawns, vertical green walls, natural stone pathways, pergolas, and ambient exterior water features.",
        specs: [
          "Natural Mexican/Korean lawn grass laying with proper drainage, geotextile mat & topsoil prep",
          "Vertical green wall planters (live or UV-stabilized artificial) with drip irrigation lines",
          "Natural stone stepping pavers, pebble beds, wooden/MS pergola gazebos & sit-out decks",
          "Zen water fountains, koi pond civil basins & weatherproof IP65 garden spike/bollard lighting",
        ],
        badges: ["Terrace Gardens", "Vertical Green Walls", "Pergolas & Water"],
        idealFor: "Villa setbacks, open terraces, courtyards & farmhouses",
      },
      {
        title: "Wallpaper",
        tag: "Imported & 3D Murals",
        image: "/images/srv-wallpaper.jpg",
        detail:
          "Imported vinyl, linen-textured, 3D custom mural, and acoustic designer wallpapers installed with seamless edge alignment.",
        specs: [
          "Wide catalogue of Korean, European & German non-woven vinyl and fabric-textured rolls",
          "Custom-printed 3D wall murals sized to exact wall dimensions for bedrooms & kids rooms",
          "Washable, fade-resistant & moisture-tolerant finishes with anti-fungal primer wall prep",
          "Bubble-free laser-leveled installation with invisible seam matching",
        ],
        badges: ["Vinyl & Linen", "Custom 3D Murals", "Seamless Install"],
        idealFor: "Bedrooms, dining accents, office cabins & boutique stores",
      },
    ],
  },
  {
    id: "agro",
    route: "/agro-fencing",
    name: "SM Agro & Fencing",
    shortLabel: "Agro & Fencing",
    badge: "03 / Perimeter & Agricultural Security",
    headline: "High-Tensile Fencing & Agro Boundary Protection",
    pageSubtitle:
      "End-to-end supply and erection of Chain Link, Barbed Wire, and Weld Mesh fencing on precast RCC or MS steel posts for farmlands, residential plots, solar farms, and industrial estates.",
    description:
      "Durable, weather-resistant perimeter solutions engineered for farmlands, residential layouts, industrial plots, and commercial estates with clean RCC post installation.",
    image: "/images/agro-fencing.jpg",
    secondaryImage: "/images/agro-fencing.jpg",
    accentColor: "#16A34A",
    highlights: ["Galvanized Chain Link", "High-Tensile Barbed Wire", "Heavy-Gauge Weld Mesh"],
    keyMetrics: [
      { label: "Wire Coating", value: "Hot-Dip GI & Green PVC" },
      { label: "Post Options", value: "Precast RCC / MS Angle / GI Pipe" },
      { label: "Fence Heights", value: "4 ft • 5 ft • 6 ft • 7 ft • 8 ft" },
      { label: "Service Scope", value: "Material Supply + Full Erection" },
    ],
    services: [
      {
        title: "Chain Link Fencing",
        tag: "GI & PVC Coated Mesh",
        image: "/images/agro-fencing.jpg",
        detail:
          "Uniform diamond-weave galvanized and green PVC-coated chain link meshes mounted on heavy-duty RCC or MS angle posts for plots and farms.",
        specs: [
          "Available in standard 2\"x2\", 2.5\"x2.5\", and 3\"x3\" diamond mesh openings",
          "Wire thickness options in 8 Gauge, 10 Gauge, and 12 Gauge (Hot-Dip GI or UV Green PVC coated)",
          "Heights customizable from 4 ft to 8 ft with 3-row tensioned GI line wires & binding wires",
          "Erected on 6ft–10ft precast RCC poles or painted MS angle posts grouted in 1:2:4 PCC concrete",
        ],
        badges: ["8G / 10G / 12G Wire", "GI & Green PVC", "RCC / MS Posts"],
        idealFor: "Farmlands, DTCP/residential plot layouts, schools & resorts",
      },
      {
        title: "Barbed Wire Fencing",
        tag: "High-Tensile Security",
        image: "/images/srv-barbed-wire.jpg",
        detail:
          "High-tensile double-strand twisted barbed wire with razor-sharp 4-point barbs for agricultural boundaries, estates, and industrial yards.",
        specs: [
          "Heavy-duty 12x12 and 14x14 gauge double-strand twisted GI barbed wire with 3\"–4\" barb spacing",
          "Installed in 5-line, 7-line, or 9-line horizontal configurations plus X-pattern cross-bracing",
          "Cranked Y-arm or L-arm top extensions mounted above compound walls or chain link fences",
          "Corner & intermediate diagonal stay supports every 10th pole for permanent wire tension",
        ],
        badges: ["12x12 / 14x14 Gauge", "5 / 7 / 9 Line", "Y-Arm Extensions"],
        idealFor: "Agricultural estates, orchards, industrial yards & solar parks",
      },
      {
        title: "Weld Mesh",
        tag: "Rigid Welded Wire Panels",
        image: "/images/hero-agro.jpg",
        detail:
          "Precision electro-welded wire mesh rolls and rigid panels ideal for poultry farms, compound enclosures, tree guards, and security cages.",
        specs: [
          "Precision spot-welded square & rectangular grids (1\"x1\", 1\"x2\", 2\"x2\", 1\"x3\" apertures)",
          "Heavy 10G to 14G galvanized steel wire that resists sagging, cutting, and animal push-through",
          "Supplied as continuous heavy rolls or welded onto MS square-tube frames for modular gates & panels",
          "Rust-resistant zinc coating suited for coastal, monsoon, and high-humidity farm climates",
        ],
        badges: ["Electro-Welded Grid", "10G–14G Heavy", "Anti-Sag Panels"],
        idealFor: "Poultry & goat farms, nurseries, tree guards & security cages",
      },
    ],
  },
  {
    id: "shuttering",
    route: "/shuttering",
    name: "SM Shuttering",
    shortLabel: "Shuttering & Rentals",
    badge: "04 / Formwork & Civil Machinery",
    headline: "Precision Shuttering Formwork, Scaffolding & Machinery Rentals",
    pageSubtitle:
      "Reliable steel column shuttering (4 ft, 7 ft, 8 ft), roof slab centering, telescopic span jacks, Cuplock/H-frame scaffolding, and civil machinery rentals supplied directly to your site.",
    description:
      "Reliable steel formwork systems and well-maintained civil construction machinery supplied on schedule so your RCC casting and site operations never slow down.",
    image: "/images/shuttering-site.jpg",
    secondaryImage: "/images/construction-rcc.jpg",
    accentColor: "#0284C7",
    highlights: ["Column Shutter (4 ft, 7 ft, 8 ft)", "Roof Shutter & Span Jacks", "Scaffolding & Civil Machinery"],
    keyMetrics: [
      { label: "Column Heights", value: "4 ft • 7 ft • 8 ft Steel Boxes" },
      { label: "Slab Formwork", value: "MS Centering Plates & Spans" },
      { label: "Scaffolding", value: "Cuplock & H-Frame Systems" },
      { label: "Rental Flexibility", value: "Daily • Weekly • Monthly Dispatch" },
    ],
    services: [
      {
        title: "All Types of Column Shutter (4 ft, 7 ft, 8 ft)",
        tag: "4 ft • 7 ft • 8 ft Steel Boxes",
        image: "/images/hero-shuttering.jpg",
        detail:
          "Heavy-gauge MS steel column shuttering boxes in standard 4 ft, 7 ft, and 8 ft heights with tie-rods and clamps for plumb, leak-free RCC columns.",
        specs: [
          "Standard modular column shuttering heights: 4 ft (foundation/neck), 7 ft, and 8 ft (full floor)",
          "Available in all common column sizes: 9\"x9\", 9\"x12\", 9\"x15\", 9\"x18\", 12\"x12\", 12\"x18\", 12\"x24\"",
          "10-gauge / 12-gauge MS sheet face reinforced with heavy angle framing to prevent concrete bulging",
          "Supplied complete with MS shikanja clamps, tie-rods, wing nuts, and corner angle pins",
        ],
        badges: ["4 ft / 7 ft / 8 ft", "All Column Sizes", "Clamps & Tie-Rods"],
        idealFor: "Residential G+3 builds, commercial complexes & industrial columns",
      },
      {
        title: "Roof Shutter",
        tag: "MS Slab Centering Plates",
        image: "/images/srv-roof-shutter.jpg",
        detail:
          "Precision-leveled MS centering sheets, channel supports, and beam bottom plates ensuring smooth concrete slab soffits without honeycombing.",
        specs: [
          "Standard 3'x2' and 3'x1.5' heavy MS centering plates with stiffener ribs for zero deflection",
          "Beam-bottom and beam-side shuttering plates with adjustable clamp brackets",
          "Tight butt-joint edge alignment minimizing cement slurry leakage during vibrator compaction",
          "Cleanly oiled and inspected plates dispatched ready for immediate slab laying",
        ],
        badges: ["3'x2' Centering Plates", "Beam Formwork", "Zero Slurry Leak"],
        idealFor: "Roof slabs, lintels, sunshades & cantilever balconies",
      },
      {
        title: "Span & Jack (Span Jockey)",
        tag: "Telescopic Spans & Acrow Props",
        image: "/images/shuttering-site.jpg",
        detail:
          "Adjustable heavy-load telescopic steel spans and vertical acrow props/jacks engineered for safe slab, beam, and cantilever shoring.",
        specs: [
          "Telescopic steel spans (inner + outer lattice beam) adjusting smoothly from 2.35 m to 4.20 m",
          "Heavy-duty Acrow telescopic steel jacks / props (2m–4m) with high-load threaded collars",
          "Eliminates timber/casuarina balli waste, speeds up floor leveling, and increases site safety",
          "Includes U-head jacks, base plates, and stirrup heads for heavy beam & slab soffit support",
        ],
        badges: ["Telescopic Spans", "Acrow Steel Jacks", "High Load Capacity"],
        idealFor: "High-ceiling halls, commercial slabs & multi-storey RCC frames",
      },
      {
        title: "Scaffolding Work Material",
        tag: "Cuplock & H-Frame Systems",
        image: "/images/construction-rcc.jpg",
        detail:
          "Certified H-frame and Cuplock scaffolding systems, ledger pipes, swivel couplers, base jacks, and non-slip steel walk planks.",
        specs: [
          "Modular Cuplock vertical standards (1.5m–3m) & horizontal ledgers (1.0m–2.5m) for rapid locking",
          "Rigid H-frame scaffolding sets with cross-bracing pins for exterior plastering & painting",
          "Heavy-duty 40mm NB MS scaffolding pipes with fixed & swivel forged couplers",
          "Perforated anti-skid steel catwalk planks (jali), adjustable base jacks & caster wheels",
        ],
        badges: ["Cuplock & H-Frame", "Pipes & Couplers", "Steel Walk Planks"],
        idealFor: "Exterior plastering, elevation cladding, painting & PEB work",
      },
      {
        title: "All Civil Machinery Rental",
        tag: "Site Equipment On Rent",
        image: "/images/srv-industrial.jpg",
        detail:
          "Concrete mixers, needle vibrators, bar bending & cutting machines, earth rammers, dewatering pumps, and material hoists on flexible rent.",
        specs: [
          "Concrete Mixers (10/7 CFT tilting drum & diesel/electric models) for uninterrupted concreting",
          "High-frequency Concrete Needle Vibrators (40mm/60mm needles) & screed vibrators",
          "Electric Bar Cutting & Bar Bending machines (up to 32mm rebar) for high-speed BBS output",
          "Earth Compactors / Plate Rammers, Dewatering Pumps, Concrete Breakers & Material Hoists",
        ],
        badges: ["Concrete Mixers", "Vibrators & Cutters", "Hoists & Compactors"],
        idealFor: "Active construction sites, road/drainage contractors & builders",
      },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Site Appraisal & Vastu",
    subtitle: "Discover & Plan",
    desc: "Plot contour study, soil check, Vastu zoning, and requirement mapping across construction, interiors, or fencing.",
  },
  {
    step: "02",
    title: "3D Design & Itemized BOQ",
    subtitle: "Visualize Before Build",
    desc: "2D CAD layouts, photorealistic 3D architectural renders, lighting plans, and transparent line-by-line cost estimates.",
  },
  {
    step: "03",
    title: "RCC, Shuttering & Build",
    subtitle: "Engineered Execution",
    desc: "Column & roof shuttering (4 ft / 7 ft / 8 ft), span jacks, PEB erection, and quality-monitored civil labour execution.",
  },
  {
    step: "04",
    title: "Interiors & Key Handover",
    subtitle: "Precision Finishing",
    desc: "False ceiling, profile lighting, modular kitchen, wardrobes, landscaping, and thorough quality inspection before handover.",
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: "Emerald Crest Duplex Villa",
    category: "Residential",
    division: "SM Construction & Interior",
    specs: "3,850 Sq.Ft • G+1 Vastu Villa • Turnkey",
    image: "/images/villa-luxury.jpg",
    summary:
      "Complete turnkey duplex residence featuring cantilevered glass balconies, architectural gold cove lighting, modular kitchen, and landscaped courtyard.",
  },
  {
    id: 2,
    title: "Apex Hub Commercial & PEB Complex",
    category: "Commercial & PEB",
    division: "SM Construction",
    specs: "18,000 Sq.Ft • PEB Steel + Curtain Glass",
    image: "/images/commercial-peb.jpg",
    summary:
      "Dual-zone commercial showroom and wide-span Pre-Engineered Building warehouse engineered with heavy-load industrial slab flooring.",
  },
  {
    id: 3,
    title: "Aurelia Residence Interior Suite",
    category: "Interiors",
    division: "SM Interior",
    specs: "4 BHK Luxury Interior • Profile Lights & Modular",
    image: "/images/interior-luxury.jpg",
    summary:
      "Custom walnut & charcoal modular kitchen, stepped false ceiling with warm LED profile strips, fluted wardrobes, and bookmatched marble wall decor.",
  },
  {
    id: 4,
    title: "Greenbelt Estate Agro Fencing",
    category: "Agro & Fencing",
    division: "SM Agro & Fencing",
    specs: "12 Acres • Chain Link + Barbed Wire",
    image: "/images/agro-fencing.jpg",
    summary:
      "Full perimeter security using heavy-gauge GI chain link mesh, 5-strand barbed wire topping, and precast RCC anchor posts.",
  },
  {
    id: 5,
    title: "Skyline Plaza RCC Formwork Supply",
    category: "Shuttering",
    division: "SM Shuttering",
    specs: "G+4 Commercial • 4ft/7ft/8ft Column & Span Jacks",
    image: "/images/shuttering-site.jpg",
    summary:
      "End-to-end shuttering and civil machinery deployment including 8 ft column boxes, telescopic spans, cuplock scaffolding, and concrete vibrators.",
  },
  {
    id: 6,
    title: "Blueprint-to-Build Turnkey Tower",
    category: "Residential",
    division: "SM Construction",
    specs: "3D BIM Planned • Seismic RCC Frame",
    image: "/images/construction-rcc.jpg",
    summary:
      "Multi-storey residential apartment complex delivered from 3D structural modeling and precision formwork through final facade elevation.",
  },
];
