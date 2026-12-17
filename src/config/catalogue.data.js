/**
 * NIRMAX METAL INDUSTRIES — INDUSTRIAL PRODUCT CATALOGUE DATA ARCHITECTURE
 * 
 * Strict Multi-Dimensional Hierarchy:
 * Material -> Product Category -> Product Description Page -> Grade Detail Page & Type Detail Page
 * 
 * Configurable Families:
 * - Flanges: showGrades = true, showTypes = true
 * - Fasteners: showGrades = true, showTypes = true
 * - Forged Fittings: showGrades = true, showTypes = true
 * - Pipes & Tubes, Sheets, Rods, etc.: showGrades = true, showTypes = false
 */

// Dynamically glob all asset images so Vite bundles them with hashed production URLs
const assetImages = import.meta.glob('/src/assets/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
});

/**
 * Safely resolves asset paths from the globbed asset dictionary
 */
export const resolveCatalogueAsset = (partialPath) => {
  if (!partialPath) return '';
  const normalized = partialPath.replace(/\\/g, '/').toLowerCase();
  
  // Exact suffix match (normalizing backslashes for cross-platform compatibility)
  for (const key of Object.keys(assetImages)) {
    const normKey = key.replace(/\\/g, '/').toLowerCase();
    if (normKey.endsWith(normalized)) {
      return assetImages[key];
    }
  }

  // Path containment match
  for (const key of Object.keys(assetImages)) {
    const normKey = key.replace(/\\/g, '/').toLowerCase();
    if (normKey.includes(normalized)) {
      return assetImages[key];
    }
  }

  // Substring match ONLY if no specific directory path was provided
  if (!normalized.includes('/')) {
    const fileName = normalized;
    for (const key of Object.keys(assetImages)) {
      const normKey = key.replace(/\\/g, '/').toLowerCase();
      if (normKey.includes(fileName)) {
        return assetImages[key];
      }
    }
  }
  return '';
};

// ============================================================================
// 1. MATERIALS INVENTORY (Persistent Left Sidebar Root)
// ============================================================================
export const MATERIALS = [
  {
    id: 'stainless-steel',
    slug: 'stainless-steel',
    name: 'Stainless Steel',
    shortName: 'SS',
    badge: 'Austenitic & Ferritic',
    description: 'High corrosion resistance, superior mechanical ductility, and hygienic surface finish across 300 & 400 series alloys.',
    popularGrades: ['304', '304L', '316', '316L', '321', '347', '310S', '904L'],
  },
  {
    id: 'carbon-steel',
    slug: 'carbon-steel',
    name: 'Carbon Steel',
    shortName: 'CS',
    badge: 'High Tensile Structural',
    description: 'Heavy duty pressure containment, structural load capacity, and cryogenic/ambient service compliance.',
    popularGrades: ['A105', 'A350 LF2', 'A106 Gr. B', 'A234 WPB', 'A694 F52', 'A193 B7'],
  },
  {
    id: 'copper-alloys',
    slug: 'copper-alloys',
    aliases: ['copper'],
    name: 'Copper',
    shortName: 'Copper',
    badge: 'Antifouling Marine',
    description: 'Excellent thermal conductivity, natural biofouling resistance, and durability in marine seawater cooling circuits.',
    popularGrades: ['Cu-Ni 90/10 (C70600)', 'Cu-Ni 70/30 (C71500)', 'Naval Brass', 'Pure Copper C11000'],
  },
  {
    id: 'duplex-super-duplex',
    slug: 'duplex-super-duplex',
    aliases: ['duplex', 'super-duplex', 'duplex-stainless-steel', 'super-duplex-stainless-steel', 'dss', 'sdss'],
    name: 'Duplex & Super Duplex',
    shortName: 'DSS / SDSS',
    badge: 'PREN > 42 Marine Resistant',
    description: 'Austenitic-ferritic microstructure combining twice the yield strength of 316 with superior chloride pitting resistance.',
    popularGrades: ['UNS S31803', 'UNS S32205 (F51)', 'UNS S32750 (2507)', 'UNS S32760 (F55)'],
  },
  {
    id: 'alloy-steel',
    slug: 'alloy-steel',
    name: 'Alloy Steel',
    shortName: 'AS',
    badge: 'Chrome-Moly Elevated Temp',
    description: 'High temperature creep strength, oxidation resistance, and thermal fatigue resistance for power & refinery lines.',
    popularGrades: ['F11', 'F22', 'F5', 'F9', 'F91', 'P11', 'P22', 'P91'],
  },
  {
    id: 'nickel-alloys',
    slug: 'nickel-alloys',
    aliases: ['nickel-alloy'],
    name: 'Nickel Alloy',
    shortName: 'Nickel Alloy',
    badge: 'Severe Chemical Service',
    description: 'Outstanding resistance to hot organic and inorganic acids, stress-corrosion cracking, and high-temperature oxidation.',
    popularGrades: ['Inconel 625', 'Inconel 718', 'Monel 400', 'Hastelloy C276', 'Incoloy 825'],
  },
  {
    id: 'monel',
    slug: 'monel',
    name: 'Monel',
    shortName: 'Monel',
    badge: 'Marine & HF Acid Specialist',
    description: 'Solid solution nickel-copper alloy with exceptional resistance to rapidly flowing seawater, hydrofluoric acid, and stress corrosion.',
    popularGrades: ['Monel 400 (UNS N04400)', 'Monel K-500 (UNS N05500)'],
  },
  {
    id: 'inconel',
    slug: 'inconel',
    aliases: ['inconel-alloys'],
    name: 'Inconel',
    shortName: 'Inconel',
    badge: 'High-Temperature Creep & Oxidation',
    description: 'Austenitic nickel-chromium superalloys retaining mechanical integrity up to 1000°C for gas turbines and heat exchangers.',
    popularGrades: ['Inconel 600', 'Inconel 625', 'Inconel 718', 'Incoloy 800H'],
  },
  {
    id: 'hastelloy',
    slug: 'hastelloy',
    aliases: ['hastelloy-alloys'],
    name: 'Hastelloy',
    shortName: 'Hastelloy',
    badge: 'Pitting & Crevice Corrosion Expert',
    description: 'Premier nickel-molybdenum-chromium alloys resisting wet chlorine gas, hypochlorite, and reducing acid environments.',
    popularGrades: ['Hastelloy C-276', 'Hastelloy C-22', 'Hastelloy B-2'],
  },
  {
    id: 'titanium',
    slug: 'titanium',
    name: 'Titanium',
    shortName: 'Titanium',
    badge: 'Bio-Compatible & Marine',
    description: 'Complete immunity to seawater corrosion, exceptional strength-to-weight ratio, and high melting temperature.',
    popularGrades: ['Grade 1', 'Grade 2 (CP)', 'Grade 5 (Ti-6Al-4V)', 'Grade 7'],
  },
  {
    id: 'high-alloy',
    slug: 'high-alloy',
    aliases: ['high-alloys', 'special-alloys', 'exotic-alloys'],
    name: 'High Alloy',
    shortName: 'High Alloy',
    badge: '6-Mo & Sulfuric Acid Specialists',
    description: 'Super-austenitic and nickel-rich high-alloy steels (Alloy 20, 904L, SMO 254, AL-6XN, Alloy 28) for severe acid and chloride environments.',
    popularGrades: ['Alloy 20', '904L', 'SMO 254', 'AL-6XN', 'Alloy 28'],
  },
  {
    id: 'aluminium',
    slug: 'aluminium',
    aliases: ['aluminum', 'al', 'aluminium-alloys'],
    name: 'Aluminium',
    shortName: 'Aluminium',
    badge: 'Lightweight & Thermal Conductivity',
    description: 'Structural, marine, and aerospace wrought aluminium alloys (6061-T6, 6082-T6, 5083-H111, 7075-T6) with high strength-to-weight efficiency.',
    popularGrades: ['6061-T6', '6082-T6', '5083-H111', '7075-T6'],
  },
];

// ============================================================================
// 2. PRODUCT FAMILIES METADATA (Cross-Material Master Taxonomy)
// ============================================================================
export const PRODUCT_TAXONOMY = [
  {
    id: 'flanges',
    slug: 'flanges',
    name: 'Flanges',
    displayName: 'Industrial Flanges',
    showTypes: true,
    showGrades: true,
    categoryDivision: 'Manufacture Division',
    shortDesc: 'ASME B16.5, B16.47, and DIN certified flanges precision machined from forged billets in Class 150 to 2500.',
    icon: 'flange',
  },
  {
    id: 'fasteners',
    slug: 'fasteners',
    name: 'Fasteners',
    displayName: 'Industrial Fasteners',
    showTypes: true,
    showGrades: true,
    categoryDivision: 'Manufacture Division',
    shortDesc: 'High-tensile stud bolts, heavy hex nuts, socket screws, and threaded rods conforming to ASTM A193/A194.',
    icon: 'bolt',
  },
  {
    id: 'forging',
    slug: 'forging',
    aliases: ['forged-fittings'],
    name: 'Forging',
    displayName: 'Forging & Forged Fittings',
    showTypes: true,
    showGrades: true,
    categoryDivision: 'Manufacture Division',
    shortDesc: 'Socket weld and threaded elbows, tees, unions, couplings, caps, and crosses rated for 2000 to 9000 PSI service.',
    icon: 'fitting',
  },
  {
    id: 'butt-weld-fittings',
    slug: 'butt-weld-fittings',
    name: 'Butt Weld Fittings',
    displayName: 'Butt Weld Pipe Fittings',
    showTypes: true,
    showGrades: true,
    categoryDivision: 'Manufacture Division',
    shortDesc: 'Seamless & welded long radius elbows, equal/reducing tees, concentric reducers, and caps to ASME B16.9.',
    icon: 'pipe-bend',
  },
  {
    id: 'pipes-tubes',
    slug: 'pipes-tubes',
    name: 'Pipes & Tubes',
    displayName: 'Pipes & Instrumentation Tubes',
    showTypes: false,
    showGrades: true,
    categoryDivision: 'Manufacture Division',
    shortDesc: 'Precision instrumentation tubing, heat exchanger tubes, and heavy-wall line pipes to ASTM A312/A213.',
    icon: 'tubes',
  },
  {
    id: 'sheets-plates',
    slug: 'sheets-plates',
    name: 'Sheets & Plates',
    displayName: 'Industrial Sheets & Plates',
    showTypes: false,
    showGrades: true,
    categoryDivision: 'Manufacture Division',
    shortDesc: 'Hot rolled & cold rolled steel plates, chequered plates, and precision plasma/waterjet cut blanks.',
    icon: 'plate',
  },
  {
    id: 'rods-bars',
    slug: 'rods-bars',
    name: 'Rods & Bars',
    displayName: 'Bright Rods & Engineered Bars',
    showTypes: false,
    showGrades: true,
    categoryDivision: 'Manufacture Division',
    shortDesc: 'Centerless ground round bars, cold drawn hex bars, and square forging billets to ASTM A276/A479.',
    icon: 'bar',
  },
  {
    id: 'ferrule-fittings',
    slug: 'ferrule-fittings',
    name: 'Ferrule Fittings',
    displayName: 'Instrumentation Ferrule Fittings',
    showTypes: false,
    showGrades: true,
    categoryDivision: 'Manufacture Division',
    shortDesc: 'Single & double ferrule compression tube connectors, union tees, and bulkhead adapters up to 15,000 PSI.',
    icon: 'connector',
  },
  {
    id: 'dairy-pharma-fittings',
    slug: 'dairy-pharma-fittings',
    name: 'Dairy & Pharma Fittings',
    displayName: 'Sanitary Dairy & Pharma Fittings',
    showTypes: false,
    showGrades: true,
    categoryDivision: 'Manufacture Division',
    shortDesc: 'Tri-Clover clamps, SMS/DIN sanitary unions, and electro-polished bends (Ra < 0.4 µm) for bio-pharma.',
    icon: 'sanitary',
  },
  {
    id: 'hose-pipes',
    slug: 'hose-pipes',
    name: 'Hose Pipes',
    displayName: 'Flexible Metallic Hose Pipes',
    showTypes: false,
    showGrades: true,
    categoryDivision: 'Supplier Division',
    shortDesc: 'Corrugated stainless steel flexible metallic hoses with single/double high-tensile wire braid.',
    icon: 'hose',
  },
  {
    id: 'perforated-sheets',
    slug: 'perforated-sheets',
    name: 'Perforated Sheets',
    displayName: 'Industrial Perforated Sheets',
    showTypes: false,
    showGrades: true,
    categoryDivision: 'Supplier Division',
    shortDesc: 'Precision slotted, round-hole, and hexagonal pattern screening sheets for grading and filtration.',
    icon: 'mesh',
  },
  {
    id: 'wire-mesh',
    slug: 'wire-mesh',
    name: 'Wire Mesh',
    displayName: 'Woven Wire Cloth & Mesh',
    showTypes: false,
    showGrades: true,
    categoryDivision: 'Supplier Division',
    shortDesc: 'Plain, twilled, and Dutch weave fine wire mesh for chemical filtration, demister pads, and sieves.',
    icon: 'cloth',
  },
  {
    id: 'circle',
    slug: 'circle',
    name: 'Circle',
    displayName: 'Circles & Round Blanks',
    showTypes: false,
    showGrades: true,
    categoryDivision: 'Supplier Division',
    shortDesc: 'CNC waterjet and laser cut circular blanks for pressure vessel dished ends and flange manufacturing.',
    icon: 'circle',
  },
  {
    id: 'flat-bars',
    slug: 'flat-bars',
    name: 'Flat Bars',
    displayName: 'Solid Flat Bars & Flats',
    showTypes: false,
    showGrades: true,
    categoryDivision: 'Supplier Division',
    shortDesc: 'Hot rolled annealed and cold drawn solid flat bars with conditioned square or radiused edges.',
    icon: 'flat',
  },
  {
    id: 'patapatti-strips',
    slug: 'patapatti-strips',
    name: 'Patapatti / Strips',
    displayName: 'Precision Patapatti & Metal Strips',
    showTypes: false,
    showGrades: true,
    categoryDivision: 'Supplier Division',
    shortDesc: 'Narrow slit strip coils, edge-deburred patapatti, and shimming foils in custom temper ranges.',
    icon: 'strip',
  },
  {
    id: 'ring',
    slug: 'ring',
    name: 'Ring',
    displayName: 'Forged Rings & Rolled Rings',
    showTypes: false,
    showGrades: true,
    categoryDivision: 'Supplier Division',
    shortDesc: 'Seamless profile rolled rings, bearing race blanks, and gear forgings proof-machined to drawing.',
    icon: 'ring',
  },
  {
    id: 'coil',
    slug: 'coil',
    name: 'Coil',
    displayName: 'CR / HR Coils & Slit Coils',
    showTypes: false,
    showGrades: true,
    categoryDivision: 'Supplier Division',
    shortDesc: 'Prime mill coils in 2B, No. 4, and hot rolled finishes, precision slit to customer specified widths.',
    icon: 'coil',
  },
  {
    id: 'wires',
    slug: 'wires',
    name: 'Wires',
    displayName: 'Industrial Wires & Wire Rods',
    showTypes: false,
    showGrades: true,
    categoryDivision: 'Supplier Division',
    shortDesc: 'Cold drawn spring wire, EPQ wire, and certified TIG/MIG welding filler wire to AWS A5.9.',
    icon: 'wire',
  },
];

// ============================================================================
// 3. PRODUCT TYPES CATALOGUE (Only for Flanges, Fasteners & Forged Fittings)
// ============================================================================

export const FLANGE_TYPES = [
  {
    id: 'weld-neck-flange',
    slug: 'weld-neck-flange',
    name: 'Weld Neck Flange',
    shortCode: 'WNRF / WNRTJ',
    image: resolveCatalogueAsset('types of product/flanges/alloy steel types/Weld Neck Flange.jpeg') || resolveCatalogueAsset('types of product/flanges/SS/weld neck flanges.jpeg'),
    shortDesc: 'Tapered hub butt-welded to pipe for critical severe cyclic high-pressure and high-temperature service.',
    purpose: 'Engineered with a long tapered hub that transitions thickness gradually into the pipe wall, minimizing severe stress concentration at the base of the flange.',
    standards: 'ASME B16.5, ASME B16.47 Series A & B, DIN EN 1092-1 Type 11, MSS SP-44',
    pressureClasses: 'Class 150, 300, 600, 900, 1500, 2500 (PN10 to PN420)',
    facings: 'Raised Face (RF), Ring Type Joint (RTJ), Flat Face (FF)',
    features: [
      'High resistance to dishing, severe temperature swings, and cyclic pipe bending moments',
      'Smooth bore matching pipe schedule ensures zero turbulence and minimal erosion',
      'Full radiographic (RT) inspection capability across the butt-welded circumferential seam',
    ],
    applications: ['Refinery process piping', 'Steam superheater lines', 'Subsea hydrocarbon manifolds', 'Desalination high-pressure headers'],
    relatedTypeSlugs: ['slip-on-flange', 'blind-flange', 'socket-weld-flange', 'long-weld-neck-flange'],
  },
  {
    id: 'slip-on-flange',
    slug: 'slip-on-flange',
    shortCode: 'SORF',
    name: 'Slip-On Flange',
    image: resolveCatalogueAsset('types of product/flanges/alloy steel types/slip-on-flanges.jpg') || resolveCatalogueAsset('types of product/flanges/SS/slip on.jpeg'),
    shortDesc: 'Slides over pipe outer diameter and secured with double fillet welds inside and outside.',
    purpose: 'Cost-effective flange style that slips over the pipe end for quick alignment and low-stress installation in moderate pressure piping circuits.',
    standards: 'ASME B16.5, DIN EN 1092-1 Type 12, BS 4504',
    pressureClasses: 'Class 150, 300, 600, 1500 (PN6 to PN100)',
    facings: 'Raised Face (RF), Flat Face (FF)',
    features: [
      'Lower initial material and installation cost than weld neck flanges',
      'Requires less precise pipe cutting lengths before fit-up',
      'Double fillet welds provide reliable joint integrity for utility and non-critical process fluid service',
    ],
    applications: ['Cooling water distribution', 'Low-pressure steam systems', 'Firewater ring mains', 'Chemical transfer lines'],
    relatedTypeSlugs: ['weld-neck-flange', 'blind-flange', 'lap-joint-flange', 'socket-weld-flange'],
  },
  {
    id: 'blind-flange',
    slug: 'blind-flange',
    shortCode: 'BLRF',
    name: 'Blind Flange',
    image: resolveCatalogueAsset('types of product/flanges/alloy steel types/blind.jpeg'),
    shortDesc: 'Solid disc without a central bore used to seal piping terminals, pressure vessel nozzles, and valves.',
    purpose: 'Acts as a high-pressure end closure on pipelines and pressure vessels, providing easy access for internal pipe cleaning and pressure testing.',
    standards: 'ASME B16.5, ASME B16.47, DIN EN 1092-1 Type 05',
    pressureClasses: 'Class 150, 300, 600, 900, 1500, 2500',
    facings: 'Raised Face (RF), Ring Type Joint (RTJ), Flat Face (FF)',
    features: [
      'Subject to highest bending stresses at the center among all flange designs',
      'Allows convenient future expansion or inspection access into the piping line',
      'Available with tapped gauge ports or sacrificial anode plugs for corrosion monitoring',
    ],
    applications: ['Hydrotest line isolation', 'Pressure vessel cleanout ports', 'Pump manifold blanking', 'Storage tank bypass isolation'],
    relatedTypeSlugs: ['spectacle-blind-flange', 'weld-neck-flange', 'slip-on-flange', 'orifice-flange'],
  },
  {
    id: 'socket-weld-flange',
    slug: 'socket-weld-flange',
    shortCode: 'SWRF',
    name: 'Socket Weld Flange',
    image: resolveCatalogueAsset('types of product/flanges/alloy steel types/socket weld.jpeg'),
    shortDesc: 'Features a counterbore socket to seat small-diameter pipe with a single external fillet weld.',
    purpose: 'Designed for high-pressure, small-diameter piping runs (1/2" to 3") where internal bore turbulence must be avoided while maintaining mechanical rigidity.',
    standards: 'ASME B16.5, BS 3293',
    pressureClasses: 'Class 150, 300, 600, 1500',
    facings: 'Raised Face (RF), Ring Type Joint (RTJ)',
    features: [
      'Smooth internal fluid flow with minimized crevice corrosion',
      'Requires approximately 1/16" bottom clearance expansion gap before welding to absorb thermal expansion',
      'Higher fatigue strength than threaded connections in severe vibration conditions',
    ],
    applications: ['Hydraulic control systems', 'Boiler feed water lines', 'Compressed air lines', 'Small-bore chemical dosing circuits'],
    relatedTypeSlugs: ['threaded-flange', 'weld-neck-flange', 'slip-on-flange', 'blind-flange'],
  },
  {
    id: 'threaded-flange',
    slug: 'threaded-flange',
    shortCode: 'THRF',
    name: 'Threaded Flange',
    image: resolveCatalogueAsset('types of product/flanges/alloy steel types/Threaded Flange.jpeg') || resolveCatalogueAsset('types of product/flanges/SS/threded.jpeg'),
    shortDesc: 'Internally threaded flange assembled without welding in non-welding explosive hazardous environments.',
    purpose: 'Connected to external male pipe threads (NPT / BSPT) without applying hot work or open flame welding, ideal for maintenance in explosive petrochemical zones.',
    standards: 'ASME B16.5 (Threads to ASME B1.20.1 NPT or ISO 7-1)',
    pressureClasses: 'Class 150, 300, 600, 900, 1500',
    facings: 'Raised Face (RF), Flat Face (FF)',
    features: [
      'No hot work welding permits required during site maintenance and installations',
      'Thread engagement can be seal-welded if additional joint sealing integrity is later required',
      'Economical solution for moderate temperature utility systems',
    ],
    applications: ['Fuel handling facilities', 'Explosive chemical areas', 'Plant utility water lines', 'Temporary test instrumentation manifolds'],
    relatedTypeSlugs: ['socket-weld-flange', 'slip-on-flange', 'blind-flange', 'weld-neck-flange'],
  },
  {
    id: 'lap-joint-flange',
    slug: 'lap-joint-flange',
    shortCode: 'LJRF',
    name: 'Lap Joint Flange',
    image: resolveCatalogueAsset('types of product/flanges/alloy steel types/lap joint flanges.jpeg'),
    shortDesc: 'Loose backing flange paired with a metallic stub end, allowing 360° rotational bolt hole alignment.',
    purpose: 'The loose backing flange freely rotates around the welded stub end, allowing rapid bolt hole orientation and significant cost savings in expensive exotic alloy systems.',
    standards: 'ASME B16.5, DIN EN 1092-1 Type 02',
    pressureClasses: 'Class 150, 300, 600',
    facings: 'Flat Back (seats on Stub End lap)',
    features: [
      'Cost reduction: Backing flange can be carbon steel while only the wetted stub end is titanium, inconel, or stainless',
      'Effortless 360-degree rotation facilitates quick alignment of bolt holes in tight pipe runs',
      'Ideal for systems requiring frequent dismantling for inspection or cleaning',
    ],
    applications: ['Paper pulp digest lines', 'Chemical leaching tanks', 'Food process slurry lines', 'Corrosive chemical batching'],
    relatedTypeSlugs: ['slip-on-flange', 'weld-neck-flange', 'blind-flange'],
  },
  {
    id: 'long-weld-neck-flange',
    slug: 'long-weld-neck-flange',
    shortCode: 'LWNRF',
    name: 'Long Weld Neck Flange',
    image: resolveCatalogueAsset('types of product/flanges/alloy steel types/long weld neck.jpeg'),
    shortDesc: 'Extended heavy-wall forged neck functioning as an integral column nozzle on pressure vessels.',
    purpose: 'Acts as an integrated nozzle for pressure vessels, columns, and heat exchanger shells, eliminating the need for a separate piece of pipe and reinforcement pad.',
    standards: 'ASME B16.5 Dimensional Form, Custom Vessel Standards',
    pressureClasses: 'Class 150, 300, 600, 900, 1500, 2500',
    facings: 'Raised Face (RF), Ring Type Joint (RTJ)',
    features: [
      'Square cut end barrel directly welds to the vessel shell plate without intermediate butt welds',
      'Substantially higher structural reinforcement against external seismic and piping nozzle loads',
      'Full volumetric NDT ultrasonic inspection across the entire monolithic forged body',
    ],
    applications: ['Petrochemical distillation columns', 'Boiler steam drums', 'Reactor pressure vessels', 'Subsea separator vessels'],
    relatedTypeSlugs: ['weld-neck-flange', 'blind-flange', 'orifice-flange'],
  },
  {
    id: 'orifice-flange',
    slug: 'orifice-flange',
    shortCode: 'Orifice Union',
    name: 'Orifice Flange',
    image: resolveCatalogueAsset('types of product/flanges/alloy steel types/orifice flanges.jpeg') || resolveCatalogueAsset('types of product/flanges/SS/Orifice Flange.jpeg'),
    shortDesc: 'Flange pair equipped with radial differential pressure tapping holes and jacking screws for flow metering.',
    purpose: 'Supplied in matched pairs with precision radial tap holes and jack screws to clamp an orifice plate for metering flow rate and differential pressure across fluid streams.',
    standards: 'ASME B16.36, AGA Report No. 3',
    pressureClasses: 'Class 300, 600, 900, 1500, 2500 (Weld Neck, Threaded, Slip-On)',
    facings: 'Raised Face (RF), Ring Type Joint (RTJ)',
    features: [
      'Pre-drilled and threaded 1/2" NPT differential pressure taps on opposite sides',
      'Integral jack screws spread the flanges apart during orifice plate replacement without damaging gaskets',
      'Calibrated for accurate fiscal metering and process custody transfer',
    ],
    applications: ['Natural gas fiscal flow metering', 'Refinery custody transfer stations', 'Boiler feed steam measurement', 'Chemical mass flow monitoring'],
    relatedTypeSlugs: ['weld-neck-flange', 'blind-flange', 'spectacle-blind-flange'],
  },
  {
    id: 'spectacle-blind-flange',
    slug: 'spectacle-blind-flange',
    shortCode: 'Figure-8 / Spade',
    name: 'Spectacle Blind Flange',
    image: resolveCatalogueAsset('types of product/flanges/alloy steel types/spectackle blind flanges.jpeg'),
    shortDesc: 'Figure-8 double disc with one solid and one open ring to visibly provide 100% positive pipeline shutoff.',
    purpose: 'Sandwiched between two pipe flanges; rotating between the open hole and solid paddle gives unambiguous visual verification that a line is safely isolated or in service.',
    standards: 'ASME B16.48, MSS SP-6',
    pressureClasses: 'Class 150, 300, 600, 900, 1500, 2500',
    facings: 'Raised Face (RF), Ring Type Joint (RTJ)',
    features: [
      'Unambiguous visual confirmation of line isolation during maintenance lock-out/tag-out (LOTO)',
      'Engineered to withstand full line design pressure on the solid disc side',
      'Available as Figure-8 (Spectacle), single blind paddle (Spade), or single open ring (Spacer)',
    ],
    applications: ['Flare gas header maintenance isolation', 'Reactor maintenance lockouts', 'Loading terminal line blanking', 'Tank farm product segregation'],
    relatedTypeSlugs: ['blind-flange', 'weld-neck-flange', 'orifice-flange'],
  },
  {
    id: 'reducing-flange',
    slug: 'reducing-flange',
    shortCode: 'Red. Flange',
    name: 'Reducing Flange',
    image: resolveCatalogueAsset('types of product/flanges/alloy steel types/reducing flanes.jpeg'),
    shortDesc: 'Standard external mating dimensions with a smaller bore to make pipe diameter reductions.',
    purpose: 'Allows a direct change in pipe size without inserting an additional concentric or eccentric butt-weld reducer fitting, saving valuable longitudinal installation space.',
    standards: 'ASME B16.5, DIN EN 1092-1',
    pressureClasses: 'Class 150, 300, 600, 900',
    facings: 'Raised Face (RF), Flat Face (FF)',
    features: [
      'Saves space in tight marine pump skids and skid-mounted chemical dosing packages',
      'Available in slip-on, threaded, or socket weld reducing formats',
      'Eliminates two welded joints compared to a conventional pipe reducer installation',
    ],
    applications: ['Centrifugal pump discharge nozzles', 'Compressor inlet manifolds', 'Flow meter transitions', 'Pressure relief valve discharge piping'],
    relatedTypeSlugs: ['weld-neck-flange', 'slip-on-flange', 'blind-flange'],
  },
];

/**
 * Resolves the matching asset folder name for fasteners based on material slug
 */
export const getFastenerFolderForMaterial = (materialSlug) => {
  const m = (materialSlug || '').toLowerCase();
  if (m.includes('carbon')) return 'Carbon';
  if (m.includes('copper') || m.includes('cupro') || m.includes('brass')) return 'copper';
  if (m.includes('hastelloy')) return 'hastelloy';
  if (m.includes('inconel') || m.includes('iconel')) return 'iconel';
  if (m.includes('monel')) return 'monel';
  if (m.includes('titanium') || m.includes('titainium')) return 'titainium';
  if (m.includes('duplex') || m.includes('super-duplex')) return 'duplex&superduplex';
  if (m.includes('nickel') || m.includes('nikle')) return 'nikle';
  if (m.includes('alloy') && !m.includes('nickel') && !m.includes('copper')) return 'Carbon'; // Alloy Steel high tensile
  return 'SS'; // Stainless Steel default
};

/**
 * Resolves material-wise authentic fastener type images directly from src/assets/types of product/fasteners/
 */
export const getFastenerImageForMaterial = (materialSlug, typeSlug) => {
  const folder = getFastenerFolderForMaterial(materialSlug);
  const type = (typeSlug || '').toLowerCase();

  let filePatterns = [];
  if (type.includes('bolt') || type.includes('stud')) {
    filePatterns = ['bolts.jpeg', 'bolts.jpg', 'bolts.png'];
  } else if (type.includes('nut')) {
    filePatterns = ['nuts.jpeg', 'nut.jpeg', 'nuts.jpg', 'nuts.png'];
  } else if (type.includes('washer')) {
    filePatterns = ['washers.jpeg', 'washer.jpeg', 'washers.jpg', 'washers.png'];
  } else if (type.includes('anchor')) {
    filePatterns = ['anchors.jpeg', 'anchor.jpeg', 'anchors.jpg', 'anchors.png'];
  } else if (type.includes('retain') || type.includes('ring') || type.includes('circlip')) {
    filePatterns = ['retain rings.jpeg', 'ratian rings.jpeg', 'retain rings.jpg', 'retain rings.png'];
  }

  // 1. Direct match in selected material folder
  for (const pat of filePatterns) {
    const res = resolveCatalogueAsset(`types of product/fasteners/${folder}/${pat}`);
    if (res) return res;
  }

  // 2. Duplex fallback to SS
  if (folder === 'duplex&superduplex') {
    for (const pat of filePatterns) {
      const res = resolveCatalogueAsset(`types of product/fasteners/SS/${pat}`);
      if (res) return res;
    }
  }

  // 3. Nickel fallback to Inconel (nickel superalloy)
  if (folder === 'nikle') {
    for (const pat of filePatterns) {
      const res = resolveCatalogueAsset(`types of product/fasteners/iconel/${pat}`);
      if (res) return res;
    }
  }

  // 4. Default fallback to SS
  for (const pat of filePatterns) {
    const res = resolveCatalogueAsset(`types of product/fasteners/SS/${pat}`);
    if (res) return res;
  }

  return '';
};

/**
 * Resolves material-wise authentic fastener hero image directly from src/assets/Product Images/Fasteners/
 */
export const getFastenerHeroImage = (materialSlug) => {
  const s = (materialSlug || '').toLowerCase();
  let candidate = '';
  if (s === 'stainless-steel') candidate = resolveCatalogueAsset('Product Images/Fasteners/stainless-steel.webp');
  else if (s === 'carbon-steel') candidate = resolveCatalogueAsset('Product Images/Fasteners/carbon.jpeg');
  else if (s === 'alloy-steel') candidate = resolveCatalogueAsset('Product Images/Fasteners/alloy steel.avif');
  else if (s.includes('super-duplex')) candidate = resolveCatalogueAsset('Product Images/Fasteners/super duplex.jpeg');
  else if (s.includes('duplex')) candidate = resolveCatalogueAsset('Product Images/Fasteners/duplex.jpg');
  else if (s.includes('nickel') || s.includes('nikle')) candidate = resolveCatalogueAsset('Product Images/Fasteners/nikle.jpeg');
  else if (s.includes('monel')) candidate = resolveCatalogueAsset('Product Images/Fasteners/monel.png');
  else if (s.includes('inconel') || s.includes('iconel')) candidate = resolveCatalogueAsset('Product Images/Fasteners/iconel.jpeg');
  else if (s.includes('hastelloy')) candidate = resolveCatalogueAsset('Product Images/Fasteners/Hastelloy.jpeg');
  else if (s.includes('titanium') || s.includes('titainium')) candidate = resolveCatalogueAsset('Product Images/Fasteners/titainium.jpeg');
  else if (s.includes('copper') || s.includes('cupro') || s.includes('brass')) candidate = resolveCatalogueAsset('types of product/fasteners/copper/bolts.jpeg');
  return candidate || resolveCatalogueAsset('Product Section/Manufacturer division/Fasteners/stainless-steel.webp') || resolveCatalogueAsset('our product images/fasteners.png');
};

export const FASTENER_BASE_TYPES = [
  {
    id: 'bolts',
    slug: 'bolts',
    aliases: ['stud-bolts', 'hex-head-bolts', 'bolts-and-studs', 'threaded-rods', 'socket-head-cap-screws'],
    nameSuffix: 'Bolts & Studs',
    shortCode: 'HEX / STUD',
    shortDesc: 'Heavy hex bolts, continuous threaded stud bolts, and machine screws engineered for high clamping preload.',
    purpose: 'Engineered as primary pressure boundary fasteners for ASME B16.5 and B16.47 flange bolting, high-pressure valves, and structural machinery frames.',
    standards: 'ASME B18.2.1, ASTM A193, DIN 931 / 933, ISO 4014',
    features: [
      'Precision rolled threads for superior fatigue life and high-torque tensioning',
      'High tensile proof load tested to ASTM A193 and ISO specifications',
      'Available with Zinc-Nickel, Hot Dip Galvanized, PTFE Xylan, and plain passivated finishes',
    ],
    applications: ['Pipeline flange joints', 'Pressure vessel handholes', 'Heat exchanger channel covers', 'Structural framing'],
    relatedTypeSlugs: ['nuts', 'washers', 'anchors', 'retaining-rings'],
  },
  {
    id: 'nuts',
    slug: 'nuts',
    aliases: ['heavy-hex-nuts', 'hex-nuts'],
    nameSuffix: 'Hex Nuts & Heavy Hex Nuts',
    shortCode: 'HEX NUTS',
    shortDesc: 'Precision machined heavy hex nuts with high proof load capacity for severe pressure boundary and structural assemblies.',
    purpose: 'Engineered with increased cross-sectional width across flats and thickness to withstand proof load stresses without thread stripping under high torque tightening.',
    standards: 'ASME B18.2.2, ASTM A194, ISO 4032 / 4033, DIN 934',
    features: [
      'Wider bearing area distributes high bolt clamping loads across flange faces',
      'Full proof load tested according to ASTM A194 specifications',
      'Available across full alloy range with certified hardness verification',
    ],
    applications: ['High pressure bolting', 'Structural connections', 'Turbine casings', 'Flange bolted joints'],
    relatedTypeSlugs: ['bolts', 'washers', 'anchors', 'retaining-rings'],
  },
  {
    id: 'washers',
    slug: 'washers',
    aliases: ['plain-washers', 'spring-washers'],
    nameSuffix: 'Plain & Spring Washers',
    shortCode: 'WASHERS',
    shortDesc: 'Hardened load-spreading flat washers and vibration-resistant helical spring lock washers.',
    purpose: 'Distributes bolting pre-load across contact surfaces to prevent surface galling and provide tension maintenance against operational vibration.',
    standards: 'ASTM F436, ASME B18.21.1, DIN 125, DIN 127, ISO 7089',
    features: [
      'Hardened ASTM F436 flat washers prevent embedment into softer flange materials',
      'Helical spring washers prevent back-off in high-vibration rotating machinery installations',
      'Smooth burr-free bearing faces for uniform torque-tension correlation',
    ],
    applications: ['Flange bolting assemblies', 'Vibrating pump and motor foundations', 'Pipeline support clamping', 'Structural bolted joints'],
    relatedTypeSlugs: ['bolts', 'nuts', 'anchors', 'retaining-rings'],
  },
  {
    id: 'anchors',
    slug: 'anchors',
    aliases: ['anchor-bolts', 'foundation-anchors'],
    nameSuffix: 'Anchor Bolts & Foundation Fasteners',
    shortCode: 'ANCHORS',
    shortDesc: 'Heavy-duty foundation anchor bolts, L-type, J-type, and expansion anchors for structural embedding and equipment bases.',
    purpose: 'Engineered for secure cast-in-place and post-installed anchoring of heavy structural columns, piping racks, vessel saddles, and vibrating machinery.',
    standards: 'ASTM F1554 (Gr. 36/55/105), DIN 529, ISO 898-1',
    features: [
      'High pull-out resistance and shear load bearing capacity in reinforced concrete',
      'Supplied complete with matched heavy hex nuts and hardened anchor plate washers',
      'Available in L-type, J-type, plate-welded studs, and chemical capsule systems',
    ],
    applications: ['Structural steel columns', 'Pipe rack foundation bases', 'Vessel saddles', 'Heavy machinery mounting'],
    relatedTypeSlugs: ['bolts', 'nuts', 'washers', 'retaining-rings'],
  },
  {
    id: 'retaining-rings',
    slug: 'retaining-rings',
    aliases: ['retain-rings', 'circlips'],
    nameSuffix: 'Retaining Rings & Circlips',
    shortCode: 'RETAIN RINGS',
    shortDesc: 'Precision external and internal circlip retaining rings engineered for axial component retention on shafts and housings.',
    purpose: 'Installed into machined grooves on shafts or housing bores to retain mechanical components, bearings, and valve stems with high thrust load capacity.',
    standards: 'DIN 471 (External), DIN 472 (Internal), ASME B18.27.1',
    features: [
      'High spring yield strength ensuring tight groove seated grip under axial thrust',
      'Lug holes engineered for standard circlip plier installation and removal',
      'Superior corrosion and fatigue resistance across stainless and superalloy grades',
    ],
    applications: ['Industrial valve stems', 'Pump impeller shafts', 'Gearbox bearing retention', 'Actuator shaft assemblies'],
    relatedTypeSlugs: ['bolts', 'nuts', 'washers', 'anchors'],
  },
];

export const getFastenerTypesForMaterial = (materialSlug) => {
  const material = getMaterialBySlug(materialSlug) || MATERIALS[0];
  const matName = material.name;

  return FASTENER_BASE_TYPES.map((type) => {
    const image = getFastenerImageForMaterial(material.slug, type.slug);
    return {
      ...type,
      name: `${matName} ${type.nameSuffix}`,
      image,
    };
  });
};

export const FASTENER_TYPES = FASTENER_BASE_TYPES.map((t) => ({
  ...t,
  name: `Stainless Steel ${t.nameSuffix}`,
  image: getFastenerImageForMaterial('stainless-steel', t.slug),
}));

/**
 * Resolves material-wise authentic forging fitting images directly from src/assets/forge 2
 */
export const getForgingImageForMaterial = (materialSlug, typeSlug) => {
  const mat = (materialSlug || '').toLowerCase();
  const type = (typeSlug || '').toLowerCase();

  let folder = 'ss';
  if (mat.includes('carbon')) folder = 'carbon';
  else if (mat.includes('alloy') && !mat.includes('nickel') && !mat.includes('copper')) folder = 'alloy steel';
  else if (mat.includes('duplex')) folder = 'duplex$super duplex';
  else if (mat.includes('nickel')) folder = 'nikle';
  else if (mat.includes('monel')) folder = 'monel';
  else if (mat.includes('inconel')) folder = 'iconel';
  else if (mat.includes('hastelloy')) folder = 'hastelloy';
  else if (mat.includes('titanium') || mat.includes('titainium')) folder = 'titainium';
  else if (mat.includes('copper') || mat.includes('cupro') || mat.includes('brass')) folder = 'copper';
  else folder = 'ss';

  let file = 'elbow.jpeg';
  if (type.includes('cap')) {
    file = 'cap.jpeg';
  } else if (type.includes('coupling')) {
    file = 'coupling.jpeg';
  } else if (type.includes('cross')) {
    file = 'cross.jpeg';
  } else if (type.includes('tee')) {
    file = 'tee.jpeg';
  } else if (type.includes('union')) {
    if (folder === 'titainium') {
      return resolveCatalogueAsset('forge 2/iconel/union.jpeg') || resolveCatalogueAsset('forge 2/ss/union.jpeg');
    }
    file = 'union.jpeg';
  } else if (type.includes('elbow')) {
    if (folder === 'duplex$super duplex') {
      file = 'duplex.jpeg';
    } else {
      file = 'elbow.jpeg';
    }
  }

  const resolved = resolveCatalogueAsset(`forge 2/${folder}/${file}`);
  if (resolved) return resolved;
  return resolveCatalogueAsset(`forge 2/ss/${file}`) || '';
};

export const FORGED_FITTING_TYPES = [
  {
    id: 'forged-elbow',
    slug: 'forged-elbow',
    aliases: ['forged-90-elbow', 'forged-45-elbow', 'elbow'],
    name: 'Forged Elbow (90° / 45°)',
    shortCode: 'Elbow (SW / NPT)',
    image: resolveCatalogueAsset('forge 2/ss/elbow.jpeg') || resolveCatalogueAsset('our product images/forged fittings.png'),
    shortDesc: 'High-pressure direction changer in Socket Weld (SW) and Screwed (NPT/BSPT) formats.',
    purpose: 'Changes fluid line direction by 90 or 45 degrees with heavy forged wall thickness rated for 2000#, 3000#, 6000#, and 9000# pressure service.',
    standards: 'ASME B16.11, BS 3799, MSS SP-79/83',
    pressureClasses: '2000#, 3000#, 6000#, 9000# PSI',
    features: [
      'Heavy forged monolithic grain structure resisting hydraulic shock and pressure pulsation',
      'Socket weld depth engineered for positive alignment and strong root weld penetration',
      'Clean female NPT / BSPT threads machined to ASME B1.20.1 standards',
    ],
    applications: ['High-pressure hydraulic circuits', 'Boiler blowdown lines', 'Chemical dosing headers', 'Wellhead flow manifolds'],
    relatedTypeSlugs: ['forged-tee', 'forged-union', 'forged-coupling', 'forged-cap', 'forged-cross'],
  },
  {
    id: 'forged-tee',
    slug: 'forged-tee',
    aliases: ['tee'],
    name: 'Forged Tee (Equal & Reducing)',
    shortCode: 'Tee (Equal / Red.)',
    image: resolveCatalogueAsset('forge 2/ss/tee.jpeg') || resolveCatalogueAsset('Product Section/Manufacturer division/Forged Fittings/carbon.avif'),
    shortDesc: '90-degree branched connection with reinforced crotch for severe pressure containment.',
    purpose: 'Splits or converges fluid streams at 90 degrees with reinforced forged crotch walls designed to withstand external piping moments and hydraulic hammer.',
    standards: 'ASME B16.11, BS 3799',
    pressureClasses: '2000#, 3000#, 6000#, 9000# PSI',
    features: [
      'Available with equal run and branch, or reducing branch for line take-offs',
      'Reinforced forged body compensates for cross-sectional area loss at the branch aperture',
      'Full volumetric NDT dye penetrant and ultrasonic tested for integrity',
    ],
    applications: ['Distribution manifold headers', 'Relief valve take-offs', 'Sampling port branches', 'Drain and vent tie-ins'],
    relatedTypeSlugs: ['forged-elbow', 'forged-coupling', 'forged-union', 'forged-cross'],
  },
  {
    id: 'forged-union',
    slug: 'forged-union',
    aliases: ['union'],
    name: 'High-Pressure Forged Union',
    shortCode: 'Union (Ground Seat)',
    image: resolveCatalogueAsset('forge 2/ss/union.jpeg') || resolveCatalogueAsset('Product Section/Manufacturer division/Forged Fittings/super duplex.jpeg'),
    shortDesc: 'Three-piece detachable coupling with ground metallic seat for rapid pipeline maintenance.',
    purpose: 'Allows quick disconnection and reconnection of piping runs, pumps, and regulators without cutting pipe or turning large lengths of pipe.',
    standards: 'MSS SP-83, ASME B16.11',
    pressureClasses: '3000#, 6000# PSI',
    features: [
      'Three-piece forged assembly (Male tailpiece, Female head, and heavy Union nut)',
      'Precision machined spherical ground metal-to-metal or bronze-to-iron sealing seat',
      'Withstands repeated uncoupling and reassembly without loss of sealing capability',
    ],
    applications: ['Pump suction and discharge lines', 'Control valve bypass manifolds', 'Filter cleanout stations', 'Compressor skid connections'],
    relatedTypeSlugs: ['forged-coupling', 'forged-elbow', 'forged-tee', 'forged-cross'],
  },
  {
    id: 'forged-coupling',
    slug: 'forged-coupling',
    aliases: ['coupling'],
    name: 'Forged Coupling (Full & Half)',
    shortCode: 'Coupling (Full / Half)',
    image: resolveCatalogueAsset('forge 2/ss/coupling.jpeg') || resolveCatalogueAsset('Product Section/Manufacturer division/Forged Fittings/duplex.jpg'),
    shortDesc: 'Straight in-line pipe joiners and vessel nozzle branch couplings in SW and Threaded form.',
    purpose: 'Full couplings join two lengths of small-diameter pipe in-line; half couplings are welded directly onto large run pipes or vessel walls to create branch connections.',
    standards: 'ASME B16.11, MSS SP-83',
    pressureClasses: '3000#, 6000# PSI',
    features: [
      'Full couplings feature internal pipe stop shoulder for precise pipe spacing',
      'Half couplings feature bevelled outer edge ready for fillet branch welding',
      'Precision machined threads prevent leakage in vibration environments',
    ],
    applications: ['Thermowell instrument tap connections', 'Pipe run extensions', 'Pressure gauge take-offs', 'Sample connection ports'],
    relatedTypeSlugs: ['forged-union', 'forged-elbow', 'forged-cap', 'forged-cross'],
  },
  {
    id: 'forged-cap',
    slug: 'forged-cap',
    aliases: ['forged-end-cap', 'cap'],
    name: 'Forged Pipe End Cap',
    shortCode: 'End Cap (SW / THD)',
    image: resolveCatalogueAsset('forge 2/ss/cap.jpeg') || resolveCatalogueAsset('Product Section/Manufacturer division/Forged Fittings/titainium.jpg'),
    shortDesc: 'High-pressure solid hemispherical caps for terminating small-bore pipe runs.',
    purpose: 'Welded or threaded onto the dead end of a small diameter pipe to terminate flow permanently while resisting full line pressure and water hammer.',
    standards: 'ASME B16.11, BS 3799',
    pressureClasses: '3000#, 6000#, 9000# PSI',
    features: [
      'Thick forged dome geometry distributes internal hydrostatic stress evenly',
      'Socket weld version allows full socket penetration weld; threaded version features clean NPT thread',
      'Provides high structural integrity compared to fabricated flat plate caps',
    ],
    applications: ['Header pipe dead ends', 'Manifold terminal isolation', 'High pressure blowoff headers', 'Test loop closure'],
    relatedTypeSlugs: ['forged-coupling', 'forged-elbow', 'forged-cross', 'forged-union'],
  },
  {
    id: 'forged-cross',
    slug: 'forged-cross',
    aliases: ['cross'],
    name: 'Forged Cross (4-Way Fitting)',
    shortCode: 'Cross (4-Way)',
    image: resolveCatalogueAsset('forge 2/ss/cross.jpeg'),
    shortDesc: 'Four-way 90-degree forged distribution fitting for multi-directional pipeline headers.',
    purpose: 'Distributes or combines flow across four intersecting pipe branches at 90-degree angles in compact instrumentation and hydraulic manifold skids.',
    standards: 'ASME B16.11, BS 3799',
    pressureClasses: '2000#, 3000#, 6000#, 9000# PSI',
    features: [
      'Monolithic four-way forged body withstands severe torsional and bending moments',
      'Uniform wall thickness and reinforced intersections eliminate pressure hot spots',
      'Available in Socket Weld (SW) and Threaded (NPT) connections',
    ],
    applications: ['Hydraulic power units', 'Multi-point distribution manifolds', 'Instrumentation cooling loops', 'Chemical injection trees'],
    relatedTypeSlugs: ['forged-tee', 'forged-elbow', 'forged-union', 'forged-coupling'],
  },
];

/**
 * Resolves the matching asset folder name for butt weld fittings based on material slug
 */
export const getButtWeldFolderForMaterial = (materialSlug) => {
  const m = (materialSlug || '').toLowerCase();
  if (m.includes('carbon')) return 'carbon';
  if (m.includes('copper') || m.includes('cupro') || m.includes('brass')) return 'copper';
  if (m.includes('duplex') || m.includes('super-duplex')) return 'duplesx and super duples';
  if (m.includes('inconel') || m.includes('iconel')) return 'iconel';
  if (m.includes('monel')) return 'Monel';
  if (m.includes('titanium') || m.includes('titainium')) return 'titainium';
  if (m.includes('alloy') && !m.includes('nickel') && !m.includes('copper')) return 'alloy steel';
  if (m.includes('nickel') || m.includes('nikle')) return 'nilkle';
  if (m.includes('hastelloy')) return 'iconel'; // Hastelloy nickel superalloy fallback
  return 'SS'; // Stainless Steel default
};

/**
 * Resolves material-wise authentic butt weld fitting type images directly from src/assets/types of product/buttweld/
 */
export const getButtWeldImageForMaterial = (materialSlug, typeSlug) => {
  const folder = getButtWeldFolderForMaterial(materialSlug);
  const type = (typeSlug || '').toLowerCase();
  const isWebpFolder = folder === 'SS' || folder === 'Monel';

  let filePatterns = [];
  if (type.includes('90-degree') || type.includes('90-elbow') || type === '90-lr-elbow') {
    filePatterns = isWebpFolder
      ? ['90-degree-long-radius-elbow.webp', '90-degree-long-radius-elbow.jpeg', '90-degree-long-radius-elbow.jpg']
      : ['90-degree-long-radius-elbow.jpeg', '90-degree-long-radius-elbow.webp', '90-degree-long-radius-elbow.jpg'];
  } else if (type.includes('45-degree') || type.includes('45-elbow') || type === '45-lr-elbow') {
    filePatterns = isWebpFolder
      ? ['45-degree-long-radius-elbow.webp', '45-degree-long-radius-elbow.jpeg', '45-degree-long-radius-elbow.jpg']
      : ['45-degree-long-radius-elbow.jpeg', '45-degree-long-radius-elbow.webp', '45-degree-long-radius-elbow.jpg'];
  } else if (type.includes('equal-tee') || type === 'equal-tee' || type === 'straight-tee') {
    filePatterns = isWebpFolder || folder === 'nilkle'
      ? ['equal-tee.webp', 'equal-tee.jpeg', 'equal-tee.jpg']
      : ['equal-tee.jpeg', 'equal-tee.webp', 'equal-tee.jpg'];
  } else if (type.includes('reducing-tee') || type === 'reducing-tee') {
    filePatterns = isWebpFolder
      ? ['reducing-tee.webp', 'reducing-tee.jpeg', 'reducing tee.jpeg', 'reducing-tee.jpg']
      : ['reducing-tee.jpeg', 'reducing tee.jpeg', 'reducing-tee.webp', 'reducing-tee.jpg'];
  } else if (type.includes('180-degree') || type.includes('return-bend') || type === '180-return-bend') {
    filePatterns = isWebpFolder
      ? ['180-degree-return-bend.webp', '180-degree-return-bend.jpeg', '180-degree-return-bend.jpg']
      : ['180-degree-return-bend.jpeg', '180-degree-return-bend.webp', '180-degree-return-bend.jpg'];
  } else if (type.includes('pipe-bend') || type.includes('piping-bend') || type === 'pipe-bend') {
    filePatterns = isWebpFolder
      ? ['pipe-bend.webp', 'pipe-bend.jpeg', 'pipe-bend.jpg']
      : ['pipe-bend.jpeg', 'pipe-bend.webp', 'pipe-bend.jpg'];
  }

  for (const pat of filePatterns) {
    const res = resolveCatalogueAsset(`types of product/buttweld/${folder}/${pat}`);
    if (res) return res;
  }
  return '';
};

/**
 * Resolves material-wise authentic butt weld fitting hero image directly from src/assets/Product Images/Butt weld fit/
 */
export const getButtWeldHeroImage = (materialSlug) => {
  const s = (materialSlug || '').toLowerCase();
  let candidate = '';
  if (s === 'stainless-steel') candidate = resolveCatalogueAsset('Product Images/Butt weld fit/stainless steel.jpg');
  else if (s === 'carbon-steel') candidate = resolveCatalogueAsset('Product Images/Butt weld fit/carbon.jpg');
  else if (s === 'alloy-steel') candidate = resolveCatalogueAsset('Product Images/Butt weld fit/alloy steel.jpg');
  else if (s.includes('super-duplex')) candidate = resolveCatalogueAsset('Product Images/Butt weld fit/super duplex.jpeg');
  else if (s.includes('duplex')) candidate = resolveCatalogueAsset('Product Images/Butt weld fit/duplex.jpeg');
  else if (s.includes('nickel') || s.includes('nikle')) candidate = resolveCatalogueAsset('Product Images/Butt weld fit/nikle.jpg');
  else if (s.includes('monel')) candidate = resolveCatalogueAsset('Product Images/Butt weld fit/monel.jpeg');
  else if (s.includes('inconel') || s.includes('iconel')) candidate = resolveCatalogueAsset('Product Images/Butt weld fit/iconel.jpg');
  else if (s.includes('hastelloy')) candidate = resolveCatalogueAsset('Product Images/Butt weld fit/hastelloy.webp');
  else if (s.includes('titanium') || s.includes('titainium')) candidate = resolveCatalogueAsset('Product Images/Butt weld fit/titainium.webp');
  else if (s.includes('copper') || s.includes('cupro') || s.includes('brass')) candidate = resolveCatalogueAsset('types of product/buttweld/copper/90-degree-long-radius-elbow.jpeg');
  return candidate || resolveCatalogueAsset('Product Section/Manufacturer division/Butt weld fit/stainless steel.jpg') || resolveCatalogueAsset('our product images/butt weld fittings.png');
};

export const BUTT_WELD_BASE_TYPES = [
  {
    id: '90-degree-long-radius-elbow',
    slug: '90-degree-long-radius-elbow',
    aliases: ['90-lr-elbow', '90-degree-elbow', '90-elbow'],
    nameSuffix: '90° Long Radius Elbow',
    shortCode: '90° LR ELBOW',
    shortDesc: 'Seamless and welded 90-degree direction change fitting engineered to ASME B16.9 with centerline radius of 1.5D.',
    purpose: 'Provides smooth 90-degree flow turning with low pressure loss across critical process piping, pipelines, and industrial boilers.',
    standards: 'ASME B16.9, MSS SP-43, DIN 2605, EN 10253-2',
    features: [
      'Engineered with 1.5 x NPS radius for laminar fluid velocity and minimized friction loss',
      'Bevelled weld ends machined to ASME B16.25 for full-penetration butt welding',
      'Available in seamless (SCH 10S to SCH XXS) and welded format with 100% radiography',
    ],
    applications: ['Oil & gas transmission headers', 'Power plant steam lines', 'Chemical reactor feed loops', 'Marine seawater systems'],
    relatedTypeSlugs: ['45-degree-long-radius-elbow', 'equal-tee', 'reducing-tee', 'pipe-bend'],
  },
  {
    id: '45-degree-long-radius-elbow',
    slug: '45-degree-long-radius-elbow',
    aliases: ['45-lr-elbow', '45-degree-elbow', '45-elbow'],
    nameSuffix: '45° Long Radius Elbow',
    shortCode: '45° LR ELBOW',
    shortDesc: 'Smooth 45-degree piping angle transition with low flow resistance and uniform wall thickness distribution.',
    purpose: 'Changes piping trajectory by 45 degrees where gentle redirection is required to avoid cavitation and severe flow turbulence.',
    standards: 'ASME B16.9, MSS SP-43, DIN 2605, EN 10253-2',
    features: [
      'Uniform wall thickness throughout curved arc under high hoop stresses',
      'Minimizes hydrodynamic head loss compared to abrupt 90-degree turns',
      'Supplied with square-cut bevel ends ready for automated orbital welding',
    ],
    applications: ['Slurry and hydro-transport piping', 'Boiler feedwater piping', 'Compressor station manifolding', 'Offshore platform piping'],
    relatedTypeSlugs: ['90-degree-long-radius-elbow', 'pipe-bend', 'equal-tee', '180-degree-return-bend'],
  },
  {
    id: 'equal-tee',
    slug: 'equal-tee',
    aliases: ['straight-tee', 'tee'],
    nameSuffix: 'Equal Tee (Straight Tee)',
    shortCode: 'EQUAL TEE',
    shortDesc: '90-degree straight branch connection with identical run and branch nominal pipe sizes for fluid division.',
    purpose: 'Engineered with reinforced crotch wall thickness to split fluid streams into two 90-degree pathways without localized stress concentration.',
    standards: 'ASME B16.9, DIN 2615, EN 10253-2',
    features: [
      'Full branch bore provides unrestricted flow capacity across high-volume pipelines',
      'Forged or hydroformed body eliminating welded seam vulnerability at the branch junction',
      '100% hydrostatic and PMI inspected according to EN 10204 3.1 standards',
    ],
    applications: ['Main headers and branch distribution lines', 'Refinery distillation columns', 'Firewater ring mains', 'Chemical dosing headers'],
    relatedTypeSlugs: ['reducing-tee', '90-degree-long-radius-elbow', 'pipe-bend'],
  },
  {
    id: 'reducing-tee',
    slug: 'reducing-tee',
    aliases: ['reducer-tee'],
    nameSuffix: 'Reducing Tee',
    shortCode: 'REDUCING TEE',
    shortDesc: 'Engineered branch tee with reduced outlet diameter for direct line branching without separate reducer fittings.',
    purpose: 'Permits direct takeoff into smaller branch lines while preserving main header flow rate and structural integrity.',
    standards: 'ASME B16.9, DIN 2615, EN 10253-2',
    features: [
      'Smooth tapered transition between large header bore and reduced branch port',
      'Eliminates need for extra pipe welds and reducing couplings',
      'Available across standard ASME schedule wall thicknesses from SCH 10 to SCH 160',
    ],
    applications: ['Utility station bypass loops', 'Sampling point takeoffs', 'Instrument manifold connections', 'Secondary process distribution'],
    relatedTypeSlugs: ['equal-tee', '90-degree-long-radius-elbow', '45-degree-long-radius-elbow'],
  },
  {
    id: '180-degree-return-bend',
    slug: '180-degree-return-bend',
    aliases: ['180-return-bend', 'return-bend', 'u-bend'],
    nameSuffix: '180° Return Bend',
    shortCode: '180° BEND',
    shortDesc: 'Continuous 180-degree U-turn fitting engineered for heat exchanger tube bundles, coil loops, and fired heaters.',
    purpose: 'Reverses fluid path direction by 180 degrees with tight center-to-center spacing optimized for heat transfer efficiency.',
    standards: 'ASME B16.9, DIN 2605',
    features: [
      'Compact loop geometry specifically sized for shell and tube exchanger tube sheets',
      'High thermal fatigue resistance under repeated heating and cooling cycles',
      'Fully solution annealed and pickling-passivated to prevent intergranular corrosion',
    ],
    applications: ['Heat exchanger hairpin bends', 'Cracking furnace tube banks', 'Reboiler coils', 'Evaporator loops'],
    relatedTypeSlugs: ['pipe-bend', '90-degree-long-radius-elbow', '45-degree-long-radius-elbow'],
  },
  {
    id: 'pipe-bend',
    slug: 'pipe-bend',
    aliases: ['piping-bend', '3d-bend', '5d-bend', 'induction-bend'],
    nameSuffix: 'Piping Bend (3D / 5D Bend)',
    shortCode: 'PIPE BEND',
    shortDesc: 'Large radius induction or cold pipe bend (3D, 5D, 6D) providing ultra-low pressure drop for pigging and slurry lines.',
    purpose: 'Custom radius bend engineered to facilitate passage of pipeline inspection gauges (PIGs) while minimizing erosive wear.',
    standards: 'ASME B16.49, PFI ES-24',
    features: [
      'Extended radius (3D, 5D, 6D, 8D) virtually eliminates turbulence and localized cavitation',
      'Straight tangent ends on both sides enable easy field alignment and butt welding',
      'Strict control of wall thinning and out-of-roundness ovality during induction bending',
    ],
    applications: ['Cross-country piggable pipelines', 'Abrasive slurry transport', 'Subsea risers and flowlines', 'Hydraulic dredge discharge'],
    relatedTypeSlugs: ['90-degree-long-radius-elbow', '45-degree-long-radius-elbow', '180-degree-return-bend'],
  },
];

export const getButtWeldTypesForMaterial = (materialSlug) => {
  const material = getMaterialBySlug(materialSlug) || MATERIALS[0];
  const matName = material.name;

  return BUTT_WELD_BASE_TYPES.map((type) => {
    const image = getButtWeldImageForMaterial(material.slug, type.slug);
    if (!image) return null; // Filters out types that do not have assets for this material
    return {
      ...type,
      name: `${matName} ${type.nameSuffix}`,
      image,
    };
  }).filter(Boolean);
};

export const BUTT_WELD_TYPES = BUTT_WELD_BASE_TYPES.map((t) => ({
  ...t,
  name: `Stainless Steel ${t.nameSuffix}`,
  image: getButtWeldImageForMaterial('stainless-steel', t.slug),
}));
// ============================================================================

export const GRADES_DB = {
  // STAINLESS STEEL GRADES
  '304': {
    slug: '304',
    designation: 'AISI 304 / ASTM A182 F304 / ASTM A312 TP304',
    materialSlug: 'stainless-steel',
    standard: 'ASTM A182 / A312 / A240 / A276',
    family: 'Austenitic Stainless Steel (18/8)',
    overview: 'The most versatile and widely utilized austenitic chromium-nickel stainless steel, providing balanced corrosion resistance, high ductility, and good weldability.',
    chemicalComp: { Cr: '18.0 - 20.0%', Ni: '8.0 - 10.5%', C: '≤ 0.08%', Mn: '≤ 2.00%', Si: '≤ 0.75%', P: '≤ 0.045%', S: '≤ 0.030%' },
    mechanicalProps: { tensile: '≥ 515 MPa (75 ksi)', yield: '≥ 205 MPa (30 ksi)', elongation: '≥ 30%', hardness: '≤ 201 HBW (92 HRB)' },
    thermalLimits: '-196°C to 800°C (-320°F to 1472°F)',
    corrosionNotes: 'Excellent in potable water, atmospheric weathering, and mild organic acids. Susceptible to chloride stress corrosion cracking above 60°C.',
    equivalents: { uns: 'UNS S30400', en: '1.4301 (X5CrNi18-10)', jis: 'SUS 304', bs: '304S31' },
    applications: ['Food and beverage processing', 'Architectural piping', 'Storage tanks and pressure vessels', 'Chemical equipment'],
  },
  '304l': {
    slug: '304l',
    designation: 'AISI 304L / ASTM A182 F304L / ASTM A312 TP304L',
    materialSlug: 'stainless-steel',
    standard: 'ASTM A182 / A312 / A240 / A276',
    family: 'Extra Low Carbon Austenitic Stainless Steel',
    overview: 'Low carbon modification of Grade 304 (C ≤ 0.030%) that eliminates harmful chromium carbide precipitation during welding, providing immunity to intergranular corrosion.',
    chemicalComp: { Cr: '18.0 - 20.0%', Ni: '8.0 - 12.0%', C: '≤ 0.030%', Mn: '≤ 2.00%', Si: '≤ 0.75%', P: '≤ 0.045%', S: '≤ 0.030%' },
    mechanicalProps: { tensile: '≥ 485 MPa (70 ksi)', yield: '≥ 170 MPa (25 ksi)', elongation: '≥ 30%', hardness: '≤ 201 HBW (92 HRB)' },
    thermalLimits: '-196°C to 450°C in welded corrosive service',
    corrosionNotes: 'Resists intergranular attack in as-welded condition without requiring post-weld solution annealing heat treatment.',
    equivalents: { uns: 'UNS S30403', en: '1.4307 (X2CrNi18-9)', jis: 'SUS 304L', bs: '304S11' },
    applications: ['Heavy gauge welded components', 'Chemical plant headers', 'Brewery & dairy process equipment', 'Pharmaceutical fluid handling'],
  },
  '316': {
    slug: '316',
    designation: 'AISI 316 / ASTM A182 F316 / ASTM A312 TP316',
    materialSlug: 'stainless-steel',
    standard: 'ASTM A182 / A312 / A240 / A276 / A193 B8M',
    family: 'Molybdenum-Bearing Austenitic Stainless Steel',
    overview: 'Molybdenum alloyed austenitic grade offering significantly enhanced resistance to chloride pitting, crevice corrosion, and elevated temperature creep.',
    chemicalComp: { Cr: '16.0 - 18.0%', Ni: '10.0 - 14.0%', Mo: '2.00 - 3.00%', C: '≤ 0.08%', Mn: '≤ 2.00%', Si: '≤ 0.75%' },
    mechanicalProps: { tensile: '≥ 515 MPa (75 ksi)', yield: '≥ 205 MPa (30 ksi)', elongation: '≥ 30%', hardness: '≤ 217 HBW (95 HRB)' },
    thermalLimits: '-196°C to 850°C continuous service',
    corrosionNotes: 'Superior to 304 in marine environments, chloride solutions, sulfuric acid, and acetic acid solutions. PREN ~ 23-25.',
    equivalents: { uns: 'UNS S31600', en: '1.4401 (X5CrNiMo17-12-2)', jis: 'SUS 316', bs: '316S31' },
    applications: ['Marine hardware and offshore piping', 'Petrochemical processing', 'Pulp and paper bleaching equipment', 'Desalination plant headers'],
  },
  '316l': {
    slug: '316l',
    designation: 'AISI 316L / ASTM A182 F316L / ASTM A312 TP316L',
    materialSlug: 'stainless-steel',
    standard: 'ASTM A182 / A312 / A240 / A276',
    family: 'Extra Low Carbon Molybdenum Austenitic Steel',
    overview: 'Extra-low carbon version of 316 (C ≤ 0.030%) immune to sensitization during heavy-section welding, standard choice for severe marine and chemical service.',
    chemicalComp: { Cr: '16.0 - 18.0%', Ni: '10.0 - 14.0%', Mo: '2.00 - 3.00%', C: '≤ 0.030%', Mn: '≤ 2.00%', Si: '≤ 0.75%' },
    mechanicalProps: { tensile: '≥ 485 MPa (70 ksi)', yield: '≥ 170 MPa (25 ksi)', elongation: '≥ 30%', hardness: '≤ 217 HBW (95 HRB)' },
    thermalLimits: '-196°C to 450°C in as-welded corrosive environments',
    corrosionNotes: 'Zero grain-boundary carbide precipitation during welding; maintains high PREN resistance to chloride pitting in welded seams.',
    equivalents: { uns: 'UNS S31603', en: '1.4404 (X2CrNiMo17-12-2)', jis: 'SUS 316L', bs: '316S11' },
    applications: ['Offshore oil & gas process lines', 'High-purity pharmaceutical piping', 'Sulfuric and acetic acid manufacturing', 'Marine scrubbers'],
  },
  '321': {
    slug: '321',
    designation: 'AISI 321 / ASTM A182 F321 / ASTM A312 TP321',
    materialSlug: 'stainless-steel',
    standard: 'ASTM A182 / A312 / A240 / A276',
    family: 'Titanium-Stabilized Austenitic Stainless Steel',
    overview: 'Stabilized with titanium addition (Ti ≥ 5 × (C+N)) to form stable titanium carbides, preventing sensitization during continuous exposure in the 425°C to 850°C range.',
    chemicalComp: { Cr: '17.0 - 19.0%', Ni: '9.0 - 12.0%', Ti: '5 × (C+N) min to 0.70%', C: '≤ 0.08%', Mn: '≤ 2.00%', Si: '≤ 0.75%' },
    mechanicalProps: { tensile: '≥ 515 MPa (75 ksi)', yield: '≥ 205 MPa (30 ksi)', elongation: '≥ 30%', hardness: '≤ 217 HBW' },
    thermalLimits: 'Designed for 425°C to 900°C (800°F to 1650°F) carbide precipitation range',
    corrosionNotes: 'Excellent resistance to intergranular corrosion after prolonged elevated temperature exposure in refinery and boiler services.',
    equivalents: { uns: 'UNS S32100', en: '1.4541 (X6CrNiTi18-10)', jis: 'SUS 321', bs: '321S31' },
    applications: ['Aircraft exhaust manifolds', 'Refinery cracking furnaces', 'High-temperature boiler tubes', 'Thermal oxidizer expansion bellows'],
  },
  '347': {
    slug: '347',
    designation: 'AISI 347 / ASTM A182 F347 / ASTM A312 TP347',
    materialSlug: 'stainless-steel',
    standard: 'ASTM A182 / A312 / A240 / A276',
    family: 'Niobium / Columbium-Stabilized Austenitic Steel',
    overview: 'Stabilized with columbium/niobium additions (Nb ≥ 10 × C) providing superior creep and stress rupture properties at temperatures exceeding 550°C.',
    chemicalComp: { Cr: '17.0 - 19.0%', Ni: '9.0 - 13.0%', Nb: '10 × C min to 1.00%', C: '≤ 0.08%', Mn: '≤ 2.00%', Si: '≤ 0.75%' },
    mechanicalProps: { tensile: '≥ 515 MPa (75 ksi)', yield: '≥ 205 MPa (30 ksi)', elongation: '≥ 30%', hardness: '≤ 217 HBW' },
    thermalLimits: 'Optimal in 425°C to 850°C severe thermal cycling regimes',
    corrosionNotes: 'Immune to intergranular attack in presence of polythionic acid in refinery hydrodesulfurization units.',
    equivalents: { uns: 'UNS S34700', en: '1.4550 (X6CrNiNb18-10)', jis: 'SUS 347', bs: '347S31' },
    applications: ['Refinery hydrocracker piping', 'Catalytic reforming units', 'Radioactive waste processing', 'Heavy diesel exhaust manifolds'],
  },
  '310s': {
    slug: '310s',
    designation: 'AISI 310S / ASTM A182 F310 / ASTM A312 TP310S',
    materialSlug: 'stainless-steel',
    standard: 'ASTM A182 / A312 / A240 / A276',
    family: 'High Chromium-Nickel Heat Resistant Stainless Steel',
    overview: 'High-alloy 25Cr-20Ni austenitic steel engineered for continuous high-temperature service up to 1150°C, offering exceptional resistance to oxidation and sulfidation.',
    chemicalComp: { Cr: '24.0 - 26.0%', Ni: '19.0 - 22.0%', C: '≤ 0.08%', Mn: '≤ 2.00%', Si: '≤ 1.50%', P: '≤ 0.045%' },
    mechanicalProps: { tensile: '≥ 515 MPa (75 ksi)', yield: '≥ 205 MPa (30 ksi)', elongation: '≥ 30%', hardness: '≤ 217 HBW' },
    thermalLimits: 'Resists oxidation in continuous air up to 1150°C (2100°F)',
    corrosionNotes: 'Forms a tenacious protective chromia scale; resists carburizing and moderately sulfidizing furnace atmospheres.',
    equivalents: { uns: 'UNS S31008', en: '1.4845 (X8CrNi25-21)', jis: 'SUS 310S', bs: '310S24' },
    applications: ['Kiln and furnace burner components', 'Fluidized bed coal combustors', 'Radiant tubes and retorts', 'Thermal recuperators'],
  },
  '904l': {
    slug: '904l',
    designation: 'Uranus B6 / ASTM A182 F904L / UNS N08904',
    materialSlug: 'stainless-steel',
    standard: 'ASTM A182 / A312 / B625 / B677',
    family: 'Super Austenitic High-Nickel Stainless Steel',
    overview: 'Non-stabilized super-austenitic alloy with high copper addition (1.0-2.0%) giving extraordinary resistance to strong reducing acids like pure sulfuric and phosphoric acid.',
    chemicalComp: { Cr: '19.0 - 23.0%', Ni: '23.0 - 28.0%', Mo: '4.0 - 5.0%', Cu: '1.0 - 2.0%', C: '≤ 0.020%', N: '≤ 0.10%' },
    mechanicalProps: { tensile: '≥ 490 MPa (71 ksi)', yield: '≥ 220 MPa (31 ksi)', elongation: '≥ 35%', hardness: '≤ 200 HBW' },
    thermalLimits: '-50°C to 400°C in aggressive acidic chemistry',
    corrosionNotes: 'PREN ≥ 34. Immune to stress corrosion cracking due to high 25% nickel content; exceptional in dilute sulfuric acid at all concentrations.',
    equivalents: { uns: 'UNS N08904', en: '1.4539 (X1NiCrMoCu25-20-5)', jis: 'SUS 890L', din: 'W.Nr. 1.4539' },
    applications: ['Phosphate fertilizer production', 'Sulfuric acid alkylation units', 'Flue gas desulfurization (FGD) scrubbers', 'Seawater cooling towers'],
  },

  // CARBON STEEL GRADES
  'a105': {
    slug: 'a105',
    designation: 'ASTM A105 / ASME SA105 Forged Carbon Steel',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A105 / ASME SA105',
    family: 'Forged Carbon Steel for Ambient & High Temp',
    overview: 'Standard forged carbon steel specification for piping components including flanges, fittings, and valves for service in pressure systems at ambient and higher-temperature service.',
    chemicalComp: { C: '≤ 0.35%', Mn: '0.60 - 1.05%', P: '≤ 0.035%', S: '≤ 0.040%', Si: '0.10 - 0.35%', CE: '≤ 0.47' },
    mechanicalProps: { tensile: '≥ 485 MPa (70 ksi)', yield: '≥ 250 MPa (36 ksi)', elongation: '≥ 22%', hardness: '137 - 187 HBW' },
    thermalLimits: '-29°C to 425°C (-20°F to 800°F)',
    corrosionNotes: 'Requires protective coatings (black oxide, zinc plating, rust preventive varnish) for atmospheric exposure. Complies with NACE MR0175 with hardness control.',
    equivalents: { uns: 'UNS K03504', en: '1.0460 (C22.8 / P250GH)', jis: 'SF 490A', bs: '1503-161-430' },
    applications: ['General refinery piping', 'High-pressure steam distribution', 'Hydrocarbon transmission headers', 'Power generation balance of plant'],
  },
  'a350-lf2': {
    slug: 'a350-lf2',
    designation: 'ASTM A350 Grade LF2 Class 1 Carbon Steel',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A350 / ASME SA350',
    family: 'Low-Temperature Toughness Carbon Steel',
    overview: 'Normalized carbon steel forging specification specifically tested for notch toughness at low temperatures down to -46°C (-50°F), mandatory for sub-zero Arctic and cryogenic gas service.',
    chemicalComp: { C: '≤ 0.30%', Mn: '0.60 - 1.35%', P: '≤ 0.035%', S: '≤ 0.040%', Si: '0.15 - 0.30%', CE: '≤ 0.45' },
    mechanicalProps: { tensile: '485 - 655 MPa (70 - 95 ksi)', yield: '≥ 250 MPa (36 ksi)', elongation: '≥ 22%', charpy: '≥ 20 J at -46°C (-50°F)' },
    thermalLimits: '-46°C to 345°C (-50°F to 650°F)',
    corrosionNotes: 'Heat treated by normalization and tempering to achieve fine-grained microstructure with exceptional Charpy V-notch impact absorption.',
    equivalents: { uns: 'UNS K03011', en: '1.0566 (TStE 355 / P355NL1)', din: 'TTSt35N' },
    applications: ['LNG receiving terminals', 'Refrigeration gas compressor lines', 'Offshore Arctic oil platforms', 'Liquefied propane storage'],
  },
  'a193-b7': {
    slug: 'a193-b7',
    designation: 'ASTM A193 Grade B7 Alloy Steel Stud Bolts',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A193 / ASME SA193',
    family: 'Heat-Treated Chromium-Molybdenum Fastener Steel',
    overview: 'Quenched and tempered chromium-molybdenum alloy steel fastener specification (AISI 4140) engineered for high pressure vessels, valves, and flange bolting.',
    chemicalComp: { Cr: '0.80 - 1.10%', Mo: '0.15 - 0.25%', C: '0.37 - 0.49%', Mn: '0.65 - 1.10%', Si: '0.15 - 0.35%' },
    mechanicalProps: { tensile: '≥ 860 MPa (125 ksi)', yield: '≥ 720 MPa (105 ksi)', elongation: '≥ 16%', hardness: '≤ 321 HBW (35 HRC)' },
    thermalLimits: '-29°C to 450°C (-20°F to 840°F)',
    corrosionNotes: 'Commonly paired with ASTM A194 Grade 2H heavy hex nuts. Requires Xylan/PTFE coating for marine atmospheric exposure.',
    equivalents: { uns: 'UNS G41400', en: '1.7225 (42CrMo4)', aisi: 'AISI 4140' },
    applications: ['Pressure vessel main flange studs', 'High-pressure pipeline valves', 'Refinery column manways', 'Power plant steam turbine flanges'],
  },

  // ALLOY STEEL GRADES
  'f11': {
    slug: 'f11',
    designation: 'ASTM A182 Grade F11 Class 2 (1.25Cr - 0.5Mo)',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A182 / ASME SA182 (Piping: ASTM A335 P11)',
    family: 'Low Alloy Chromium-Molybdenum Steel',
    overview: 'Nominal 1.25% Chromium - 0.5% Molybdenum alloy steel designed for elevated temperature creep resistance in steam and hydrogen service up to 590°C.',
    chemicalComp: { Cr: '1.00 - 1.50%', Mo: '0.44 - 0.65%', C: '0.05 - 0.15%', Mn: '0.30 - 0.60%', Si: '0.50 - 1.00%' },
    mechanicalProps: { tensile: '≥ 485 MPa (70 ksi)', yield: '≥ 275 MPa (40 ksi)', elongation: '≥ 20%', hardness: '143 - 207 HBW' },
    thermalLimits: 'Designed for elevated temperature up to 593°C (1100°F)',
    corrosionNotes: 'Superior hydrogen embrittlement and graphitization resistance compared to unalloyed carbon steels in catalytic reformers.',
    equivalents: { uns: 'UNS K11572', en: '1.7335 (13CrMo4-5)', din: '13CrMo44' },
    applications: ['Superheated steam power headers', 'Petroleum hydrocracker piping', 'Boiler downcomers', 'Cogen plant piping'],
  },
  'f22': {
    slug: 'f22',
    designation: 'ASTM A182 Grade F22 Class 3 (2.25Cr - 1.0Mo)',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A182 / ASME SA182 (Piping: ASTM A335 P22)',
    family: '2.25% Chromium - 1.0% Molybdenum Alloy Steel',
    overview: 'Higher alloy content (2.25Cr - 1.0Mo) providing superior creep rupture strength and hydrogen attack resistance at temperatures up to 600°C.',
    chemicalComp: { Cr: '2.00 - 2.50%', Mo: '0.87 - 1.13%', C: '0.05 - 0.15%', Mn: '0.30 - 0.60%', Si: '≤ 0.50%' },
    mechanicalProps: { tensile: '≥ 515 MPa (75 ksi)', yield: '≥ 310 MPa (45 ksi)', elongation: '≥ 20%', hardness: '156 - 207 HBW' },
    thermalLimits: 'Engineered for steam service up to 600°C (1112°F)',
    corrosionNotes: 'Excellent performance in severe Nelson Curve high-temperature high-pressure hydrogen environments.',
    equivalents: { uns: 'UNS K21590', en: '1.7380 (10CrMo9-10)', din: '10CrMo910' },
    applications: ['Ultra-supercritical power plant reheat lines', 'Heavy oil hydroprocessing reactors', 'Syngas generation headers'],
  },
  'f91': {
    slug: 'f91',
    designation: 'ASTM A182 Grade F91 (9Cr - 1Mo - V - Nb)',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A182 / ASME SA182 (Piping: ASTM A335 P91)',
    family: 'Modified 9Cr-1Mo High-Strength Martensitic Steel',
    overview: 'Advanced martensitic creep-strength enhanced ferritic (CSEF) steel micro-alloyed with Vanadium, Niobium, and Nitrogen, permitting thinner pipe wall designs at 600°C+.',
    chemicalComp: { Cr: '8.00 - 9.50%', Mo: '0.85 - 1.05%', V: '0.18 - 0.25%', Nb: '0.06 - 0.10%', N: '0.03 - 0.07%', C: '0.08 - 0.12%' },
    mechanicalProps: { tensile: '≥ 585 MPa (85 ksi)', yield: '≥ 415 MPa (60 ksi)', elongation: '≥ 20%', hardness: '190 - 248 HBW' },
    thermalLimits: 'Supercritical service up to 650°C (1200°F)',
    corrosionNotes: 'Superior thermal conductivity and lower thermal expansion coefficient than austenitic steels, eliminating severe thermal shock stresses.',
    equivalents: { uns: 'UNS K90901', en: '1.4903 (X10CrMoVNb9-1)', din: 'X10CrMoVNb9-1' },
    applications: ['Supercritical thermal power main steam lines', 'HRSG high pressure steam headers', 'Nuclear steam supply systems'],
  },

  // DUPLEX & SUPER DUPLEX GRADES
  's31803': {
    slug: 's31803',
    designation: 'UNS S31803 / ASTM A182 F51 (2205 Duplex)',
    materialSlug: 'duplex-super-duplex',
    standard: 'ASTM A182 F51 / A790 / A240 / A815 / A276',
    family: '22% Chromium Duplex Stainless Steel (UNS S31803)',
    overview: 'Original 22% Cr austenitic-ferritic duplex stainless steel delivering substantially higher yield strength than 316L alongside strong resistance to chloride stress corrosion cracking.',
    chemicalComp: { Cr: '21.0 - 23.0%', Ni: '4.50 - 6.50%', Mo: '2.50 - 3.50%', N: '0.08 - 0.20%', C: '≤ 0.030%', Mn: '≤ 2.00%', Si: '≤ 1.00%' },
    mechanicalProps: { tensile: '≥ 620 MPa (90 ksi)', yield: '≥ 450 MPa (65 ksi)', elongation: '≥ 25%', hardness: '≤ 290 HBW' },
    thermalLimits: '-50°C to 280°C (-58°F to 536°F) to avoid 475°C embrittlement',
    corrosionNotes: 'PREN ≥ 31 (typically 32–35). Strong resistance to chloride pitting and stress corrosion cracking in marine and oilfield process service.',
    equivalents: { uns: 'UNS S31803', en: '1.4462 (X2CrNiMoN22-5-3)', din: '1.4462' },
    applications: ['Offshore oil & gas separation skids', 'Reverse osmosis desalination manifolds', 'Chemical cargo ship piping', 'Sour gas gathering lines'],
  },
  's32205': {
    slug: 's32205',
    designation: 'UNS S32205 / ASTM A182 F60 (Duplex 2205)',
    materialSlug: 'duplex-super-duplex',
    standard: 'ASTM A182 F60 / A790 / A240 / A815 / A276',
    family: 'Tight-Range 22% Cr Duplex Stainless Steel (UNS S32205)',
    overview: 'Refined tighter-composition version of 2205 duplex with narrower higher minimums on Chromium, Molybdenum, and Nitrogen to ensure consistent PREN ≥ 34–35 across weld zones.',
    chemicalComp: { Cr: '22.0 - 23.0%', Ni: '4.50 - 6.50%', Mo: '3.00 - 3.50%', N: '0.14 - 0.20%', C: '≤ 0.030%', Mn: '≤ 2.00%', Si: '≤ 1.00%' },
    mechanicalProps: { tensile: '≥ 655 MPa (95 ksi)', yield: '≥ 450 MPa (65 ksi)', elongation: '≥ 25%' },
    thermalLimits: '-50°C to 280°C (-58°F to 536°F)',
    corrosionNotes: 'PREN ≥ 34.1 (typically 35–36). Resistant to chloride pitting, crevice attack, and sulfide stress corrosion cracking in brine and sour systems.',
    equivalents: { uns: 'UNS S32205', en: '1.4462 (X2CrNiMoN22-5-3)', astm: 'A182 F60' },
    applications: ['Subsea flowlines and process manifolds', 'Desalination brine rejection systems', 'Pulp & paper digesters', 'Heat exchanger shells and piping'],
  },
  's32750': {
    slug: 's32750',
    designation: 'UNS S32750 / ASTM A182 F53 (Super Duplex 2507)',
    materialSlug: 'duplex-super-duplex',
    standard: 'ASTM A182 F53 / A790 / A240 / NORSOK M-650',
    family: '25% Chromium Super Duplex Steel (UNS S32750)',
    overview: 'Highly alloyed super duplex with 25% Cr, 3–5% Mo, and 0.24–0.32% Nitrogen, engineered specifically for severe offshore chloride and subsea environments requiring PREN ≥ 40.',
    chemicalComp: { Cr: '24.0 - 26.0%', Ni: '6.0 - 8.0%', Mo: '3.0 - 5.0%', N: '0.24 - 0.32%', C: '≤ 0.030%', Cu: '≤ 0.50%' },
    mechanicalProps: { tensile: '750 - 1000 MPa (116 ksi)', yield: '≥ 550 MPa (80 ksi)', elongation: '≥ 15%', hardness: '≤ 310 HBW (32 HRC)' },
    thermalLimits: '-50°C to 250°C (-58°F to 482°F)',
    corrosionNotes: 'Critical Pitting Temperature (CPT) exceeds 50°C in ASTM G48 testing; virtually immune to crevice corrosion in aerated seawater.',
    equivalents: { uns: 'UNS S32750', en: '1.4410 (X2CrNiMoN25-7-4)', brand: 'SAF 2507' },
    applications: ['Subsea umbilicals and manifolds', 'Seawater fire fighting systems', 'Offshore sour gas risers', 'Flue gas cleaning scrubbers'],
  },
  's32760': {
    slug: 's32760',
    designation: 'UNS S32760 / ASTM A182 F55 (Super Duplex)',
    materialSlug: 'duplex-super-duplex',
    standard: 'ASTM A182 F55 / A790 / A240 / A815 / NORSOK M-650',
    family: 'Cu-W Enhanced 25% Cr Super Duplex (UNS S32760)',
    overview: 'Super duplex stainless steel fortified with deliberate Copper (0.50–1.00%) and Tungsten (0.50–1.00%) additions, achieving PREN ≥ 40 and improved sulfuric/phosphoric acid resistance.',
    chemicalComp: { Cr: '24.0 - 26.0%', Ni: '6.00 - 8.00%', Mo: '3.00 - 4.00%', N: '0.20 - 0.30%', Cu: '0.50 - 1.00%', W: '0.50 - 1.00%', C: '≤ 0.030%' },
    mechanicalProps: { tensile: '≥ 750 MPa (109 ksi)', yield: '≥ 550 MPa (80 ksi)', elongation: '≥ 25%' },
    thermalLimits: '-50°C to 250°C (-58°F to 482°F)',
    corrosionNotes: 'Guaranteed PREN ≥ 40. Copper and tungsten additions significantly extend acid and seawater crevice corrosion thresholds.',
    equivalents: { uns: 'UNS S32760', en: '1.4501 (X2CrNiMoCuWN25-7-4)', brand: 'Zeron 100' },
    applications: ['Subsea Christmas trees and choke manifolds', 'SWRO high-pressure desalination piping', 'Sulfuric/phosphoric acid process coolers', 'Offshore topside firewater systems'],
  },

  // NICKEL ALLOY GRADES
  'inconel-625': {
    slug: 'inconel-625',
    designation: 'Inconel 625 / UNS N06625 / ASTM B564 / W.Nr. 2.4856',
    materialSlug: 'nickel-alloys',
    standard: 'ASTM B564 / B444 / B443 / B446 / ASME SB564',
    family: 'Nickel-Chromium-Molybdenum-Niobium Superalloy',
    overview: 'Solid-solution matrix strengthened by Molybdenum and Niobium, providing exceptional tensile strength from cryogenic up to 980°C without requiring precipitation hardening.',
    chemicalComp: { Ni: '≥ 58.0%', Cr: '20.0 - 23.0%', Mo: '8.0 - 10.0%', 'Nb+Ta': '3.15 - 4.15%', Fe: '≤ 5.0%', C: '≤ 0.10%' },
    mechanicalProps: { tensile: '≥ 827 MPa (120 ksi)', yield: '≥ 414 MPa (60 ksi)', elongation: '≥ 30%', hardness: '≤ 220 HBW' },
    thermalLimits: 'Cryogenic up to 980°C (1800°F)',
    corrosionNotes: 'Total immunity to chloride-induced stress corrosion cracking. Outstanding resistance to pitting, crevice corrosion, and polythionic acid.',
    equivalents: { uns: 'UNS N06625', en: '2.4856 (NiCr22Mo9Nb)', din: 'W.Nr. 2.4856' },
    applications: ['Subsea production risers and wellheads', 'Nuclear reactor core components', 'Aerospace turbine exhaust ducting', 'Sour gas flare stacks'],
  },
  'monel-400': {
    slug: 'monel-400',
    designation: 'Monel 400 / UNS N04400 / ASTM B564 / W.Nr. 2.4360',
    materialSlug: 'nickel-alloys',
    standard: 'ASTM B564 / B165 / B127 / B164',
    family: 'Nickel-Copper Solid-Solution Binary Alloy (67Ni - 30Cu)',
    overview: 'High-strength nickel-copper alloy with exceptional resistance to rapidly flowing seawater, hydrofluoric acid, sulfuric acid, and concentrated alkaline solutions.',
    chemicalComp: { Ni: '≥ 63.0%', Cu: '28.0 - 34.0%', Fe: '≤ 2.5%', Mn: '≤ 2.0%', C: '≤ 0.30%', Si: '≤ 0.50%' },
    mechanicalProps: { tensile: '≥ 480 MPa (70 ksi)', yield: '≥ 170 MPa (25 ksi)', elongation: '≥ 35%', hardness: '110 - 150 HBW' },
    thermalLimits: 'Sub-zero up to 480°C (900°F)',
    corrosionNotes: 'Remarkable resistance to dry chlorine gas and hydrofluoric acid at all concentrations up to the boiling point under de-aerated conditions.',
    equivalents: { uns: 'UNS N04400', en: '2.4360 (NiCu30Fe)', din: 'W.Nr. 2.4360' },
    applications: ['Hydrofluoric acid (HF) alkylation units', 'Marine propeller shafts and seawater pump impellers', 'Boiler feedwater deaerators', 'Brine heaters'],
  },
  'hastelloy-c276': {
    slug: 'hastelloy-c276',
    designation: 'Hastelloy C-276 / UNS N10276 / ASTM B564 / W.Nr. 2.4819',
    materialSlug: 'nickel-alloys',
    standard: 'ASTM B564 / B622 / B575 / B574',
    family: 'Nickel-Molybdenum-Chromium-Tungsten Superalloy',
    overview: 'Universally recognized as the most versatile corrosion-resistant alloy in existence, providing unmatched resistance to wet chlorine gas, hypochlorite, and ferric chloride.',
    chemicalComp: { Ni: 'Balance (~57%)', Mo: '15.0 - 17.0%', Cr: '14.5 - 16.5%', Fe: '4.0 - 7.0%', W: '3.0 - 4.5%', Co: '≤ 2.5%' },
    mechanicalProps: { tensile: '≥ 690 MPa (100 ksi)', yield: '≥ 283 MPa (41 ksi)', elongation: '≥ 40%', hardness: '≤ 220 HBW' },
    thermalLimits: 'Resists chemical corrosion up to 1040°C in oxidizing atmospheres',
    corrosionNotes: 'One of very few alloys capable of handling wet chlorine gas, hypochlorite solutions, chlorine dioxide, and boiling formic acid.',
    equivalents: { uns: 'UNS N10276', en: '2.4819 (NiMo16Cr15W)', din: 'W.Nr. 2.4819' },
    applications: ['Flue gas desulfurization (FGD) scrubbers', 'Pharmaceutical active ingredient reactors', 'Chlorination bleaching towers', 'Waste incineration piping'],
  },

  // TITANIUM GRADES
  'grade-2': {
    slug: 'grade-2',
    designation: 'Titanium Grade 2 / UNS R50400 (Commercially Pure Ti)',
    materialSlug: 'titanium',
    standard: 'ASTM B381 / B348 / B265 / B861',
    family: 'Unalloyed Commercially Pure Titanium',
    overview: 'The workhorse of industrial titanium, providing moderate strength, high impact toughness, excellent cold formability, and complete resistance to seawater and chlor-alkali brine.',
    chemicalComp: { Ti: 'Balance (≥ 98.9%)', Fe: '≤ 0.30%', O: '≤ 0.25%', C: '≤ 0.08%', N: '≤ 0.03%', H: '≤ 0.015%' },
    mechanicalProps: { tensile: '≥ 345 MPa (50 ksi)', yield: '275 - 450 MPa (40 - 65 ksi)', elongation: '≥ 20%', density: '4.51 g/cm³' },
    thermalLimits: '-250°C to 315°C continuous service',
    corrosionNotes: 'Instantly reforms a self-healing titanium dioxide (TiO2) passive film when scratched in oxidizing and aerated environments.',
    equivalents: { uns: 'UNS R50400', en: '3.7035', din: 'W.Nr. 3.7035', jis: 'Class 2 Titanium' },
    applications: ['Plate and tube seawater heat exchangers', 'Chlor-alkali electrolysis cells', 'Bleaching equipment in paper mills', 'Marine offshore piping'],
  },
  'grade-5': {
    slug: 'grade-5',
    designation: 'Titanium Grade 5 / Ti-6Al-4V / UNS R56400',
    materialSlug: 'titanium',
    standard: 'ASTM B381 / B348 / AMS 4928',
    family: 'Alpha-Beta High-Strength Titanium Alloy',
    overview: 'Alloyed with 6% Aluminum and 4% Vanadium to dramatically increase yield strength to >830 MPa while maintaining excellent corrosion resistance and low density.',
    chemicalComp: { Ti: 'Balance (~90%)', Al: '5.50 - 6.75%', V: '3.50 - 4.50%', Fe: '≤ 0.40%', O: '≤ 0.20%', C: '≤ 0.08%' },
    mechanicalProps: { tensile: '≥ 895 MPa (130 ksi)', yield: '≥ 828 MPa (120 ksi)', elongation: '≥ 10%', hardness: '30 - 36 HRC' },
    thermalLimits: 'Up to 400°C (752°F) high-strength duty',
    corrosionNotes: 'High strength-to-weight ratio (specific strength 200 kN·m/kg), excellent fracture toughness in marine and aerospace environments.',
    equivalents: { uns: 'UNS R56400', en: '3.7165', din: 'W.Nr. 3.7165', ams: 'AMS 4928 / 4967' },
    applications: ['Aerospace airframe and engine hardware', 'Offshore high-pressure drilling risers', 'Subsea pressure housings', 'High-performance turbine blades'],
  },
  'grade-1': {
    slug: 'grade-1',
    designation: 'Titanium Grade 1 / UNS R50250 (CP-4)',
    materialSlug: 'titanium',
    standard: 'ASTM B381 / B348 / B265',
    family: 'Unalloyed High-Ductility Titanium',
    overview: 'The purest grade of unalloyed commercially pure titanium offering the highest ductility and cold formability with complete immunity to chloride environments.',
    chemicalComp: { Ti: '≥ 99.5%', Fe: '≤ 0.20%', O: '≤ 0.18%', C: '≤ 0.08%', N: '≤ 0.03%', H: '≤ 0.015%' },
    mechanicalProps: { tensile: '≥ 240 MPa (35 ksi)', yield: '170 - 310 MPa (25 - 45 ksi)', elongation: '≥ 24%', hardness: '≤ 150 HBW' },
    thermalLimits: '-250°C to 300°C continuous service',
    corrosionNotes: 'Self-repairing oxide film provides complete resistance to wet chlorine, nitric acid, and marine saltwater.',
    equivalents: { uns: 'UNS R50250', en: '3.7025', din: 'W.Nr. 3.7025', jis: 'Class 1 Ti' },
    applications: ['Plate frame heat exchangers', 'Explosive cladding layers', 'Deep-sea sensor housings', 'Desalination piping'],
  },
  'grade-7': {
    slug: 'grade-7',
    designation: 'Titanium Grade 7 / Ti-0.15Pd / UNS R52400',
    materialSlug: 'titanium',
    standard: 'ASTM B381 / B348 / B265',
    family: 'Palladium-Enhanced Corrosion Resistant Titanium',
    overview: 'Commercially pure titanium with 0.12% to 0.25% palladium addition, dramatically improving corrosion resistance in reducing acid environments and crevice conditions.',
    chemicalComp: { Ti: 'Balance (≥ 99.0%)', Pd: '0.12 - 0.25%', Fe: '≤ 0.30%', O: '≤ 0.25%', C: '≤ 0.08%' },
    mechanicalProps: { tensile: '≥ 345 MPa (50 ksi)', yield: '275 - 450 MPa (40 - 65 ksi)', elongation: '≥ 20%', hardness: '≤ 200 HBW' },
    thermalLimits: '-250°C to 350°C continuous service',
    corrosionNotes: 'Eliminates crevice corrosion in hot chloride solutions and resists dilute hydrochloric and sulfuric acids at high temperatures.',
    equivalents: { uns: 'UNS R52400', en: '3.7235', din: 'W.Nr. 3.7235' },
    applications: ['Chemical reactor thermowells', 'Chlor-alkali bleach plants', 'Geothermal brine production', 'Marine scrubbers'],
  },
  'monel-k500': {
    slug: 'monel-k500',
    designation: 'Monel K-500 / UNS N05500 / ASTM B564 / W.Nr. 2.4375',
    materialSlug: 'monel',
    standard: 'ASTM B564 / B865 / QQ-N-286',
    family: 'Age-Hardenable High-Strength Nickel-Copper Alloy',
    overview: 'Precipitation-strengthened nickel-copper alloy combining Monel 400 corrosion resistance with up to three times higher yield and tensile strength.',
    chemicalComp: { Ni: '≥ 63.0%', Cu: '27.0 - 33.0%', Al: '2.30 - 3.15%', Ti: '0.35 - 0.85%', Fe: '≤ 2.0%', C: '≤ 0.18%' },
    mechanicalProps: { tensile: '≥ 965 MPa (140 ksi)', yield: '≥ 690 MPa (100 ksi)', elongation: '≥ 20%', hardness: '28 - 38 HRC' },
    thermalLimits: 'Non-magnetic from -100°C to elevated temperatures',
    corrosionNotes: 'Zero pitting or stress corrosion in marine seawater while maintaining high fatigue and tensile strength.',
    equivalents: { uns: 'UNS N05500', en: '2.4375 (NiCu30Al)', din: 'W.Nr. 2.4375' },
    applications: ['Marine valve stems and pump shafts', 'Oilwell drill collars and instruments', 'High-tensile non-magnetic fasteners', 'Subsea flanges'],
  },
  'inconel-600': {
    slug: 'inconel-600',
    designation: 'Inconel 600 / UNS N06600 / ASTM B564 / W.Nr. 2.4816',
    materialSlug: 'inconel',
    standard: 'ASTM B564 / B166 / B167 / B168',
    family: 'Nickel-Chromium High-Temperature Oxidation Alloy (72Ni-15Cr)',
    overview: 'Standard engineering material for high-temperature and severely corrosive chemical environments, resisting dry chlorine up to 550°C and oxidation up to 1150°C.',
    chemicalComp: { Ni: '≥ 72.0%', Cr: '14.0 - 17.0%', Fe: '6.0 - 10.0%', C: '≤ 0.15%', Mn: '≤ 1.0%', Si: '≤ 0.50%' },
    mechanicalProps: { tensile: '≥ 550 MPa (80 ksi)', yield: '≥ 240 MPa (35 ksi)', elongation: '≥ 30%', hardness: '≤ 180 HBW' },
    thermalLimits: 'Cryogenic up to 1150°C (2100°F) continuous duty',
    corrosionNotes: 'Immune to chloride-ion stress-corrosion cracking; exceptional in high-purity water circuits in nuclear reactors.',
    equivalents: { uns: 'UNS N06600', en: '2.4816 (NiCr15Fe)', din: 'W.Nr. 2.4816' },
    applications: ['Nuclear steam generator tubing', 'Thermal processing furnace retorts', 'Chemical manufacture of vinyl chloride', 'Barium distillation heaters'],
  },
  'inconel-718': {
    slug: 'inconel-718',
    designation: 'Inconel 718 / UNS N07718 / ASTM B564 / W.Nr. 2.4668',
    materialSlug: 'inconel',
    standard: 'ASTM B564 / B637 / AMS 5662 / API 6A718',
    family: 'Precipitation-Hardenable Niobium Superalloy',
    overview: 'Niobium-hardened nickel-chromium superalloy engineered to provide extreme yield strength (>1030 MPa) and creep-rupture properties up to 700°C without post-weld cracking.',
    chemicalComp: { Ni: '50.0 - 55.0%', Cr: '17.0 - 21.0%', Mo: '2.80 - 3.30%', 'Nb+Ta': '4.75 - 5.50%', Ti: '0.65 - 1.15%', Fe: 'Balance' },
    mechanicalProps: { tensile: '≥ 1240 MPa (180 ksi)', yield: '≥ 1030 MPa (150 ksi)', elongation: '≥ 12%', hardness: '36 - 44 HRC' },
    thermalLimits: '-250°C cryogenic up to 700°C (1300°F)',
    corrosionNotes: 'Superior resistance to stress corrosion cracking and hydrogen embrittlement in NACE MR0175 sour gas drilling environments.',
    equivalents: { uns: 'UNS N07718', en: '2.4668 (NiCr19Fe19Nb5Mo3)', din: 'W.Nr. 2.4668' },
    applications: ['High-pressure API 6A subsea wellhead valves', 'Rocket thrust chambers', 'Gas turbine rotor disks and shafts', 'Nuclear fuel element spacers'],
  },
  'hastelloy-c22': {
    slug: 'hastelloy-c22',
    designation: 'Hastelloy C-22 / UNS N06022 / ASTM B564 / W.Nr. 2.4602',
    materialSlug: 'hastelloy',
    standard: 'ASTM B564 / B574 / B575 / B622',
    family: 'Ni-Cr-Mo-W High-Chromium Superalloy',
    overview: 'Enhanced 22% chromium superalloy offering superior resistance to oxidizing acid media (nitric acid, ferric ions) and wet chlorine compared to alloy C-276.',
    chemicalComp: { Ni: 'Balance (~56%)', Cr: '20.0 - 22.5%', Mo: '12.5 - 14.5%', Fe: '2.0 - 6.0%', W: '2.5 - 3.5%', Co: '≤ 2.5%' },
    mechanicalProps: { tensile: '≥ 690 MPa (100 ksi)', yield: '≥ 310 MPa (45 ksi)', elongation: '≥ 45%', hardness: '≤ 210 HBW' },
    thermalLimits: 'Cryogenic up to 675°C (1250°F) in chemical service',
    corrosionNotes: 'PREN ≥ 45. Provides the best overall resistance in multi-component chemical streams containing mixed acids.',
    equivalents: { uns: 'UNS N06022', en: '2.4602 (NiCr21Mo14W)', din: 'W.Nr. 2.4602' },
    applications: ['Pharmaceutical clean-in-place reactors', 'Waste incineration wet scrubbers', 'Chlorination piping', 'Flue gas desulfurization headers'],
  },
  'hastelloy-b2': {
    slug: 'hastelloy-b2',
    designation: 'Hastelloy B-2 / UNS N10665 / ASTM B564 / W.Nr. 2.4617',
    materialSlug: 'hastelloy',
    standard: 'ASTM B564 / B333 / B335 / B622',
    family: 'Nickel-Molybdenum Hydrochloric Acid Specialist',
    overview: 'Solid-solution alloyed with 28% molybdenum providing unmatched resistance to pure hydrochloric, sulfuric, and phosphoric acids across all concentrations and boiling temperatures.',
    chemicalComp: { Ni: 'Balance (~68%)', Mo: '26.0 - 30.0%', Fe: '≤ 2.0%', Cr: '≤ 1.0%', Co: '≤ 1.0%', C: '≤ 0.02%' },
    mechanicalProps: { tensile: '≥ 760 MPa (110 ksi)', yield: '≥ 350 MPa (51 ksi)', elongation: '≥ 40%', hardness: '≤ 230 HBW' },
    thermalLimits: 'Optimal up to 815°C in non-oxidizing reducing atmospheres',
    corrosionNotes: 'Extraordinary resistance to pure reducing acids; must not be used in presence of ferric or cupric oxidizing contaminants.',
    equivalents: { uns: 'UNS N10665', en: '2.4617 (NiMo28)', din: 'W.Nr. 2.4617' },
    applications: ['Hydrochloric acid alkylation and synthesis', 'Acetic acid catalytic synthesis', 'Styrene production distillation towers'],
  },
  'c70600': {
    slug: 'c70600',
    designation: 'Cupro Nickel 90/10 / UNS C70600 / DIN 86037',
    materialSlug: 'copper',
    standard: 'ASTM B151 / B466 / ASME SB466 / EEMUA 145',
    family: 'Copper-Nickel 90/10 Marine Alloy',
    overview: 'High-performance copper-nickel alloy containing 10% nickel and 1.5% iron providing exceptional resistance to seawater impingement, micro-fouling, and stress corrosion.',
    chemicalComp: { Cu: 'Balance (≥ 86.5%)', Ni: '9.0 - 11.0%', Fe: '1.0 - 1.8%', Mn: '≤ 1.0%', Zn: '≤ 0.50%', Pb: '≤ 0.05%' },
    mechanicalProps: { tensile: '≥ 290 MPa (42 ksi)', yield: '≥ 105 MPa (15 ksi)', elongation: '≥ 30%', hardness: '75 - 110 HBW' },
    thermalLimits: '-270°C up to 300°C continuous seawater cooling',
    corrosionNotes: 'Forms a thin adherent copper oxide film that repels barnacles, algae, and marine micro-organisms naturally without biocide dosing.',
    equivalents: { uns: 'UNS C70600', en: 'CW352H (CuNi10Fe1Mn)', din: '2.0872', bs: 'CN102' },
    applications: ['Naval seawater cooling systems', 'Offshore platform firewater mains', 'Desalination brine heaters', 'Marine condenser tube sheets'],
  },
  'c71500': {
    slug: 'c71500',
    designation: 'Cupro Nickel 70/30 / UNS C71500 / EEMUA 145',
    materialSlug: 'copper',
    standard: 'ASTM B151 / B466 / ASME SB466 / DIN 86037',
    family: 'Copper-Nickel 70/30 High-Velocity Marine Alloy',
    overview: 'Alloyed with 30% nickel to withstand higher seawater flow velocities (up to 4.5 m/s) with enhanced resistance to erosion, pitting, and sulfide contamination.',
    chemicalComp: { Cu: 'Balance (≥ 65.0%)', Ni: '29.0 - 33.0%', Fe: '0.4 - 1.0%', Mn: '≤ 1.0%', Zn: '≤ 0.50%' },
    mechanicalProps: { tensile: '≥ 380 MPa (55 ksi)', yield: '≥ 140 MPa (20 ksi)', elongation: '≥ 30%', hardness: '90 - 130 HBW' },
    thermalLimits: '-270°C up to 350°C continuous marine service',
    corrosionNotes: 'Higher velocity threshold than 90/10; outstanding resistance to marine atmospheric corrosion and stress corrosion cracking.',
    equivalents: { uns: 'UNS C71500', en: 'CW354H (CuNi30Mn1Fe)', din: '2.0882', bs: 'CN107' },
    applications: ['Submarine seawater intake piping', 'High-pressure naval heat exchangers', 'Offshore splash zone claddings', 'Power station cooling water circuits'],
  },
  'c11000': {
    slug: 'c11000',
    designation: 'Electrolytic Tough Pitch (ETP) Copper / UNS C11000',
    materialSlug: 'copper',
    standard: 'ASTM B152 / B187 / ASTM B124',
    family: 'Commercially Pure Electrolytic Copper (99.9% Cu)',
    overview: 'High-purity electrolytic tough pitch copper featuring maximum electrical (100% IACS) and thermal conductivity (388 W/m·K) for power and heat dissipation.',
    chemicalComp: { Cu: '≥ 99.90%', O: '0.02 - 0.04%', Pb: '≤ 0.005%', Bi: '≤ 0.001%' },
    mechanicalProps: { tensile: '≥ 220 MPa (32 ksi)', yield: '≥ 70 MPa (10 ksi)', elongation: '≥ 35%', electricalConductivity: '100% IACS' },
    thermalLimits: 'Up to 200°C continuous service',
    corrosionNotes: 'Excellent resistance to industrial, urban, and marine atmospheres; not susceptible to hydrogen embrittlement below 370°C.',
    equivalents: { uns: 'UNS C11000', en: 'CW004A (Cu-ETP)', din: '2.0060', jis: 'C1100' },
    applications: ['High-current electrical busbar connections', 'Cryogenic liquefaction heat exchangers', 'Industrial distillation kettles', 'Architectural flashing'],
  },
  'naval-brass': {
    slug: 'naval-brass',
    designation: 'Naval Brass / UNS C46400 / ASTM B124 / ASTM B21',
    materialSlug: 'copper',
    standard: 'ASTM B124 / B21 / ASME SB21',
    family: 'Tin-Inhibited Alpha-Beta Marine Brass (60Cu-39Zn-1Sn)',
    overview: 'Engineered with 1% tin addition to suppress dezincification in marine environments, providing high tensile strength and rigidity for marine structural flanges.',
    chemicalComp: { Cu: '59.0 - 62.0%', Sn: '0.50 - 1.00%', Zn: 'Balance (~39%)', Fe: '≤ 0.10%', Pb: '≤ 0.20%' },
    mechanicalProps: { tensile: '≥ 415 MPa (60 ksi)', yield: '≥ 170 MPa (25 ksi)', elongation: '≥ 30%', hardness: '120 - 160 HBW' },
    thermalLimits: 'Sub-zero up to 250°C marine applications',
    corrosionNotes: 'Tin addition inhibits dezincification in stagnant and aerated seawater; superior machinability rating.',
    equivalents: { uns: 'UNS C46400', en: 'CW712R (CuZn36Sn1Pb)', din: '2.0532', bs: 'CZ112' },
    applications: ['Marine propeller shaft bearings', 'Marine condenser tube plates and flanges', 'Naval ordnance hardware', 'Seawater pump impellers'],
  },
  'f5': {
    slug: 'f5',
    designation: 'ASTM A182 F5 / 5% Cr - 0.5% Mo Low Alloy Steel',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A182 / ASME SA182',
    family: 'Intermediate Chrome-Moly Creep Resistant Steel',
    overview: '5Cr-0.5Mo forged alloy steel engineered for elevated temperature hydrogen and sulfur resistance in oil refining cracking furnaces.',
    chemicalComp: { Cr: '4.00 - 6.00%', Mo: '0.44 - 0.65%', C: '≤ 0.15%', Mn: '0.30 - 0.60%', Si: '≤ 0.50%' },
    mechanicalProps: { tensile: '≥ 485 MPa (70 ksi)', yield: '≥ 275 MPa (40 ksi)', elongation: '≥ 20%', hardness: '143 - 217 HBW' },
    thermalLimits: 'Continuous elevated temperature service up to 600°C',
    corrosionNotes: 'Resists hydrogen attack and sulfur corrosion under high-temperature catalytic reforming conditions.',
    equivalents: { uns: 'UNS K41545', en: '1.7362 (12CrMo19-5)', din: 'W.Nr. 1.7362' },
    applications: ['Hydrotreater headers and flanges', 'Thermal cracking furnace tubes', 'Refinery distillation towers', 'High-pressure steam lines'],
  },
  'f9': {
    slug: 'f9',
    designation: 'ASTM A182 F9 / 9% Cr - 1% Mo Low Alloy Steel',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A182 / ASME SA182',
    family: 'High Chromium Creep-Resistant Alloy Steel',
    overview: '9Cr-1Mo forged alloy steel offering enhanced oxidation resistance and high-temperature creep strength up to 650°C.',
    chemicalComp: { Cr: '8.00 - 10.00%', Mo: '0.90 - 1.10%', C: '≤ 0.15%', Mn: '0.30 - 0.60%', Si: '0.50 - 1.00%' },
    mechanicalProps: { tensile: '≥ 585 MPa (85 ksi)', yield: '≥ 380 MPa (55 ksi)', elongation: '≥ 20%', hardness: '179 - 217 HBW' },
    thermalLimits: 'Elevated temperature service up to 650°C (1200°F)',
    corrosionNotes: 'Superior scale resistance in steam and flue gas atmospheres with high sulfur dioxide content.',
    equivalents: { uns: 'UNS K90941', en: '1.7386 (X11CrMo9-1)', din: 'W.Nr. 1.7386' },
    applications: ['Superheater and reheater headers', 'Petrochemical cracker coil flanges', 'Thermal power plant steam lines'],
  },
  'a694-f60': {
    slug: 'a694-f60',
    designation: 'ASTM A694 F60 High-Yield Pipeline Forging',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A694 / ASME SA694',
    family: 'Microalloyed High-Yield Carbon Transmission Steel',
    overview: 'Normalized and tempered microalloyed carbon-manganese steel developed for high-pressure cross-country hydrocarbon transmission pipelines.',
    chemicalComp: { C: '≤ 0.26%', Mn: '≤ 1.40%', P: '≤ 0.025%', S: '≤ 0.025%', Si: '0.15 - 0.35%' },
    mechanicalProps: { tensile: '≥ 515 MPa (75 ksi)', yield: '≥ 415 MPa (60 ksi)', elongation: '≥ 20%', impactToughness: '≥ 40J @ -20°C' },
    thermalLimits: '-29°C to 150°C pipeline service',
    corrosionNotes: 'HIC and SSCC resistant per NACE MR0175 for sour gas hydrocarbon transport.',
    equivalents: { standard: 'MSS SP-44 Class 60', api: 'API 5L X60 Flange' },
    applications: ['Cross-country natural gas transmission', 'Offshore crude oil export pipelines', 'Compressor station manifolds'],
  },
  'a694-f65': {
    slug: 'a694-f65',
    designation: 'ASTM A694 F65 High-Yield Pipeline Forging',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A694 / ASME SA694',
    family: 'High-Yield Heavy-Section Pipeline Steel',
    overview: 'Microalloyed high-tensile forging with 65 ksi minimum yield strength, designed for severe high-pressure oil and gas trunklines.',
    chemicalComp: { C: '≤ 0.26%', Mn: '≤ 1.45%', P: '≤ 0.025%', S: '≤ 0.025%', Si: '0.15 - 0.35%' },
    mechanicalProps: { tensile: '≥ 530 MPa (77 ksi)', yield: '≥ 450 MPa (65 ksi)', elongation: '≥ 20%', impactToughness: '≥ 45J @ -20°C' },
    thermalLimits: '-29°C to 150°C pipeline service',
    corrosionNotes: 'Compliant with NACE MR0175 / ISO 15156 for severe sour crude transmission.',
    equivalents: { standard: 'MSS SP-44 Class 65', api: 'API 5L X65 Flange' },
    applications: ['Deepwater pipeline tie-ins', 'High-pressure gas grid headers', 'Mainline isolation valve manifolds'],
  },
  'a694-f52': {
    slug: 'a694-f52',
    designation: 'ASTM A694 Grade F52 Pipeline Forging Steel',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A694 / ASME SA694',
    family: 'High-Yield Carbon-Manganese Transmission Forging',
    overview: 'Forged carbon-manganese steel rated at 52 ksi minimum yield strength to match API 5L X52 cross-country oil and natural gas transmission line pipe.',
    chemicalComp: { C: '≤ 0.26%', Mn: '≤ 1.40%', P: '≤ 0.025%', S: '≤ 0.025%', Si: '0.15 - 0.35%', Fe: 'Balance' },
    mechanicalProps: { tensile: '≥ 455 MPa (66 ksi)', yield: '≥ 360 MPa (52 ksi)', elongation: '≥ 20%' },
    thermalLimits: 'High-pressure ambient to moderate temperature pipeline transmission',
    corrosionNotes: 'Suitable for hydrocarbon gathering and cross-country transmission systems when controlled for carbon equivalent.',
    equivalents: { uns: 'Carbon-Mn Transmission Steel', api: 'Matched to API 5L X52 Line Pipe' },
    applications: ['High-pressure gas transmission flanges', 'Compressor station headers', 'Mainline valve tie-in fittings'],
  },
  'a106-gr-b': {
    slug: 'a106-gr-b',
    designation: 'ASTM A106 Grade B / ASME SA106 Gr. B Seamless Pipe',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A106 / ASME SA106 Grade B',
    family: 'Silicon-Killed High-Temperature Carbon Steel',
    overview: 'Seamless silicon-killed carbon steel pipe engineered specifically for elevated-temperature and high-pressure steam, oil, gas, and refinery process lines.',
    chemicalComp: { C: '≤ 0.30%', Mn: '0.29 - 1.06%', P: '≤ 0.035%', S: '≤ 0.035%', Si: '≥ 0.10%', Cr: '≤ 0.40%', Ni: '≤ 0.40%', Mo: '≤ 0.15%', Cu: '≤ 0.40%', V: '≤ 0.08%' },
    mechanicalProps: { tensile: '≥ 415 MPa (60 ksi)', yield: '≥ 240 MPa (35 ksi)', elongation: '≥ 30% (Longitudinal)' },
    thermalLimits: 'Rated for continuous steam and refinery process piping up to 425°C',
    corrosionNotes: 'Silicon-killed metallurgy provides uniform graphitization stability at moderate temperatures; suitable for sour service with hardness limits.',
    equivalents: { uns: 'UNS K03006', en: 'EN P265GH / 1.0425', astm: 'ASTM A53 Gr. B (Seamless Dual)' },
    applications: ['Refinery hydrocarbon transfer lines', 'High-pressure steam headers', 'Power boiler feedwater piping', 'Petrochemical heat exchanger piping'],
  },
  'a53-gr-b': {
    slug: 'a53-gr-b',
    designation: 'ASTM A53 Grade B / ASME SA53 Gr. B Steel Pipe',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A53 / ASME SA53 Type S & Type E',
    family: 'General Pressure & Mechanical Carbon Steel',
    overview: 'Versatile seamless (Type S) and electric-resistance welded (Type E) carbon steel pipe specified for low-to-medium pressure steam, water, gas, air, and structural duties.',
    chemicalComp: { C: '≤ 0.30%', Mn: '≤ 1.20%', P: '≤ 0.050%', S: '≤ 0.045%', Cr: '≤ 0.40%', Ni: '≤ 0.40%', Mo: '≤ 0.15%', Cu: '≤ 0.40%', V: '≤ 0.08%' },
    mechanicalProps: { tensile: '≥ 415 MPa (60 ksi)', yield: '≥ 240 MPa (35 ksi)', elongation: '≥ 30% (Standard)' },
    thermalLimits: 'Ambient to moderate pressure utility and low-pressure steam lines',
    corrosionNotes: 'Available black, hot-dip galvanized, or epoxy coated for atmospheric and utility corrosion protection.',
    equivalents: { uns: 'UNS K03005', asme: 'SA53 Grade B' },
    applications: ['Plant air & cooling water mains', 'Firewater & sprinkler systems', 'Low-pressure utility steam distribution', 'Structural pipe columns'],
  },
  'api-5l-gr-b': {
    slug: 'api-5l-gr-b',
    designation: 'API 5L Grade B / L245 Line Pipe (PSL1 / PSL2)',
    materialSlug: 'carbon-steel',
    standard: 'API 5L / ISO 3183 Grade B (L245)',
    family: 'Pipeline Transportation Carbon Steel',
    overview: 'Standard hydrocarbon line pipe specification engineered for oil, natural gas, and water pipeline transportation across upstream and midstream facilities.',
    chemicalComp: { C: '≤ 0.28% (SMLS) / ≤ 0.26% (WLD)', Mn: '≤ 1.20%', P: '≤ 0.030%', S: '≤ 0.030%' },
    mechanicalProps: { tensile: '≥ 415 MPa (60.2 ksi)', yield: '≥ 245 MPa (35.5 ksi)', elongation: 'Per API 5L formula (typ. ≥ 20%)' },
    thermalLimits: 'Standard hydrocarbon transmission and gathering pipeline temperatures',
    corrosionNotes: 'PSL2 and NACE MR0175 executions feature strict sulfur/carbon-equivalent control against HIC and SSCC cracking.',
    equivalents: { iso: 'ISO 3183 L245', astm: 'Comparable to ASTM A106 Gr. B' },
    applications: ['Oil & gas gathering flowlines', 'Water injection pipelines', 'Terminal loading manifolds', 'Refinery yard piping'],
  },
  'a333-gr-6': {
    slug: 'a333-gr-6',
    designation: 'ASTM A333 Grade 6 / ASME SA333 Gr. 6 Low-Temp Pipe',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A333 / ASME SA333 Grade 6',
    family: 'Low-Temperature Notch-Tough Carbon Steel',
    overview: 'Seamless and welded killed fine-grain carbon steel pipe mandatory impact-tested at -45°C (-50°F) for sub-zero process, refrigeration, and LNG utility piping.',
    chemicalComp: { C: '≤ 0.30%', Mn: '0.29 - 1.06%', P: '≤ 0.025%', S: '≤ 0.025%', Si: '≥ 0.10%', Ni: '≤ 0.40%', Cr: '≤ 0.30%', Mo: '≤ 0.12%', Cu: '≤ 0.40%', V: '≤ 0.08%' },
    mechanicalProps: { tensile: '≥ 415 MPa (60 ksi)', yield: '≥ 240 MPa (35 ksi)', elongation: '≥ 30% (Longitudinal)', impactToughness: '≥ 18 J (13 ft-lbs) @ -45°C' },
    thermalLimits: 'Sub-zero service down to -45°C (-50°F)',
    corrosionNotes: 'Fine-grain Aluminum-killed deoxidation resists brittle cleavage fracture under thermal shock and sub-zero pressure.',
    equivalents: { uns: 'UNS K03006', matingFlange: 'ASTM A350 LF2', matingFitting: 'ASTM A420 WPL6' },
    applications: ['LPG & cryogenic refrigeration lines', 'Sub-zero petrochemical fractionators', 'Arctic oilfield flowlines', 'Chilled brine & ammonia piping'],
  },
  'a234-wpb': {
    slug: 'a234-wpb',
    designation: 'ASTM A234 Grade WPB / ASME SA234 WPB Wrought Fittings',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A234 WPB / ASME B16.9',
    family: 'Wrought Carbon Steel Butt Weld Fitting Grade',
    overview: 'Industry-standard wrought carbon steel specification for seamless and welded elbows, tees, reducers, and caps operating in moderate-to-high-temperature pressure lines.',
    chemicalComp: { C: '≤ 0.30% (0.35% plate/forging)', Mn: '0.29 - 1.06%', P: '≤ 0.050%', S: '≤ 0.058%', Si: '0.10 - 0.40%', Cr: '≤ 0.40%', Ni: '≤ 0.40%', Mo: '≤ 0.15%', Cu: '≤ 0.40%', V: '≤ 0.08%' },
    mechanicalProps: { tensile: '415 - 585 MPa (60 - 85 ksi)', yield: '≥ 240 MPa (35 ksi)', elongation: '≥ 30% (Longitudinal)' },
    thermalLimits: 'Ambient to 425°C (800°F) refinery and steam piping',
    corrosionNotes: 'Chemically and mechanically matched to ASTM A106 Grade B and API 5L Grade B pipe for uniform weldability.',
    equivalents: { uns: 'UNS K03006', matchingPipe: 'ASTM A106 Gr. B / A53 Gr. B' },
    applications: ['Refinery process butt-weld elbows & tees', 'Power plant utility steam headers', 'Cross-country pipeline reducers', 'Compressor skid manifolds'],
  },
  'a420-wpl6': {
    slug: 'a420-wpl6',
    designation: 'ASTM A420 Grade WPL6 / ASME SA420 WPL6 Low-Temp Fittings',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A420 WPL6 / ASME B16.9',
    family: 'Low-Temperature Notch-Tough Wrought Carbon Steel',
    overview: 'Killed carbon steel butt-weld fittings Charpy V-notch impact tested at -45°C (-50°F) to prevent brittle failure in cold process and LNG utility pipelines.',
    chemicalComp: { C: '≤ 0.30%', Mn: '0.50 - 1.35%', P: '≤ 0.035%', S: '≤ 0.040%', Si: '0.15 - 0.40%', Cr: '≤ 0.30%', Ni: '≤ 0.40%', Mo: '≤ 0.12%', Cu: '≤ 0.40%', V: '≤ 0.08%', Nb: '≤ 0.02%' },
    mechanicalProps: { tensile: '415 - 585 MPa (60 - 85 ksi)', yield: '≥ 240 MPa (35 ksi)', elongation: '≥ 30% (Longitudinal)', impactToughness: '≥ 18 J (13 ft-lbs) @ -45°C' },
    thermalLimits: 'Low-temperature service down to -45°C (-50°F)',
    corrosionNotes: 'Mated specifically with ASTM A333 Grade 6 pipe and ASTM A350 LF2 flanges for continuous low-temp toughness.',
    equivalents: { uns: 'UNS K03006', matchingPipe: 'ASTM A333 Gr. 6', matchingFlange: 'ASTM A350 LF2' },
    applications: ['Cryogenic gas fractionation plants', 'Propane and ethylene storage piping', 'Cold-climate compressor stations', 'Industrial refrigeration headers'],
  },
  'a516-gr-60': {
    slug: 'a516-gr-60',
    designation: 'ASTM A516 Grade 60 / ASME SA516 Gr. 60 Pressure Vessel Plate',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A516 / ASME SA516 Grade 60',
    family: 'Boiler & Pressure Vessel Quality Carbon Steel',
    overview: 'Normalized or controlled-rolled pressure vessel plate steel combining reliable 60–80 ksi tensile strength with high cold formability and low-temperature notch toughness.',
    chemicalComp: { C: '≤ 0.21 - 0.27% (thickness dep.)', Mn: '0.60 - 0.90%', P: '≤ 0.035%', S: '≤ 0.035%', Si: '0.15 - 0.40%' },
    mechanicalProps: { tensile: '415 - 550 MPa (60 - 80 ksi)', yield: '≥ 220 MPa (32 ksi)', elongation: '≥ 25% (2 in.) / ≥ 21% (8 in.)' },
    thermalLimits: 'Moderate to low-temperature welded pressure vessel duty',
    corrosionNotes: 'Superior resistance to brittle fracture when supplied Normalized and HIC tested for sour gas separators.',
    equivalents: { uns: 'UNS K02100', en: 'P265GH / P275NH' },
    applications: ['Boiler shells and pressure vessels', 'LP gas storage bullets', 'Heat exchanger tubesheets', 'Process separator drums'],
  },
  'a516-gr-70': {
    slug: 'a516-gr-70',
    designation: 'ASTM A516 Grade 70 / ASME SA516 Gr. 70 Pressure Vessel Plate',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A516 / ASME SA516 Grade 70',
    family: 'High-Strength Boiler Quality Carbon Steel Plate',
    overview: 'Higher-strength pressure vessel plate grade offering 70–90 ksi tensile strength, enabling lighter vessel wall thickness under ASME Section VIII Div. 1 & 2 designs.',
    chemicalComp: { C: '≤ 0.27 - 0.31% (thickness dep.)', Mn: '0.85 - 1.20%', P: '≤ 0.035%', S: '≤ 0.035%', Si: '0.15 - 0.40%' },
    mechanicalProps: { tensile: '485 - 620 MPa (70 - 90 ksi)', yield: '≥ 260 MPa (38 ksi)', elongation: '≥ 21% (2 in.) / ≥ 17% (8 in.)' },
    thermalLimits: 'Moderate to sub-ambient pressure vessel service (Normalized)',
    corrosionNotes: 'Widely specified with NACE TM0284 HIC testing and ultrasonic examination (ASTM A578) for sour refinery vessels.',
    equivalents: { uns: 'UNS K02700', en: 'P355GH / 1.0473' },
    applications: ['Refinery distillation columns', 'Sour crude pressure separators', 'High-pressure steam accumulators', 'Heavy fabricated storage spheres'],
  },
  'a194-2h': {
    slug: 'a194-2h',
    designation: 'ASTM A194 Grade 2H Heavy Hex Carbon Steel Nuts',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A194 / ASME SA194 Grade 2H',
    family: 'Quenched & Tempered Heavy Hex Bolting Steel',
    overview: 'Quenched and tempered medium-carbon heavy hex nuts engineered to develop full proof-load strength (175 ksi mandrel test) without thread stripping when paired with A193 B7 studs.',
    chemicalComp: { C: '≥ 0.40%', Mn: '≤ 1.00%', P: '≤ 0.040%', S: '≤ 0.050%', Si: '≤ 0.40%' },
    mechanicalProps: { proofLoad: '175 ksi (1,205 MPa) mandrel proof load stress', hardness: '248 - 327 HBW (≤ 1-1/2") / 24 - 35 HRC' },
    thermalLimits: 'High-pressure / high-temperature bolting assembly up to 425°C',
    corrosionNotes: 'Supplied black oxide, hot-dip galvanized, zinc plated, or PTFE fluoropolymer coated for offshore corrosion defense.',
    equivalents: { matingStud: 'ASTM A193 Grade B7', din: 'DIN 934 / ASME B18.2.2' },
    applications: ['ASME B16.5 & B16.47 flange bolting', 'Pressure vessel channel covers', 'Valve bonnet closures', 'Heat exchanger gasket seating'],
  },
  'a325': {
    slug: 'a325',
    designation: 'ASTM F3125 Grade A325 High-Strength Structural Bolts',
    materialSlug: 'carbon-steel',
    standard: 'ASTM F3125 / A325 Type 1 (Heavy Hex Structural)',
    family: 'Quenched & Tempered Medium-Carbon Structural Steel',
    overview: 'Heat-treated structural heavy hex bolts engineered for high-shear and high-preload slip-critical steel-to-steel structural connections.',
    chemicalComp: { C: '0.30 - 0.52%', Mn: '≥ 0.60%', P: '≤ 0.035%', S: '≤ 0.040%', Si: '0.15 - 0.30%' },
    mechanicalProps: { tensile: '827 MPa min (120 ksi ≤ 1") / 724 MPa (> 1")', yield: '634 MPa min (92 ksi ≤ 1")', elongation: '≥ 14% (in 4D)' },
    thermalLimits: 'Ambient structural steelwork and civil bridge connections',
    corrosionNotes: 'Available in plain oil-finish, mechanical galvanized, or hot-dip galvanized with overtapped A563 DH nuts.',
    equivalents: { iso: 'ISO 898-1 Property Class 8.8 / 10.9 comparable', astm: 'ASTM F3125 Grade A325' },
    applications: ['Industrial pipe rack framing', 'Process plant structural girders', 'Bridge and refinery steel structures', 'Heavy equipment anchorages'],
  },
  'aisi-1018': {
    slug: 'aisi-1018',
    designation: 'AISI 1018 / ASTM A108 Low-Carbon Engineering Bar',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A108 / SAE AISI 1018',
    family: 'Free-Machining & Weldable Low-Carbon Steel',
    overview: 'Low-carbon bright steel bar combining good weldability, cold bending formability, and surface hardening (carburizing) capability for precision mechanical components.',
    chemicalComp: { C: '0.15 - 0.20%', Mn: '0.60 - 0.90%', P: '≤ 0.040%', S: '≤ 0.050%', Fe: 'Balance' },
    mechanicalProps: { tensile: '440 - 600 MPa (HR / Cold Drawn)', yield: '240 - 450 MPa (HR / Cold Drawn)', elongation: '15 - 25%', hardness: '126 - 180 HB' },
    thermalLimits: 'Ambient industrial shafting, pins, and welded structural parts',
    corrosionNotes: 'General carbon steel finish; typically oil-preserved, zinc-plated, or machined for enclosed lubrication assemblies.',
    equivalents: { en: '1.0401 (C15) / EN32B', din: 'CK15' },
    applications: ['Machined pins, dowels, and spacers', 'Tie rods and anchor studs', 'Case-hardened bushings', 'General engineering brackets'],
  },
  'aisi-1045': {
    slug: 'aisi-1045',
    designation: 'AISI 1045 / EN8 Medium-Carbon High-Tensile Bar',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A108 / A29 / SAE AISI 1045 (BS 970 EN8)',
    family: 'Medium-Carbon Heat-Treatable Shafting Steel',
    overview: 'Medium-carbon engineering bar offering elevated tensile strength and favorable response to flame or induction surface hardening for torque-transmitting shafts and gears.',
    chemicalComp: { C: '0.43 - 0.50%', Mn: '0.60 - 0.90%', P: '≤ 0.040%', S: '≤ 0.050%', Si: '0.10 - 0.35%', Fe: 'Balance' },
    mechanicalProps: { tensile: '565 - 655 MPa (HR / Cold Drawn)', yield: '310 - 585 MPa (HR / Cold Drawn)', elongation: '10 - 16%', hardness: '163 - 179 HB' },
    thermalLimits: 'Standard power transmission and ambient-to-warm machinery service',
    corrosionNotes: 'Higher hardenability than 1018; requires preheat and post-weld thermal control during structural welding.',
    equivalents: { en: '1.0503 (C45)', bs: 'BS 970 EN8 / 080M40' },
    applications: ['Hydraulic cylinder rods and axles', 'Machined gears and sprockets', 'High-tensile bolts and studs', 'Pump and motor drive shafts'],
  },

  // ADDITIONAL STAINLESS STEEL GRADES
  'a193-b8': {
    slug: 'a193-b8',
    designation: 'ASTM A193 Grade B8 / A194 Grade 8 (AISI 304) Bolting',
    materialSlug: 'stainless-steel',
    standard: 'ASTM A193 Grade B8 / ASME SA193 B8 (Nut: A194 Gr. 8)',
    family: 'Austenitic 304 Stainless Bolting Steel',
    overview: 'Carbide solution-treated (Class 1) and strain-hardened (Class 2) AISI 304 stainless steel stud bolts and hex bolts for corrosive process flange connections.',
    chemicalComp: { Cr: '18.0 - 20.0%', Ni: '8.0 - 11.0%', Mn: '≤ 2.00%', Si: '≤ 1.00%', C: '≤ 0.08%', P: '≤ 0.045%', S: '≤ 0.030%' },
    mechanicalProps: { tensile: '≥ 515 MPa (75 ksi Cl.1) / Up to 860 MPa (Cl.2)', yield: '≥ 205 MPa (30 ksi Cl.1) / Up to 690 MPa (Cl.2)', elongation: '≥ 30% (Cl.1)', hardness: '≤ 223 HBW (Cl.1) / ≤ 321 HBW (Cl.2)' },
    thermalLimits: 'Cryogenic down to -196°C up to 425°C',
    corrosionNotes: 'Carbide solution annealing resists intergranular corrosion in oxidizing chemical and sanitary bolting joints.',
    equivalents: { iso: 'ISO 3506 A2-70 / A2-80', matingNut: 'ASTM A194 Grade 8' },
    applications: ['Stainless flange stud bolting', 'Cryogenic valve bonnets', 'Food & beverage process vessels', 'Atmospheric marine bracing'],
  },
  'a193-b8m': {
    slug: 'a193-b8m',
    designation: 'ASTM A193 Grade B8M / A194 Grade 8M (AISI 316) Bolting',
    materialSlug: 'stainless-steel',
    standard: 'ASTM A193 Grade B8M / ASME SA193 B8M (Nut: A194 Gr. 8M)',
    family: 'Molybdenum-Bearing 316 Stainless Bolting Steel',
    overview: 'Molybdenum-alloyed AISI 316 stainless steel bolting manufactured in Class 1 annealed and Class 2 strain-hardened conditions for marine and chloride chemical piping.',
    chemicalComp: { Cr: '16.0 - 18.0%', Ni: '10.0 - 14.0%', Mo: '2.00 - 3.00%', Mn: '≤ 2.00%', Si: '≤ 1.00%', C: '≤ 0.08%', P: '≤ 0.045%', S: '≤ 0.030%' },
    mechanicalProps: { tensile: '≥ 515 MPa (75 ksi Cl.1) / Up to 760 MPa (Cl.2)', yield: '≥ 205 MPa (30 ksi Cl.1) / Up to 655 MPa (Cl.2)', elongation: '≥ 30% (Cl.1)', hardness: '≤ 223 HBW (Cl.1) / ≤ 321 HBW (Cl.2)' },
    thermalLimits: 'Cryogenic to 450°C chloride-bearing flange connections',
    corrosionNotes: '2–3% Molybdenum substantially lowers pitting and crevice corrosion around bolted flange gaskets.',
    equivalents: { iso: 'ISO 3506 A4-70 / A4-80', matingNut: 'ASTM A194 Grade 8M' },
    applications: ['Offshore deck flange bolting', 'Chemical reactor manway studs', 'Coastal waterworks piping joints', 'Pharmaceutical cleanroom vessels'],
  },
  '410': {
    slug: '410',
    designation: 'SS 410 / UNS S41000 Martensitic Stainless Steel',
    materialSlug: 'stainless-steel',
    standard: 'ASTM A276 / A479 / A240 Type 410',
    family: 'Heat-Treatable 12% Cr Martensitic Stainless Steel',
    overview: 'General-purpose 12% Chromium martensitic stainless steel combining atmospheric corrosion immunity with high wear hardness attainable via quench-and-temper heat treatment.',
    chemicalComp: { Cr: '11.50 - 13.50%', C: '0.08 - 0.15%', Mn: '≤ 1.00%', Si: '≤ 1.00%', Ni: '≤ 0.75%', P: '≤ 0.040%', S: '≤ 0.030%' },
    mechanicalProps: { tensile: '≥ 450 - 480 MPa (Annealed) / 650 - 880 MPa (QT)', yield: '≥ 205 - 275 MPa (Annealed)', elongation: '≥ 20% (Annealed)', hardness: '≤ 95 HRB (Annealed) / Up to 40 HRC (QT)' },
    thermalLimits: 'Useful mechanical service up to 650°C in non-aggressive steam/gas',
    corrosionNotes: 'Resists mildly corrosive atmospheres, fresh water, and dry steam; less pitting-resistant than 304/316 austenitic grades.',
    equivalents: { uns: 'UNS S41000', en: '1.4006 (X12Cr13)', din: 'X10Cr13' },
    applications: ['Gate & globe valve stems and trim', 'Centrifugal pump shafts', 'Steam turbine blades and spacers', 'Wear-resistant fasteners'],
  },

  // ADDITIONAL ALLOY STEEL PRODUCT GRADES (PIPING, FITTINGS, PLATES, BOLTING, BARS)
  'p5': {
    slug: 'p5',
    designation: 'ASTM A335 Grade P5 / ASME SA335 P5 (5Cr - 0.5Mo) Pipe',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A335 / ASME SA335 Grade P5',
    family: '5% Cr - 0.5% Mo Seamless Ferritic Alloy Pipe',
    overview: 'Seamless ferritic chrome-molybdenum boiler and refinery pipe engineered to resist high-temperature sulfidation and thermal cracking in crude distillation units.',
    chemicalComp: { Cr: '4.00 - 6.00%', Mo: '0.45 - 0.65%', C: '≤ 0.15%', Mn: '0.30 - 0.60%', Si: '≤ 0.50%', P: '≤ 0.025%', S: '≤ 0.025%' },
    mechanicalProps: { tensile: '≥ 415 MPa (60 ksi)', yield: '≥ 205 MPa (30 ksi)', elongation: '≥ 30% (Longitudinal) / ≥ 20% (Transverse)' },
    thermalLimits: 'Continuous high-temperature service up to 590°C',
    corrosionNotes: '5% Chromium significantly curbs hot sulfur and naphthenic corrosion compared to carbon or 1.25Cr steels.',
    equivalents: { uns: 'UNS K41545', en: '1.7362 (X11CrMo5)' },
    applications: ['Refinery vacuum tower transfer lines', 'Furnace heater coils', 'Thermal cracking units'],
  },
  'p9': {
    slug: 'p9',
    designation: 'ASTM A335 Grade P9 / ASME SA335 P9 (9Cr - 1Mo) Pipe',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A335 / ASME SA335 Grade P9',
    family: '9% Cr - 1% Mo Seamless Ferritic Alloy Pipe',
    overview: 'High-chromium ferritic-martensitic seamless alloy pipe offering superior oxidation resistance and hot sulfidation immunity in severe heater and superheater tubes.',
    chemicalComp: { Cr: '8.00 - 10.00%', Mo: '0.90 - 1.10%', C: '≤ 0.15%', Mn: '0.30 - 0.60%', Si: '0.25 - 1.00%', P: '≤ 0.025%', S: '≤ 0.025%' },
    mechanicalProps: { tensile: '≥ 415 MPa (60 ksi)', yield: '≥ 205 MPa (30 ksi)', elongation: '≥ 30% (Longitudinal) / ≥ 20% (Transverse)' },
    thermalLimits: 'Steam and process heater duty up to 620°C',
    corrosionNotes: '9% Chromium passivates strongly against sulfur-rich hydrocarbons and high-temperature steam oxidation.',
    equivalents: { uns: 'UNS K90941', en: '1.7386 (X11CrMo9-1)' },
    applications: ['Refinery fired heater tubes', 'Fluid catalytic cracker piping', 'High-temperature heat recovery exchangers'],
  },
  'p11': {
    slug: 'p11',
    designation: 'ASTM A335 Grade P11 / ASME SA335 P11 (1.25Cr - 0.5Mo) Pipe',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A335 / ASME SA335 P11 (Tube: A213 T11)',
    family: '1.25% Cr - 0.5% Mo Seamless Chrome-Moly Pipe',
    overview: 'Standard chromium-molybdenum seamless ferritic pipe offering elevated creep resistance and graphitization protection for medium-to-high temperature steam piping.',
    chemicalComp: { Cr: '1.00 - 1.50%', Mo: '0.44 - 0.65%', C: '0.05 - 0.15%', Mn: '0.30 - 0.60%', Si: '0.50 - 1.00%', P: '≤ 0.025%', S: '≤ 0.025%' },
    mechanicalProps: { tensile: '≥ 415 MPa (60 ksi)', yield: '≥ 205 MPa (30 ksi)', elongation: '≥ 30% (Longitudinal) / ≥ 20% (Transverse)' },
    thermalLimits: 'Continuous superheated steam operation up to 550°C',
    corrosionNotes: 'Resists hydrogen attack and thermal oxidation far beyond plain carbon steel limits.',
    equivalents: { uns: 'UNS K11597', en: '1.7335 (13CrMo4-5)' },
    applications: ['Power station steam headers', 'Boiler economizer & superheater lines', 'Petrochemical hydrotreater piping'],
  },
  'p22': {
    slug: 'p22',
    designation: 'ASTM A335 Grade P22 / ASME SA335 P22 (2.25Cr - 1Mo) Pipe',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A335 / ASME SA335 P22 (Tube: A213 T22)',
    family: '2.25% Cr - 1% Mo Seamless Chrome-Moly Pipe',
    overview: 'Heavy-duty chromium-molybdenum seamless pipe engineered for main steam lines and high-pressure refinery hydrogen headers up to 600°C.',
    chemicalComp: { Cr: '1.90 - 2.60%', Mo: '0.87 - 1.13%', C: '0.05 - 0.15%', Mn: '0.30 - 0.60%', Si: '≤ 0.50%', P: '≤ 0.025%', S: '≤ 0.025%' },
    mechanicalProps: { tensile: '≥ 415 MPa (60 ksi)', yield: '≥ 205 MPa (30 ksi)', elongation: '≥ 30% (Longitudinal) / ≥ 20% (Transverse)' },
    thermalLimits: 'High-pressure steam and syngas duty up to 600°C',
    corrosionNotes: 'Proven high-temperature hydrogen attack (HTHA) stability per API RP 941 Nelson Curves.',
    equivalents: { uns: 'UNS K21590', en: '1.7380 (10CrMo9-10)' },
    applications: ['Thermal power reheat steam piping', 'Refinery hydrocracker effluent lines', 'Ammonia synthesis headers'],
  },
  'p91': {
    slug: 'p91',
    designation: 'ASTM A335 Grade P91 / ASME SA335 P91 (Modified 9Cr-1Mo) Pipe',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A335 / ASME SA335 P91 (Tube: A213 T91)',
    family: 'Creep-Strength Enhanced 9Cr-1Mo-V-Nb Pipe',
    overview: 'Micro-alloyed martensitic CSEF seamless pipe delivering dramatic creep-rupture strength gains at 600–650°C, allowing substantial pipe wall and weight reductions.',
    chemicalComp: { Cr: '8.00 - 9.50%', Mo: '0.85 - 1.05%', V: '0.18 - 0.25%', Nb: '0.06 - 0.10%', N: '0.03 - 0.07%', C: '0.08 - 0.12%', Mn: '0.30 - 0.60%', Si: '0.20 - 0.50%' },
    mechanicalProps: { tensile: '585 - 760 MPa (85 - 110 ksi)', yield: '≥ 415 MPa (60 ksi)', elongation: '≥ 20%' },
    thermalLimits: 'Ultra-supercritical steam service up to 650°C',
    corrosionNotes: 'Lower thermal expansion coefficient than 300-series austenitics minimizes fatigue cracking at steam headers.',
    equivalents: { uns: 'UNS K90901', en: '1.4903 (X10CrMoVNb9-1)' },
    applications: ['Ultra-supercritical power boiler headers', 'HRSG high-pressure steam leads', 'Combined-cycle steam piping'],
  },
  'wp5': {
    slug: 'wp5',
    designation: 'ASTM A234 Grade WP5 / ASME SA234 WP5 Fittings',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A234 WP5 / ASME B16.9',
    family: '5% Cr - 0.5% Mo Wrought Fitting Steel',
    overview: 'Wrought 5Cr-0.5Mo alloy steel butt-weld elbows, tees, and reducers matched with ASTM A335 P5 pipe for sulfidation-resistant refinery heater lines.',
    chemicalComp: { Cr: '4.00 - 6.00%', Mo: '0.44 - 0.65%', C: '≤ 0.15%', Mn: '0.30 - 0.60%', Si: '≤ 0.50%', P: '≤ 0.040%', S: '≤ 0.030%' },
    mechanicalProps: { tensile: '415 - 585 MPa (Cl.1) / 520 - 690 MPa (Cl.3)', yield: '≥ 205 MPa (Cl.1) / ≥ 310 MPa (Cl.3)', elongation: '≥ 30% (Longitudinal)' },
    thermalLimits: 'Elevated refinery thermal cracking service up to 590°C',
    corrosionNotes: 'Resistant to hot sour crude sulfur corrosion when supplied with PWHT.',
    equivalents: { uns: 'UNS K41545', matchingPipe: 'ASTM A335 P5' },
    applications: ['Crude vacuum unit bends', 'Furnace heater manifold tees', 'Refinery catalyst transfer lines'],
  },
  'wp9': {
    slug: 'wp9',
    designation: 'ASTM A234 Grade WP9 / ASME SA234 WP9 Fittings',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A234 WP9 / ASME B16.9',
    family: '9% Cr - 1% Mo Wrought Fitting Steel',
    overview: 'Seamless and welded 9Cr-1Mo butt-weld pipe fittings engineered to match ASTM A335 P9 piping in high-sulfur and oxidizing high-temperature circuits.',
    chemicalComp: { Cr: '8.00 - 10.00%', Mo: '0.90 - 1.10%', C: '≤ 0.15%', Mn: '0.30 - 0.60%', Si: '≤ 1.00%', P: '≤ 0.030%', S: '≤ 0.030%' },
    mechanicalProps: { tensile: '415 - 585 MPa (Cl.1) / 520 - 690 MPa (Cl.3)', yield: '≥ 205 MPa (Cl.1) / ≥ 310 MPa (Cl.3)', elongation: '≥ 22% (Longitudinal) / ≥ 14% (Transverse)' },
    thermalLimits: 'High-temperature heater headers up to 620°C',
    corrosionNotes: 'High chromium passivity reduces scale spallation and sulfidation wastage.',
    equivalents: { uns: 'UNS K90941', matchingPipe: 'ASTM A335 P9' },
    applications: ['Refinery heater return bends', 'Coker unit vapor headers', 'High-temp sour oil transfer lines'],
  },
  'wp11': {
    slug: 'wp11',
    designation: 'ASTM A234 Grade WP11 / ASME SA234 WP11 Fittings',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A234 WP11 / ASME B16.9',
    family: '1.25% Cr - 0.5% Mo Wrought Fitting Steel',
    overview: 'Normalized and tempered 1.25Cr-0.5Mo wrought butt-weld fittings engineered to pair with ASTM A335 P11 power plant and refinery process piping.',
    chemicalComp: { Cr: '1.00 - 1.50%', Mo: '0.44 - 0.65%', C: '0.05 - 0.15%', Mn: '0.30 - 0.60%', Si: '0.50 - 1.00%' },
    mechanicalProps: { tensile: '415 - 585 MPa (Cl.1) / 485 - 655 MPa (Cl.2)', yield: '≥ 205 MPa (Cl.1) / ≥ 275 MPa (Cl.2)', elongation: '≥ 22% (Longitudinal)' },
    thermalLimits: 'Superheated steam headers up to 550°C',
    corrosionNotes: 'Supplied Normalized and Tempered with post-weld heat treatment capability for creep stability.',
    equivalents: { uns: 'UNS K11597', matchingPipe: 'ASTM A335 P11' },
    applications: ['Power plant steam distribution elbows', 'Hydrotreater charge reducers', 'Boiler header branch tees'],
  },
  'wp22': {
    slug: 'wp22',
    designation: 'ASTM A234 Grade WP22 / ASME SA234 WP22 Fittings',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A234 WP22 / ASME B16.9',
    family: '2.25% Cr - 1% Mo Wrought Fitting Steel',
    overview: 'Wrought 2.25Cr-1Mo pipe fittings designed for seamless alignment with ASTM A335 P22 main steam lines and high-pressure hydrogen process circuits.',
    chemicalComp: { Cr: '1.90 - 2.60%', Mo: '0.87 - 1.13%', C: '0.05 - 0.15%', Mn: '0.30 - 0.60%', Si: '≤ 0.50%' },
    mechanicalProps: { tensile: '415 - 585 MPa (Cl.1) / 585 - 760 MPa (Cl.3)', yield: '≥ 205 MPa (Cl.1) / ≥ 415 MPa (Cl.3)', elongation: '≥ 22% (Cl.1)' },
    thermalLimits: 'High-pressure steam and syngas service up to 600°C',
    corrosionNotes: 'High resistance to hydrogen attack and elevated-temperature creep deformation.',
    equivalents: { uns: 'UNS K21590', matchingPipe: 'ASTM A335 P22' },
    applications: ['Hydroprocessing reactor tie-ins', 'Power generation steam headers', 'Syngas reformer fittings'],
  },
  'wp91': {
    slug: 'wp91',
    designation: 'ASTM A234 Grade WP91 / ASME SA234 WP91 Fittings',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A234 WP91 / ASME B16.9',
    family: 'Modified 9Cr-1Mo-V-Nb Wrought Fitting Steel',
    overview: 'Normalized and tempered Modified 9Cr-1Mo-V-Nb wrought butt-weld fittings offering ultra-high creep strength matched with ASTM A335 P91 power piping.',
    chemicalComp: { Cr: '8.00 - 9.50%', Mo: '0.85 - 1.05%', V: '0.18 - 0.25%', Nb: '0.06 - 0.10%', N: '0.03 - 0.07%', C: '0.08 - 0.12%' },
    mechanicalProps: { tensile: '585 - 760 MPa (85 - 110 ksi)', yield: '≥ 415 MPa (60 ksi)', elongation: '≥ 20%' },
    thermalLimits: 'Ultra-supercritical steam service up to 650°C',
    corrosionNotes: 'Tight heat-treatment windows guarantee martensitic CSEF toughness across heavy-wall elbows and tees.',
    equivalents: { uns: 'UNS K90901', matchingPipe: 'ASTM A335 P91' },
    applications: ['Supercritical main steam elbows & tees', 'Turbine bypass headers', 'HRSG high-pressure collectors'],
  },
  'a387-gr-11': {
    slug: 'a387-gr-11',
    designation: 'ASTM A387 Grade 11 / ASME SA387 Gr. 11 Chrome-Moly Plate',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A387 / ASME SA387 Grade 11 (Class 1 & 2)',
    family: '1.25% Cr - 0.5% Mo Pressure Vessel Plate',
    overview: 'Chromium-molybdenum alloy steel plate specified for welded boilers and pressure vessels operating at elevated temperatures requiring oxidation and creep stability.',
    chemicalComp: { Cr: '1.00 - 1.50%', Mo: '0.45 - 0.65%', C: '0.05 - 0.17%', Mn: '0.40 - 0.65%', Si: '0.50 - 0.80%', P: '≤ 0.035%', S: '≤ 0.035%' },
    mechanicalProps: { tensile: '415 - 585 MPa (Cl.1) / 515 - 690 MPa (Cl.2)', yield: '≥ 205 MPa (Cl.1) / ≥ 310 MPa (Cl.2)', elongation: '≥ 18% (2 in.)' },
    thermalLimits: 'Elevated-temperature pressure vessels up to 550°C',
    corrosionNotes: 'Resistant to sour elevated-temperature environments and high-pressure hydrogen in Class 2 normalized & tempered form.',
    equivalents: { uns: 'UNS K11789', en: '13CrMo4-5 (1.7335)' },
    applications: ['Refinery heat exchanger shells', 'Elevated temperature pressure drums', 'Boiler steam drums'],
  },
  'a387-gr-22': {
    slug: 'a387-gr-22',
    designation: 'ASTM A387 Grade 22 / ASME SA387 Gr. 22 Chrome-Moly Plate',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A387 / ASME SA387 Grade 22 (Class 1 & 2)',
    family: '2.25% Cr - 1% Mo Pressure Vessel Plate',
    overview: 'High-integrity 2.25Cr-1Mo chrome-molybdenum plate designed for thick-wall hydroprocessing reactors and high-temperature refinery pressure vessels.',
    chemicalComp: { Cr: '2.00 - 2.50%', Mo: '0.90 - 1.10%', C: '0.05 - 0.15%', Mn: '0.30 - 0.60%', Si: '≤ 0.50%', P: '≤ 0.035%', S: '≤ 0.035%' },
    mechanicalProps: { tensile: '415 - 585 MPa (Cl.1) / 515 - 690 MPa (Cl.2)', yield: '≥ 205 MPa (Cl.1) / ≥ 310 MPa (Cl.2)', elongation: '≥ 18% (2 in.)' },
    thermalLimits: 'High-temperature hydrogen reactors up to 600°C',
    corrosionNotes: 'Industry standard vessel plate for high-temperature hydrogen attack resistance.',
    equivalents: { uns: 'UNS K21590', en: '10CrMo9-10 (1.7380)' },
    applications: ['Hydrocracker & hydrotreater shells', 'Catalytic reforming reactors', 'High-pressure steam accumulators'],
  },
  'a193-b7m': {
    slug: 'a193-b7m',
    designation: 'ASTM A193 Grade B7M Sour-Service Alloy Stud Bolts',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A193 / ASME SA193 Grade B7M (NACE MR0175)',
    family: 'Hardness-Controlled Cr-Mo Sour Service Bolting',
    overview: 'Chromium-molybdenum bolting tempered at higher temperature with 100% lot hardness testing capped at 235 HBW / 99 HRB to prevent sulfide stress cracking in H2S exposure.',
    chemicalComp: { C: '0.37 - 0.49%', Mn: '0.65 - 1.10%', Cr: '0.75 - 1.20%', Mo: '0.15 - 0.25%', Si: '0.15 - 0.35%', P: '≤ 0.035%', S: '≤ 0.040%' },
    mechanicalProps: { tensile: '≥ 690 MPa (100 ksi, ≤ 4 in.)', yield: '≥ 550 MPa (80 ksi, ≤ 4 in.)', elongation: '≥ 18% (in 4D)', hardness: '200 - 235 HBW (≤ 99 HRB)' },
    thermalLimits: 'Sour service bolting from -29°C to 450°C',
    corrosionNotes: 'Meets NACE MR0175 / ISO 15156 limits against sulfide stress cracking (SSC); typically mated with ASTM A194 Gr. 2HM nuts.',
    equivalents: { uns: 'Modified AISI 4140 Cr-Mo', matingNut: 'ASTM A194 Grade 2HM' },
    applications: ['Sour oil & gas wellhead flanges', 'H2S refinery separator vessels', 'Acid gas sweetening units'],
  },
  'a193-b16': {
    slug: 'a193-b16',
    designation: 'ASTM A193 Grade B16 High-Temp Cr-Mo-V Stud Bolts',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A193 / ASME SA193 Grade B16',
    family: 'Cr-Mo-V High-Temperature Bolting Alloy Steel',
    overview: 'Quenched and tempered chromium-molybdenum-vanadium bolting alloy engineered for superior creep relaxation resistance at temperatures up to 590°C (1100°F).',
    chemicalComp: { C: '0.36 - 0.47%', Mn: '0.45 - 0.70%', Cr: '0.80 - 1.15%', Mo: '0.50 - 0.65%', V: '0.25 - 0.35%', Si: '0.15 - 0.35%', Al: '≤ 0.015%' },
    mechanicalProps: { tensile: '≥ 860 MPa (125 ksi ≤ 2.5") / ≥ 760 MPa (2.5–4")', yield: '≥ 725 MPa (105 ksi ≤ 2.5") / ≥ 655 MPa (2.5–4")', elongation: '≥ 18% (≤ 2.5")', hardness: '≤ 321 HBW (35 HRC max)' },
    thermalLimits: 'Elevated-temperature turbine and boiler joints up to 590°C',
    corrosionNotes: 'Vanadium addition prevents bolt preload loss from thermal creep in long-term steam turbine service.',
    equivalents: { uns: 'Cr-Mo-V Bolting Steel', matingNut: 'ASTM A194 Grade 4 / Grade 7' },
    applications: ['Steam turbine casing bolting', 'Main boiler stop valve covers', 'High-temperature heat exchanger flanges'],
  },
  'a194-7': {
    slug: 'a194-7',
    designation: 'ASTM A194 Grade 7 Cr-Mo Heavy Hex Alloy Nuts',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A194 / ASME SA194 Grade 7',
    family: 'Quenched & Tempered AISI 4140 Cr-Mo Nut Steel',
    overview: 'Chromium-molybdenum alloy steel heavy hex nuts engineered for high-pressure and elevated/low-temperature bolted assemblies.',
    chemicalComp: { C: '0.37 - 0.49%', Mn: '0.65 - 1.10%', Cr: '0.75 - 1.20%', Mo: '0.15 - 0.25%', Si: '0.15 - 0.35%', P: '≤ 0.035%', S: '≤ 0.040%' },
    mechanicalProps: { proofLoad: '150 ksi heavy hex mandrel proof test capability', hardness: '248 - 327 HBW (24 - 35 HRC)' },
    thermalLimits: 'Paired with Grade B7/B16 bolts in high-pressure vessels and sub-zero (L7) assemblies',
    corrosionNotes: 'Retains strength over wider thermal ranges than Grade 2H carbon nuts.',
    equivalents: { uns: 'AISI 4140 Nut Spec', matingBolt: 'ASTM A193 B7 / B16 or A320 L7' },
    applications: ['Power plant main steam flanges', 'High-pressure valve closures', 'Cryogenic/sub-zero vessel bolting (with Gr.7L)'],
  },
  'aisi-4140': {
    slug: 'aisi-4140',
    designation: 'AISI 4140 / EN19 Chrome-Moly Alloy Round Bar',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A29 / A322 / A193 / BS 970 EN19',
    family: '4140 Chromium-Molybdenum Engineering Alloy Steel',
    overview: 'Versatile quenched-and-tempered Cr-Mo engineering bar offering high fatigue endurance, deep hardenability, and strong toughness for heavy shafts and instrumentation bodies.',
    chemicalComp: { C: '0.38 - 0.43%', Mn: '0.75 - 1.00%', Cr: '0.80 - 1.10%', Mo: '0.15 - 0.25%', Si: '0.15 - 0.30%', P: '≤ 0.035%', S: '≤ 0.040%' },
    mechanicalProps: { tensile: '655 - 785 MPa (Annealed) / 835 - 1080 MPa (QT)', yield: '415 - 585 MPa (Annealed) / 655 - 900 MPa (QT)', elongation: '15 - 25%', hardness: '~197 HB (Annealed)' },
    thermalLimits: 'High-stress structural and power transmission service',
    corrosionNotes: 'Superior hardenability and torsional fatigue life compared to plain medium-carbon bars.',
    equivalents: { en: '1.7225 (42CrMo4)', bs: 'BS 970 EN19 / 709M40' },
    applications: ['Downhole drill collars & couplings', 'High-pressure valve stems', 'Hydraulic piston rods & spindles', 'Stud bolt feedstock'],
  },
  'aisi-4340': {
    slug: 'aisi-4340',
    designation: 'AISI 4340 / EN24 Ni-Cr-Mo High-Toughness Bar',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A29 / A322 / AMS 6415 / BS 970 EN24',
    family: '4340 Nickel-Chromium-Molybdenum Ultra-Tough Steel',
    overview: 'Nickel-chromium-molybdenum alloy steel providing exceptional deep through-hardening and notched impact toughness under extreme cyclic fatigue loads.',
    chemicalComp: { Ni: '1.65 - 2.00%', Cr: '0.70 - 0.90%', Mo: '0.20 - 0.30%', C: '0.38 - 0.43%', Mn: '0.65 - 0.85%', Si: '0.15 - 0.35%', P: '≤ 0.035%', S: '≤ 0.040%' },
    mechanicalProps: { tensile: '≥ 745 MPa (Annealed) / 930 - 1080 MPa (QT)', yield: '≥ 470 MPa (Annealed) / 850 - 1000 MPa (QT)', elongation: '16 - 22%', hardness: '~217 HB (Annealed) / 28 - 34 HRC (QT)' },
    thermalLimits: 'Heavy-section shock & dynamic cyclic torque transmission',
    corrosionNotes: 'Nickel content preserves fracture toughness across thick bar diameters even at lower ambient temperatures.',
    equivalents: { en: '1.6582 (34CrNiMo6)', bs: 'BS 970 EN24 / 817M40' },
    applications: ['Heavy power transmission gears', 'Aerospace structural shafting', 'Forging die blocks', 'High-load coupling shafts'],
  },

  // ADDITIONAL NICKEL, INCONEL, HIGH-ALLOY, COPPER & ALUMINIUM GRADES
  'nickel-200': {
    slug: 'nickel-200',
    designation: 'Nickel 200 / UNS N02200 Commercially Pure Wrought Nickel',
    materialSlug: 'nickel-alloys',
    standard: 'ASTM B564 / B160 / B161 / B162 / B163 / B366',
    family: 'Commercially Pure Wrought Nickel (≥ 99.0% Ni)',
    overview: 'Pure wrought nickel offering exceptional resistance to caustic alkalis (including boiling NaOH/KOH), dry halogens, food-grade organic acids, and reducing media up to 315°C.',
    chemicalComp: { Ni: '≥ 99.0%', C: '≤ 0.15%', Mn: '≤ 0.35%', Fe: '≤ 0.40%', Cu: '≤ 0.25%', Si: '≤ 0.35%', S: '≤ 0.01%' },
    mechanicalProps: { tensile: '≥ 414 MPa (60 ksi)', yield: '≥ 103 MPa (15 ksi)', elongation: '≥ 40%' },
    thermalLimits: 'Continuous process service up to 315°C (600°F)',
    corrosionNotes: 'Practically immune to intergranular caustic embrittlement and alkaline chloride attack at moderate temperatures.',
    equivalents: { uns: 'UNS N02200', en: '2.4066 / 2.4060' },
    applications: ['Caustic soda evaporators', 'Synthetic fiber processing reactors', 'Fluorine & dry halogen handling', 'Electronic & magnetostrictive parts'],
  },
  'nickel-201': {
    slug: 'nickel-201',
    designation: 'Nickel 201 / UNS N02201 Low-Carbon Wrought Nickel',
    materialSlug: 'nickel-alloys',
    standard: 'ASTM B564 / B160 / B161 / B162 / B163 / B366',
    family: 'Low-Carbon (≤ 0.02%) High-Temp Wrought Nickel',
    overview: 'Low-carbon (0.02% max) pure wrought nickel engineered to prevent carbon graphitization and intergranular embrittlement during continuous service above 315°C (600°F).',
    chemicalComp: { Ni: '≥ 99.0%', C: '≤ 0.02%', Mn: '≤ 0.35%', Fe: '≤ 0.40%', Cu: '≤ 0.25%', Si: '≤ 0.35%', S: '≤ 0.01%' },
    mechanicalProps: { tensile: '≥ 380 MPa (55 ksi)', yield: '≥ 103 MPa (15 ksi)', elongation: '≥ 40%' },
    thermalLimits: 'Recommended over Nickel 200 for operating temperatures above 315°C (up to ~650°C)',
    corrosionNotes: 'Retains resistance to concentrated caustic alkalis and dry hydrogen chloride at elevated reactor temperatures.',
    equivalents: { uns: 'UNS N02201', en: '2.4068 / 2.4061' },
    applications: ['High-temperature caustic concentrators', 'Combustion boats and thermal retorts', 'Chlorination reactor headers', 'Molten caustic fusion vessels'],
  },
  'incoloy-800': {
    slug: 'incoloy-800',
    designation: 'Incoloy 800 / UNS N08800 High-Temp Ni-Fe-Cr Alloy',
    materialSlug: 'nickel-alloys',
    standard: 'ASTM B564 / B407 / B408 / B409',
    family: 'Austenitic Nickel-Iron-Chromium Heat-Resistant Alloy',
    overview: 'Solid-solution Fe-Ni-Cr alloy designed to maintain structural integrity, oxidation immunity, and carburization resistance during prolonged exposure to furnace temperatures.',
    chemicalComp: { Ni: '30.0 - 35.0%', Cr: '19.0 - 23.0%', Fe: '≥ 39.5%', C: '≤ 0.10%', Al: '0.15 - 0.60%', Ti: '0.15 - 0.60%', Mn: '≤ 1.50%', Si: '≤ 1.00%', Cu: '≤ 0.75%' },
    mechanicalProps: { tensile: '≥ 520 MPa (75 ksi)', yield: '≥ 205 MPa (30 ksi)', elongation: '≥ 30%' },
    thermalLimits: 'Resists scaling, carburization, and sigma embrittlement up to 800°C (1472°F)',
    corrosionNotes: 'Immune to chloride stress corrosion cracking and polythionic acid attack in petrochemical steam reformers.',
    equivalents: { uns: 'UNS N08800', en: '1.4876 (X10NiCrAlTi32-21)' },
    applications: ['Steam methane reformer pigtails', 'Heat treatment furnace muffles', 'Ethylene pyrolysis tubing', 'Power plant superheater headers'],
  },
  'incoloy-825': {
    slug: 'incoloy-825',
    designation: 'Incoloy 825 / UNS N08825 Corrosion-Resistant Alloy',
    materialSlug: 'nickel-alloys',
    standard: 'ASTM B564 / B423 / B424 / B425 / B366',
    family: 'Ni-Fe-Cr-Mo-Cu Acid & Sour-Gas Alloy',
    overview: 'Titanium-stabilized nickel-iron-chromium alloy enhanced with Molybdenum and Copper to withstand both oxidizing and reducing sulfuric/phosphoric acids and sour wellhead fluids.',
    chemicalComp: { Ni: '38.0 - 46.0%', Cr: '19.5 - 23.5%', Mo: '2.50 - 3.50%', Cu: '1.50 - 3.00%', Ti: '0.60 - 1.20%', Fe: '≥ 22.0%', C: '≤ 0.05%', Mn: '≤ 1.00%', Si: '≤ 0.50%' },
    mechanicalProps: { tensile: '≥ 586 MPa (85 ksi)', yield: '≥ 241 MPa (35 ksi)', elongation: '≥ 30%' },
    thermalLimits: 'Aqueous corrosion and sour gas containment up to 540°C',
    corrosionNotes: 'Titanium stabilization prevents weld-zone sensitization; resists sulfuric acid up to 40% concentration and phosphoric acid.',
    equivalents: { uns: 'UNS N08825', en: '2.4858 (NiCr21Mo)' },
    applications: ['Oil & gas sour wellhead manifolds', 'Sulfuric & phosphoric acid pickling equipment', 'Nuclear fuel reprocessing piping', 'Pollution control scrubbers'],
  },
  'alloy-20': {
    slug: 'alloy-20',
    designation: 'Alloy 20 / Carpenter 20 / UNS N08020',
    materialSlug: 'high-alloy',
    standard: 'ASTM B462 / B463 / B473 / B729 / B366',
    family: 'Copper-Molybdenum-Stabilized Sulfuric Acid Alloy',
    overview: 'Niobium-stabilized austenitic nickel-iron-chromium alloy specifically engineered for supreme resistance against hot sulfuric acid, nitric acid mixtures, and pitting chlorides.',
    chemicalComp: { Ni: '32.0 - 38.0%', Cr: '19.0 - 21.0%', Mo: '2.00 - 3.00%', Cu: '3.00 - 4.00%', Nb: '8×C to 1.00%', C: '≤ 0.07%', Mn: '≤ 2.00%', Si: '≤ 1.00%', Fe: 'Balance' },
    mechanicalProps: { tensile: '≥ 551 MPa (80 ksi)', yield: '≥ 241 MPa (35 ksi)', elongation: '≥ 30%' },
    thermalLimits: 'Chemical process piping up to ~500°C in non-sensitizing zones',
    corrosionNotes: 'Niobium (Columbium) minimizes carbide precipitation during welding, maintaining as-welded sulfuric acid immunity.',
    equivalents: { uns: 'UNS N08020', en: '2.4660 (NiCr20CuMo)' },
    applications: ['Sulfuric acid heat exchangers & piping', 'Pharmaceutical and dye synthesis reactors', 'Acid pickling & electroplating tanks', 'Synthetic rubber processing'],
  },
  'inconel-601': {
    slug: 'inconel-601',
    designation: 'Inconel 601 / UNS N06601 Aluminium-Modified Superalloy',
    materialSlug: 'inconel',
    standard: 'ASTM B166 / B168 / B167 / B163 / B564',
    family: 'High-Temperature Oxidation & Scaling Superalloy',
    overview: 'Nickel-chromium-iron alloy fortified with 1.0–1.7% Aluminium to form a tightly adherent protective oxide scale resistant to spalling under extreme thermal cycling.',
    chemicalComp: { Ni: '58.0 - 63.0%', Cr: '21.0 - 25.0%', Al: '1.00 - 1.70%', C: '≤ 0.10%', Mn: '≤ 1.00%', Si: '≤ 0.50%', Cu: '≤ 1.00%', Fe: 'Balance' },
    mechanicalProps: { tensile: '≥ 550 MPa (80 ksi)', yield: '≥ 205 MPa (30 ksi)', elongation: '≥ 30%' },
    thermalLimits: 'Cyclic high-temperature oxidation service up to 1100–1200°C',
    corrosionNotes: 'Adherent alumina-chromia protective film prevents spallation during repetitive heating and quenching.',
    equivalents: { uns: 'UNS N06601', en: '2.4851 (NiCr23Fe)' },
    applications: ['Heat-treating furnace radiant tubes', 'Thermal oxidizer & flare tip nozzles', 'Gas turbine combustor shrouds', 'Petrochemical catalyst grids'],
  },
  'smo-254': {
    slug: 'smo-254',
    designation: '254 SMO / UNS S31254 (ASTM A182 F44) 6-Mo Super-Austenitic',
    materialSlug: 'high-alloy',
    standard: 'ASTM A182 F44 / A240 / A312 / A276 / A479',
    family: '6% Molybdenum Super-Austenitic Stainless Steel',
    overview: 'High-molybdenum (6.0–6.5%) super-austenitic stainless steel nitrogen-strengthened for seawater desalination, flue gas desulfurization, and severe chloride halogens.',
    chemicalComp: { Cr: '19.5 - 20.5%', Ni: '17.5 - 18.5%', Mo: '6.00 - 6.50%', N: '0.18 - 0.25%', Cu: '0.50 - 1.00%', C: '≤ 0.020%', Mn: '≤ 1.00%', Fe: 'Balance' },
    mechanicalProps: { tensile: '≥ 650 MPa (94 ksi)', yield: '≥ 300 MPa (43.5 ksi)', elongation: '≥ 35%' },
    thermalLimits: 'Aggressive brine and acidic chloride process duty up to 400°C',
    corrosionNotes: 'PREN ≥ 42.5, matching super duplex pitting resistance within an entirely non-magnetic FCC austenitic matrix.',
    equivalents: { uns: 'UNS S31254', en: '1.4547 (X1CrNiMoCuN20-18-7)', astm: 'ASTM A182 F44' },
    applications: ['Seawater cooling & ballast piping', 'Pulp bleach plant washers', 'FGD scrubber mist eliminators', 'Tall oil & halide chemical columns'],
  },
  'al-6xn': {
    slug: 'al-6xn',
    designation: 'AL-6XN / UNS N08367 6-Mo Super-Austenitic Alloy',
    materialSlug: 'high-alloy',
    standard: 'ASTM B688 / B691 / B462 / A240 / A312 / A479',
    family: 'High-Nickel 6-Mo Super-Austenitic Alloy',
    overview: 'Nitrogen-enhanced 24Ni-21Cr-6.5Mo super-austenitic alloy offering exceptional resistance to chloride pitting, crevice corrosion, and non-oxidizing halide acids.',
    chemicalComp: { Ni: '23.5 - 25.5%', Cr: '20.0 - 22.0%', Mo: '6.00 - 7.00%', N: '0.18 - 0.25%', C: '≤ 0.030%', Mn: '≤ 2.00%', Si: '≤ 1.00%', Cu: '≤ 0.75%', Fe: 'Balance' },
    mechanicalProps: { tensile: '≥ 655 MPa (95 ksi)', yield: '≥ 310 MPa (45 ksi)', elongation: '≥ 30%' },
    thermalLimits: 'Corrosive chemical and bio-pharma piping up to ~425°C',
    corrosionNotes: 'High Nickel and Molybdenum resist stress corrosion cracking and localized pitting in hot concentrated brines.',
    equivalents: { uns: 'UNS N08367', astm: 'ASTM B688 / B691 / A182' },
    applications: ['Pharmaceutical high-purity WFI systems', 'Flue gas desulfurization ducting', 'Offshore seawater heat exchangers', 'Reverse osmosis desalination headers'],
  },
  'alloy-28': {
    slug: 'alloy-28',
    designation: 'Alloy 28 / Sanicro 28 / UNS N08028',
    materialSlug: 'high-alloy',
    standard: 'ASTM B668 / B709 / B829',
    family: 'High-Alloy Austenitic Ni-Cr-Mo-Cu Steel (27Cr - 31Ni)',
    overview: 'Multi-purpose austenitic alloy engineered specifically for wet-process phosphoric acid evaporators, concentrated sulfuric acid, and sour oil/gas downhole production.',
    chemicalComp: { Ni: '27.0 - 31.0%', Cr: '26.0 - 28.0%', Mo: '3.00 - 4.00%', Cu: '0.60 - 1.40%', C: '≤ 0.020%', Mn: '≤ 2.00%', Si: '≤ 0.70%', Fe: 'Balance' },
    mechanicalProps: { tensile: '500 - 750 MPa (72 - 108 ksi)', yield: '≥ 220 MPa (32 ksi)', elongation: '≥ 35%' },
    thermalLimits: 'Acid evaporation and sour downhole piping up to ~400°C',
    corrosionNotes: '27% Chromium + 3.5% Molybdenum prevents intergranular corrosion and chloride SCC in wet phosphoric acid slurries.',
    equivalents: { uns: 'UNS N08028', en: '1.4563 (X1NiCrMoCu31-27-4)', brand: 'Sanicro 28' },
    applications: ['Phosphoric acid evaporator heat exchangers', 'Sour oil & gas downhole tubing', 'Sulfuric acid absorption systems', 'Seawater coolers'],
  },
  'c12200': {
    slug: 'c12200',
    designation: 'UNS C12200 (DHP Copper) Deoxidized Seamless Tube Copper',
    materialSlug: 'copper-alloys',
    standard: 'ASTM B111 / B42 / B75 / B88 / B152 UNS C12200',
    family: 'Phosphorus-Deoxidized High-Residual Phosphorus Copper',
    overview: '99.9% minimum copper deoxidized with controlled phosphorus (0.015–0.040%) to prevent hydrogen embrittlement during brazing and high-integrity tube welding.',
    chemicalComp: { 'Cu+Ag': '≥ 99.9%', P: '0.015 - 0.040%' },
    mechanicalProps: { tensile: '215 - 275 MPa (Annealed)', yield: '≤ 140 MPa (Annealed)', elongation: '≥ 25% (Annealed)' },
    thermalLimits: 'High-efficiency heat transfer and cryogenic-to-200°C plumbing & condenser tubes',
    corrosionNotes: 'Immune to hydrogen embrittlement during oxy-fuel brazing; high resistance to fresh water and atmospheric oxidation.',
    equivalents: { uns: 'UNS C12200', en: 'Cu-DHP (CW024A)', jis: 'C1220' },
    applications: ['Industrial chiller & condenser tubing', 'Compressed medical & specialty gas piping', 'Brazed heat exchanger headers', 'HVAC & refrigeration coils'],
  },
  '6061-t6': {
    slug: '6061-t6',
    designation: 'Aluminium 6061-T6 / UNS A96061',
    materialSlug: 'aluminium',
    standard: 'ASTM B209 / B211 / B221 / B241 / B247 6061-T6',
    family: 'Precipitation-Hardened Al-Mg-Si Structural Alloy',
    overview: 'Solution heat-treated and artificially aged Al-Mg-Si alloy offering the optimal combination of structural strength, weldability, and atmospheric corrosion resistance.',
    chemicalComp: { Mg: '0.80 - 1.20%', Si: '0.40 - 0.80%', Cu: '0.15 - 0.40%', Cr: '0.04 - 0.35%', Fe: '≤ 0.70%', Mn: '≤ 0.15%', Zn: '≤ 0.25%', Al: 'Balance' },
    mechanicalProps: { tensile: '≥ 290 MPa (42 ksi)', yield: '≥ 276 MPa (40 ksi) typical', elongation: '10 - 15%' },
    thermalLimits: 'Ambient to moderately warm structural and fluid engineering up to 150°C',
    corrosionNotes: 'Naturally protective anodized-ready oxide layer resists atmospheric moisture and mild chemicals.',
    equivalents: { uns: 'UNS A96061', en: 'EN AW-6061 (AlMg1SiCu)' },
    applications: ['Lightweight structural flanges & manifolds', 'Hydraulic valve blocks', 'Marine structural frames & pipework', 'Cleanroom & automation fixtures'],
  },
  '6082-t6': {
    slug: '6082-t6',
    designation: 'Aluminium 6082-T6 / EN AW-6082 High-Strength Alloy',
    materialSlug: 'aluminium',
    standard: 'ASTM B221 / EN 485-2 / EN 755-2 6082-T6',
    family: 'Manganese-Grain-Refined Al-Mg-Si Structural Alloy',
    overview: 'Highest-strength alloy of the 6000 series featuring manganese grain structure control for superior machinability and heavy structural load capacity.',
    chemicalComp: { Si: '0.70 - 1.30%', Mg: '0.60 - 1.20%', Mn: '0.40 - 1.00%', Fe: '≤ 0.50%', Cr: '≤ 0.25%', Zn: '≤ 0.20%', Cu: '≤ 0.10%', Al: 'Balance' },
    mechanicalProps: { tensile: '≥ 295 - 300 MPa (43 ksi)', yield: '≥ 240 - 255 MPa (35 - 37 ksi)', elongation: '6 - 10%' },
    thermalLimits: 'Structural load-bearing assemblies up to 150°C',
    corrosionNotes: 'Excellent resistance to industrial and marine atmospheres.',
    equivalents: { en: 'EN AW-6082 (AlSi1MgMn)', din: '3.2315' },
    applications: ['CNC machined bridge & crane fittings', 'Heavy transport trusswork', 'Offshore helideck structural components', 'High-load machinery plates'],
  },
  '5083-h111': {
    slug: '5083-h111',
    designation: 'Aluminium 5083-H111 / UNS A95083 Marine & Cryogenic Plate',
    materialSlug: 'aluminium',
    standard: 'ASTM B209 / B221 / B241 5083-H111',
    family: 'High-Magnesium Non-Heat-Treatable Marine & Cryogenic Alloy',
    overview: 'High-magnesium (4.0–4.9%) wrought aluminium alloy famed for unsurpassed marine seawater durability, highest welded joint efficiency, and zero brittle transition down to -196°C.',
    chemicalComp: { Mg: '4.00 - 4.90%', Mn: '0.40 - 1.00%', Cr: '0.05 - 0.25%', Si: '≤ 0.40%', Fe: '≤ 0.40%', Zn: '≤ 0.25%', Ti: '≤ 0.15%', Al: 'Balance' },
    mechanicalProps: { tensile: '275 - 305 MPa (40 - 44 ksi)', yield: '110 - 145 MPa (16 - 21 ksi)', elongation: '12 - 16%' },
    thermalLimits: 'Cryogenic LNG service down to -196°C up to 65°C continuous (to avoid stress corrosion above 65°C)',
    corrosionNotes: 'Benchmark alloy for continuous seawater immersion and welded ship hulls.',
    equivalents: { uns: 'UNS A95083', en: 'EN AW-5083 (AlMg4.5Mn0.7)' },
    applications: ['Marine vessel hulls & seawater manifolds', 'Cryogenic LNG storage tanks & piping', 'Unfired welded pressure vessels', 'Shipboard structural bulkheads'],
  },
  '7075-t6': {
    slug: '7075-t6',
    designation: 'Aluminium 7075-T6 / UNS A97075 Aerospace Ultra-High-Strength',
    materialSlug: 'aluminium',
    standard: 'ASTM B209 / B211 / B221 / B247 7075-T6',
    family: 'Zinc-Alloyed Ultra-High-Strength Aerospace Aluminium',
    overview: 'Precipitation-hardened Al-Zn-Mg-Cu aerospace alloy achieving tensile strength comparable to structural carbon steels at roughly one-third the density.',
    chemicalComp: { Zn: '5.10 - 6.10%', Mg: '2.10 - 2.90%', Cu: '1.20 - 2.00%', Cr: '0.18 - 0.28%', Si: '≤ 0.40%', Fe: '≤ 0.50%', Mn: '≤ 0.30%', Al: 'Balance' },
    mechanicalProps: { tensile: '505 - 570 MPa (73 - 83 ksi)', yield: '430 - 503 MPa (63 - 73 ksi)', elongation: '7 - 11%' },
    thermalLimits: 'High-stress mechanical & aerospace structures below 120°C',
    corrosionNotes: 'Lower general corrosion immunity than 5083; supplied with anodizing or protective aerospace conversion coatings.',
    equivalents: { uns: 'UNS A97075', en: 'EN AW-7075 (AlZn5.5MgCu)' },
    applications: ['Aerospace & defense structural forgings', 'High-strength precision shafts & fasteners', 'Hydraulic manifold blocks', 'Heavy-duty tooling plates'],
  },
  '5086': {
    slug: '5086',
    designation: 'Aluminium 5086 / UNS A95086 Marine Structural Alloy',
    materialSlug: 'aluminium',
    standard: 'ASTM B209 / B221 5086',
    family: 'Strain-Hardened Marine Al-Mg Alloy',
    overview: 'Non-heat-treatable magnesium-alloyed wrought aluminium engineered for welded marine hulls, deck hardware, and saltwater pressure structures.',
    chemicalComp: { Mg: '3.50 - 4.50%', Mn: '0.20 - 0.70%', Cr: '0.05 - 0.25%', Si: '≤ 0.40%', Fe: '≤ 0.50%', Cu: '≤ 0.10%', Zn: '≤ 0.25%', Al: 'Balance' },
    mechanicalProps: { tensile: '240 - 320 MPa (Annealed to H32/H116)', yield: '≥ 95 MPa (O) / ~210 - 230 MPa (H32)', elongation: '10 - 22%' },
    thermalLimits: 'Ambient marine service below 65°C',
    corrosionNotes: 'Superior resistance to seawater corrosion and exfoliation in welded assemblies.',
    equivalents: { uns: 'UNS A95086', en: 'EN AW-5086' },
    applications: ['Marine vessel decks and tanks', 'Cryogenic structural supports', 'Coastal piping brackets'],
  },
  '2014': {
    slug: '2014',
    designation: 'Aluminium 2014-T6 / UNS A92014 High-Strength Aerospace Alloy',
    materialSlug: 'aluminium',
    standard: 'ASTM B209 / B211 / B221 / B247 2014-T6',
    family: 'Copper-Bearing Heat-Treatable Forging Aluminium',
    overview: 'High-strength Al-Cu wrought alloy extensively used for heavy aerospace forgings, structural fittings, and precision machined bars.',
    chemicalComp: { Cu: '3.90 - 5.00%', Si: '0.50 - 1.20%', Mn: '0.40 - 1.20%', Mg: '0.20 - 0.80%', Fe: '≤ 0.70%', Zn: '≤ 0.25%', Al: 'Balance' },
    mechanicalProps: { tensile: '~483 - 490 MPa (70 - 71 ksi, T6)', yield: '~414 - 420 MPa (60 - 61 ksi, T6)', elongation: '7 - 13%' },
    thermalLimits: 'Heavy-duty aerospace and structural service up to 150°C',
    corrosionNotes: 'Lower natural atmospheric resistance than 6000 series; typically anodized or alclad coated for external use.',
    equivalents: { uns: 'UNS A92014', en: 'EN AW-2014 (AlCu4SiMg)' },
    applications: ['Heavy aerospace forgings and rings', 'Structural airframe frames', 'High-load hydraulic fittings'],
  },

  // SUPPLIER DIVISION SPECIALTY GRADES (STRIPS, WIRE MESH, COILS, WIRES, STRUCTURAL FLATS, CIRCLES & RINGS)
  '301': {
    slug: '301',
    designation: 'SS 301 / UNS S30100 / ASTM A666 & A240 Spring Austenitic Stainless',
    materialSlug: 'stainless-steel',
    standard: 'ASTM A666 / ASTM A240 Type 301',
    family: 'High Work-Hardening Austenitic Stainless Strip & Spring Steel',
    overview: '17Cr-7Ni austenitic stainless steel formulated for high tensile strength and spring temper through controlled cold rolling, extensively specified in slit patapatti strips and precision clips.',
    chemicalComp: { Cr: '16.0 - 18.0%', Ni: '6.00 - 8.00%', C: '≤ 0.15%', Mn: '≤ 2.00%', Si: '≤ 1.00%', N: '≤ 0.10%', P: '≤ 0.045%', S: '≤ 0.030%', Fe: 'Balance' },
    mechanicalProps: { tensile: '≥ 515 MPa (75 ksi annealed; higher in 1/4H to Full Hard)', yield: '≥ 205 MPa (30 ksi annealed baseline)', elongation: '≥ 40% (2 in. annealed)' },
    thermalLimits: 'Ambient to moderate temperature spring & clamping service up to 315°C',
    corrosionNotes: 'Good atmospheric and mild chemical corrosion resistance; available in annealed, 1/4 Hard, 1/2 Hard, 3/4 Hard, and Full Hard tempers.',
    equivalents: { uns: 'UNS S30100', en: '1.4310 (X10CrNi18-8)' },
    applications: ['Precision patapatti & banding clamps', 'Flat springs & stamped contacts', 'Cable strapping & hose clamps', 'Shim stock & clips'],
  },
  '314': {
    slug: '314',
    designation: 'SS 314 / UNS S31400 High-Silicon Heat-Resistant Wire & Mesh',
    materialSlug: 'stainless-steel',
    standard: 'ASTM A580 / ASTM A276 / ASTM A240 Type 314',
    family: '25Cr-20Ni-2Si High-Temperature Oxidation-Resistant Austenitic',
    overview: 'Silicon-modified 25Cr-20Ni austenitic stainless steel engineered specifically for extreme furnace temperatures where cyclic scaling and carburization resistance are vital in woven wire screens.',
    chemicalComp: { Cr: '23.0 - 26.0%', Ni: '19.0 - 22.0%', Si: '1.50 - 3.00%', C: '≤ 0.25%', Mn: '≤ 2.00%', P: '≤ 0.045%', S: '≤ 0.030%', Fe: 'Balance' },
    mechanicalProps: { tensile: '≥ 515 MPa (75 ksi baseline annealed)', yield: '≥ 205 MPa (30 ksi baseline annealed)', elongation: '≥ 40% (2 in.)' },
    thermalLimits: 'Continuous high-temperature furnace and kiln mesh operation up to 1100°C',
    corrosionNotes: 'Elevated Silicon (1.5–3.0%) stabilizes protective oxide scales during repetitive high-temperature heating and cooling.',
    equivalents: { uns: 'UNS S31400', en: '1.4841 (X15CrNiSi25-21)' },
    applications: ['Heat-treating furnace mesh belts', 'Burner screens and catalyst grids', 'Kiln radiant baffles', 'High-temp filtration sieves'],
  },
  '430': {
    slug: '430',
    designation: 'SS 430 / UNS S43000 Ferritic Stainless Coil & Sheet',
    materialSlug: 'stainless-steel',
    standard: 'ASTM A240 / ASME SA240 Type 430',
    family: '17% Chromium Straight-Ferritic Stainless Steel',
    overview: 'Nickel-free ferritic stainless steel providing strong resistance to oxidizing nitric acid environments, low thermal expansion, and smooth formability across coils, blanks, and perforated screens.',
    chemicalComp: { Cr: '16.0 - 18.0%', C: '≤ 0.12%', Mn: '≤ 1.00%', Si: '≤ 1.00%', Ni: '≤ 0.75%', P: '≤ 0.040%', S: '≤ 0.030%', Fe: 'Balance' },
    mechanicalProps: { tensile: '≥ 450 MPa (65 ksi)', yield: '≥ 205 MPa (30 ksi)', elongation: '≥ 22% (2 in.)' },
    thermalLimits: 'Oxidizing intermittent service up to 815°C; magnetic ferritic structure',
    corrosionNotes: 'Immune to chloride stress corrosion cracking due to ferritic lattice; ideal for dry indoor, thermal, and atmospheric architectural finishes.',
    equivalents: { uns: 'UNS S43000', en: '1.4016 (X6Cr17)' },
    applications: ['Cold rolled BA & No.4 decorative coils', 'Acoustic perforated panels', 'Heat exchanger cladding & appliance trim', 'Spun circular blanks'],
  },
  'is-2062': {
    slug: 'is-2062',
    designation: 'IS 2062 Grade E250 / E350 Structural Carbon Steel',
    materialSlug: 'carbon-steel',
    standard: 'IS 2062 E250 / E350 Hot-Rolled Structural Quality',
    family: 'Structural & Fabrication Mild / High-Tensile Carbon Steel',
    overview: 'Standard structural carbon steel specified across perforated screens, plasma-cut circles, hot-rolled flat bars, and commercial coils requiring reliable weldability and yield integrity.',
    chemicalComp: { C: '≤ 0.22 - 0.23% (E250) / ≤ 0.20% (E350)', Mn: '≤ 1.50%', Si: '≤ 0.40%', P: '≤ 0.045%', S: '≤ 0.045%' },
    mechanicalProps: { tensile: '410 - 540 MPa (E250) / 490 - 630 MPa (E350)', yield: '≥ 250 MPa (E250) / ≥ 350 MPa (E350)', elongation: '≥ 23% (E250) / ≥ 21–22% (E350)' },
    thermalLimits: 'Ambient and moderate structural fabrication duty',
    corrosionNotes: 'Readily weldable without special preheat in thin sections; commonly supplied hot-rolled black, oiled, or hot-dip galvanized.',
    equivalents: { en: 'S235JR / S275JR (E250) / S355JR (E350)', astm: 'ASTM A36 comparable (E250)' },
    applications: ['Aggregate vibrating perforated screens', 'Structural machine flat bars & brackets', 'Flame & plasma cut circular base blanks', 'Industrial fabrication coils'],
  },
  'astm-a1008': {
    slug: 'astm-a1008',
    designation: 'ASTM A1008 CS Type B (CRCA Commercial Cold-Rolled Steel)',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A1008 CS Type B / IS 513 CRCA',
    family: 'Cold-Rolled Close-Annealed Commercial Carbon Steel',
    overview: 'Uniform surface finish, ductile cold-rolled carbon steel coil and slit strip formulated for clean cold stamping, forming, roll-profiling, and electro-galvanized strip fabrication.',
    chemicalComp: { C: '0.02 - 0.15%', Mn: '≤ 0.60%', P: '≤ 0.030%', S: '≤ 0.035%' },
    mechanicalProps: { tensile: '≥ 270 MPa typical', yield: '140 - 275 MPa typical', elongation: '≥ 30% (in 50 mm)' },
    thermalLimits: 'Ambient cold forming, stamping, and enclosed industrial panels',
    corrosionNotes: 'Supplied oiled, mill-passivated, or electro-galvanized for clean indoor fabrication and metallic hose armor.',
    equivalents: { en: 'EN 10130 DC01 / DC03', is: 'IS 513 CRCA Grade D' },
    applications: ['Slit strapping & commercial patapatti strips', 'Cold rolled prime sheet coils', 'Stamping & perforated light-gauge grilles', 'Interlocked galvanized hose armor'],
  },
  'astm-a228': {
    slug: 'astm-a228',
    designation: 'ASTM A228 High-Carbon Music & Spring Steel Wire',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A228 / A228M Spring Wire',
    family: 'Cold-Drawn High-Carbon Patent Spring Steel Wire',
    overview: 'Cold-drawn, high-carbon steel wire possessing exceptionally high tensile strength and fatigue endurance for woven vibrating quarry screens and precision coil springs.',
    chemicalComp: { C: '0.70 - 1.00%', Mn: '0.20 - 0.60%', Si: '0.10 - 0.30%', P: '≤ 0.025%', S: '≤ 0.030%', Fe: 'Balance' },
    mechanicalProps: { tensile: '1,600 - 3,000+ MPa (diameter dependent)', yield: '~85 - 90% of UTS' },
    thermalLimits: 'High-cycle spring & ambient mechanical wire operation up to 120°C',
    corrosionNotes: 'Typically supplied bright, phosphate-coated, or zinc/galvanized finish to prevent rusting during storage and operation.',
    equivalents: { din: 'DIN 17223 Class C', jis: 'JIS G3522 SWP-A / SWP-B' },
    applications: ['Heavy aggregate vibrating screen wire mesh', 'Precision helical springs', 'High-tensile tire & cable reinforcement', 'Industrial wire forms'],
  },
  'sae-1075': {
    slug: 'sae-1075',
    designation: 'AISI 1075 / C75 High-Carbon Spring Steel Strip',
    materialSlug: 'carbon-steel',
    standard: 'ASTM A682 / SAE AISI 1075 / EN 10132-4 C75S',
    family: 'High-Carbon Cold-Rolled Spring Strip Steel',
    overview: 'Plain high-carbon cold-rolled strip combining clean blanking edge quality with high yield strength after quench-and-temper heat treatment for slitted patapatti and flat springs.',
    chemicalComp: { C: '0.70 - 0.80%', Mn: '0.40 - 0.70%', P: '≤ 0.040%', S: '≤ 0.050%', Fe: 'Balance' },
    mechanicalProps: { tensile: '600 - 750 MPa (Annealed) / 1,100 - 1,700 MPa (Hardened & Tempered)', yield: '~360 - 470 MPa (Annealed)' },
    thermalLimits: 'Ambient dynamic flat spring & strapping service',
    corrosionNotes: 'Supplied annealed for intricate stamping or blue-tempered / polished hardened strip ready for assembly.',
    equivalents: { en: '1.1248 (C75S)', uns: 'UNS G10750' },
    applications: ['High-tensile slitted packing strips', 'Flat leaf springs & feeler gauges', 'Saw blades and clutch plates', 'Retaining clips & fasteners'],
  },
  '50crv4': {
    slug: '50crv4',
    designation: '50CrV4 / DIN 1.8159 / EN47 Chrome-Vanadium Alloy Steel',
    materialSlug: 'alloy-steel',
    standard: 'EN 10132-4 / DIN 1.8159 / BS 970 EN47 (ASTM A231/A877 comp.)',
    family: 'Chromium-Vanadium High-Fatigue Alloy Spring Steel',
    overview: 'Oil-hardening chromium-vanadium alloy steel engineered for severe cyclic shock, impact loading, and wear resistance in precision strips, heavy wear screens, and spring wire.',
    chemicalComp: { C: '0.47 - 0.55%', Cr: '0.90 - 1.20%', Mn: '0.70 - 1.10%', V: '0.10 - 0.20%', Si: '≤ 0.40%', P: '≤ 0.035%', S: '≤ 0.035%' },
    mechanicalProps: { tensile: '1,100 - 1,300 MPa (Quenched & Tempered)', yield: '≥ 900 MPa (Quenched & Tempered)' },
    thermalLimits: 'High-stress spring and heavy shock operation up to 250°C',
    corrosionNotes: 'Vanadium grain refinement suppresses temper embrittlement and maximizes endurance under heavy cyclic deflection.',
    equivalents: { en: '1.8159 (51CrV4)', bs: 'BS 970 EN47', aisi: 'AISI 6150 comparable' },
    applications: ['Automotive clutch diaphragm strips', 'Heavy quarry screen wire mesh', 'Leaf springs & torsion bars', 'Industrial circlips & Belleville washers'],
  },
  'aisi-8620': {
    slug: 'aisi-8620',
    designation: 'AISI 8620 / UNS G86200 Case-Hardening Alloy Steel Rings',
    materialSlug: 'alloy-steel',
    standard: 'ASTM A29 / A322 / SAE AISI 8620',
    family: 'Ni-Cr-Mo Carburizing Gear & Bearing Ring Alloy',
    overview: 'Low-carbon nickel-chromium-molybdenum alloy steel forged into seamless rolled rings designed to receive a hard wear-resistant carburized case (58–62 HRC) over a tough ductile core.',
    chemicalComp: { Ni: '0.40 - 0.70%', Cr: '0.40 - 0.60%', Mo: '0.15 - 0.25%', C: '0.18 - 0.23%', Mn: '0.70 - 0.90%', Si: '0.15 - 0.35%', P: '≤ 0.035%', S: '≤ 0.040%' },
    mechanicalProps: { tensile: '530 - 635 MPa (Normalized core)', yield: '360 - 385 MPa (Normalized core)', hardness: '58 - 62 HRC (After Carburizing & Quenching)' },
    thermalLimits: 'Wear-resistant mechanical power transmission and slewing ring duty',
    corrosionNotes: 'Uniform hardenability minimizes distortion during carburizing heat treatment on large diameter rings.',
    equivalents: { uns: 'UNS G86200', en: '1.6523 (21NiCrMo2)', bs: 'EN36A / 805M20 comparable' },
    applications: ['Seamless rolled ring gear blanks', 'Slewing bearing race rings', 'Heavy transmission pinions', 'Sprockets and drive rings'],
  },
  'c10200': {
    slug: 'c10200',
    designation: 'UNS C10200 (OFHC Copper) Oxygen-Free High-Conductivity Flat Bar',
    materialSlug: 'copper-alloys',
    standard: 'ASTM B187 / B152 / B170 UNS C10200',
    family: '99.95% Min Pure Oxygen-Free High-Conductivity Copper',
    overview: 'Oxygen-free copper containing ≥ 99.95% Cu with ≤ 10 ppm oxygen, delivering superior electrical conductivity (≥ 101% IACS), thermal transfer, and complete freedom from hydrogen embrittlement.',
    chemicalComp: { 'Cu+Ag': '≥ 99.95%', O: '≤ 0.0010% (10 ppm)' },
    mechanicalProps: { tensile: '215 - 262 MPa (Annealed) / 297 - 441 MPa (Hard)', yield: '49 - 69 MPa (Annealed) / Up to 310 - 400 MPa (Hard)', elongation: '35 - 55% (Annealed) / 2 - 8% (Hard)' },
    thermalLimits: 'High-current electrical busbars and vacuum brazing assemblies',
    corrosionNotes: 'Withstands reducing hydrogen atmospheres at elevated brazing temperatures without blistering.',
    equivalents: { uns: 'UNS C10200', en: 'Cu-OF (CW008A)' },
    applications: ['High-amperage electrical switchboard busbars', 'Induction heating conductors', 'Cryogenic electrical leads', 'Vacuum tube gaskets & rings'],
  },
  'er308l': {
    slug: 'er308l',
    designation: 'AWS A5.9 ER308L Stainless Welding Filler Wire',
    materialSlug: 'stainless-steel',
    standard: 'AWS A5.9 / ASME SFA-5.9 ER308L',
    family: 'Low-Carbon 19Cr-10Ni Austenitic TIG/MIG Filler Metal',
    overview: 'Extra-low-carbon (≤ 0.03%) stainless steel bare welding wire engineered for GTAW (TIG), GMAW (MIG), and SAW joining of AISI 304 and 304L equipment.',
    chemicalComp: { Cr: '19.5 - 22.0%', Ni: '9.0 - 11.0%', Mn: '1.00 - 2.50%', Si: '0.30 - 0.65%', C: '≤ 0.03%', Mo: '≤ 0.75%', Cu: '≤ 0.75%' },
    mechanicalProps: { tensile: '~550 - 600 MPa (Typical all-weld metal)', yield: '~380 - 430 MPa (Typical all-weld metal)', elongation: '35 - 45% (Typical)' },
    thermalLimits: 'Cryogenic down to -196°C up to 350°C welded fabrications',
    corrosionNotes: 'Controlled low carbon prevents chromium carbide sensitization along weld heat-affected zones.',
    equivalents: { uns: 'UNS S30883', en: 'EN ISO 14343-A G/W 19 9 L' },
    applications: ['TIG & MIG joining of 304/304L piping', 'Dairy & food tank fabrication', 'Chemical process vessel seams', 'Architectural stainless fabrication'],
  },
  'er316l': {
    slug: 'er316l',
    designation: 'AWS A5.9 ER316L Mo-Bearing Stainless Filler Wire',
    materialSlug: 'stainless-steel',
    standard: 'AWS A5.9 / ASME SFA-5.9 ER316L',
    family: 'Low-Carbon 18Cr-12Ni-2.5Mo Austenitic TIG/MIG Filler Metal',
    overview: 'Molybdenum-alloyed low-carbon stainless steel welding wire calibrated for joining 316 and 316L process piping, offshore skids, and pharmaceutical sanitary vessels.',
    chemicalComp: { Cr: '18.0 - 20.0%', Ni: '12.0 - 14.0%', Mo: '2.00 - 3.00%', Mn: '1.00 - 2.50%', Si: '0.30 - 0.65%', C: '≤ 0.03%', Cu: '≤ 0.75%' },
    mechanicalProps: { tensile: '~550 - 680 MPa (Typical all-weld metal)', yield: '~390 - 480 MPa (Typical all-weld metal)', elongation: '30 - 40% (Typical)' },
    thermalLimits: 'Cryogenic to 400°C marine & chemical welded systems',
    corrosionNotes: '2–3% Molybdenum preserves weld-metal resistance to chloride pitting and crevice attack matching 316L parent plate.',
    equivalents: { uns: 'UNS S31683', en: 'EN ISO 14343-A G/W 19 12 3 L' },
    applications: ['Orbital TIG sanitary dairy/pharma welds', 'Offshore & chemical 316L pipe joints', 'Desalination vessel overlays', 'Marine deck fabrications'],
  },
  'er2209': {
    slug: 'er2209',
    designation: 'AWS A5.9 ER2209 Duplex Stainless Welding Filler Wire',
    materialSlug: 'duplex-super-duplex',
    standard: 'AWS A5.9 / ASME SFA-5.9 ER2209',
    family: 'Over-Nickel Alloyed 22Cr Duplex TIG/MIG Filler Wire',
    overview: 'Duplex stainless welding wire alloyed with elevated Nickel (8.5–10.5%) to ensure balanced ferrite-austenite phase ratio in as-welded UNS S31803 and S32205 pipe joints.',
    chemicalComp: { Cr: '21.0 - 23.0%', Ni: '8.50 - 10.50%', Mo: '2.50 - 3.50%', N: '0.08 - 0.20%', Mn: '1.00 - 2.00%', Si: '≤ 1.00%', C: '≤ 0.03%' },
    mechanicalProps: { tensile: '≥ 750 MPa (Typical all-weld metal)', yield: '≥ 550 MPa (Typical all-weld metal)', elongation: '≥ 25% (Typical)' },
    thermalLimits: 'Matched to Duplex 2205 piping (-50°C to 280°C)',
    corrosionNotes: 'Maintains weld-zone PREN ≥ 35 and prevents excessive ferritization across root and cap weld passes.',
    equivalents: { uns: 'UNS S39209', en: 'EN ISO 14343-A G/W 22 9 3 N L' },
    applications: ['TIG/MIG root & fill passes on 2205 pipes', 'Offshore manifold tie-in welds', 'Desalination pressure vessels', 'Duplex-to-carbon transition joints'],
  },
  'er2594': {
    slug: 'er2594',
    designation: 'AWS A5.9 ER2594 Super Duplex Welding Filler Wire',
    materialSlug: 'duplex-super-duplex',
    standard: 'AWS A5.9 / ASME SFA-5.9 ER2594',
    family: '25Cr-9.5Ni-4Mo-N Super Duplex TIG/MIG Filler Wire',
    overview: 'High-alloy super duplex bare filler wire guaranteeing PREN ≥ 40 across as-welded UNS S32750 and S32760 offshore process piping and subsea umbilicals.',
    chemicalComp: { Cr: '24.0 - 27.0%', Ni: '8.00 - 10.50%', Mo: '2.50 - 4.50%', N: '0.20 - 0.30%', W: '≤ 1.00%', Cu: '≤ 1.50%', C: '≤ 0.03%' },
    mechanicalProps: { tensile: '≥ 750 - 834 MPa (Typical all-weld metal)', yield: '≥ 550 - 627 MPa (Typical all-weld metal)', elongation: '18 - 25% (Typical)' },
    thermalLimits: 'Subsea & marine chloride piping (-50°C to 250°C)',
    corrosionNotes: 'Over-nickel-balanced chemistry resists deleterious intermetallic precipitation when interpass temperature is controlled (<150°C).',
    equivalents: { uns: 'UNS S32750 / S39274 class', en: 'EN ISO 14343-A G/W 25 9 4 N L' },
    applications: ['Subsea 2507 / F55 pipeline girth welds', 'SWRO high-pressure vessel welds', 'Offshore firewater header repairs', 'Chemical scrubber claddings'],
  },
  'er80s-b2': {
    slug: 'er80s-b2',
    designation: 'AWS A5.28 ER80S-B2 Chrome-Moly (1.25Cr - 0.5Mo) Welding Wire',
    materialSlug: 'alloy-steel',
    standard: 'AWS A5.28 / ASME SFA-5.28 ER80S-B2',
    family: '1.25% Cr - 0.5% Mo Creep-Resistant Low-Alloy Filler Wire',
    overview: 'Copper-coated solid chrome-moly TIG/MIG filler wire developed specifically for welding ASTM A335 P11 pipe, A387 Gr. 11 plate, and A182 F11 fittings.',
    chemicalComp: { Cr: '1.20 - 1.50%', Mo: '0.40 - 0.65%', Mn: '0.40 - 0.70%', Si: '0.40 - 0.70%', C: '0.07 - 0.12%', Cu: '≤ 0.35%', Ni: '≤ 0.20%' },
    mechanicalProps: { tensile: '≥ 550 MPa (80 ksi min PWHT)', yield: '≥ 470 MPa (68 ksi min PWHT)', elongation: '≥ 19% (PWHT)' },
    thermalLimits: 'Elevated-temperature steam & hydrotreater welds up to 550°C (with PWHT ~620°C)',
    corrosionNotes: 'Low Phosphorus and Sulfur impurity limits improve resistance to temper embrittlement in PWHT piping.',
    equivalents: { uns: 'UNS K21015', en: 'EN ISO 21952-A CrMo1Si' },
    applications: ['Power boiler P11 / T11 tube welds', 'Refinery F11 flange attachment', 'High-temperature A387 Gr.11 vessels', 'Main steam header piping'],
  },
  'er90s-b3': {
    slug: 'er90s-b3',
    designation: 'AWS A5.28 ER90S-B3 Chrome-Moly (2.25Cr - 1Mo) Welding Wire',
    materialSlug: 'alloy-steel',
    standard: 'AWS A5.28 / ASME SFA-5.28 ER90S-B3',
    family: '2.25% Cr - 1% Mo High-Temp Low-Alloy Filler Wire',
    overview: 'High-integrity 2.25Cr-1Mo solid TIG/MIG welding wire designed for joining ASTM A335 P22 piping, A182 F22 forgings, and A387 Gr. 22 hydrogen pressure vessels.',
    chemicalComp: { Cr: '2.30 - 2.70%', Mo: '0.90 - 1.20%', Mn: '0.40 - 0.70%', Si: '0.40 - 0.70%', C: '0.07 - 0.12%', Cu: '≤ 0.35%', Ni: '≤ 0.20%' },
    mechanicalProps: { tensile: '≥ 620 MPa (90 ksi min PWHT)', yield: '≥ 540 MPa (78 ksi min PWHT)', elongation: '≥ 17% (PWHT)' },
    thermalLimits: 'Main steam reheat lines and hydrogen hydrocrackers up to 600°C (PWHT ~690°C)',
    corrosionNotes: 'Delivers consistent creep rupture performance matching P22/F22 parent alloys when stress-relieved.',
    equivalents: { uns: 'UNS K31015', en: 'EN ISO 21952-A CrMo2Si' },
    applications: ['Power station P22 steam piping', 'Hydroprocessing reactor weldments', 'Ammonia synthesis manifolds', 'A387 Gr.22 boiler drums'],
  },
  'erti-2': {
    slug: 'erti-2',
    designation: 'AWS A5.16 ERTi-2 / UNS R50120 CP Titanium Welding Wire',
    materialSlug: 'titanium',
    standard: 'AWS A5.16 / ASME SFA-5.16 ERTi-2',
    family: 'Commercially Pure Grade 2 Titanium GTAW/GMAW Filler Wire',
    overview: 'High-purity Grade 2 unalloyed titanium welding wire vacuum-cleaned for ductile, spatter-free TIG/MIG joining of commercially pure titanium pipes, coils, and sheets.',
    chemicalComp: { O: '0.08 - 0.16%', Fe: '≤ 0.30%', C: '≤ 0.08%', N: '≤ 0.03%', H: '≤ 0.015%', Ti: 'Balance' },
    mechanicalProps: { tensile: '≥ 345 MPa (50 ksi)', yield: '≥ 275 MPa (40 ksi)', elongation: '≥ 20%' },
    thermalLimits: 'Seawater & oxidizing chemical welds (requires strict Argon trailing gas shielding)',
    corrosionNotes: 'Low interstitial oxygen/nitrogen levels maintain weld ductility and full seawater pitting immunity.',
    equivalents: { uns: 'UNS R50120', iso: 'ISO 24034 S Ti 0120' },
    applications: ['Desalination Gr. 2 pipe & heat exchanger welds', 'Chlor-alkali Titanium vessels', 'Marine scrubber ducting', 'Electroplating anode racks'],
  },
  'erti-5': {
    slug: 'erti-5',
    designation: 'AWS A5.16 ERTi-5 (Ti-6Al-4V) Titanium Alloy Welding Wire',
    materialSlug: 'titanium',
    standard: 'AWS A5.16 / ASME SFA-5.16 ERTi-5 / AMS 4954',
    family: '6Al-4V Alpha-Beta Titanium Structural Filler Wire',
    overview: 'High-strength Ti-6Al-4V filler wire calibrated for structural aerospace, defense, and high-pressure subsea titanium fabrications requiring ≥ 895 MPa weld strength.',
    chemicalComp: { Al: '5.50 - 6.75%', V: '3.50 - 4.50%', Fe: '≤ 0.40%', O: '≤ 0.20%', C: '≤ 0.08%', N: '≤ 0.05%', H: '≤ 0.015%', Ti: 'Balance' },
    mechanicalProps: { tensile: '≥ 895 MPa (Typical weld metal)', yield: '≥ 825 MPa (Typical weld metal)', elongation: '≥ 10%' },
    thermalLimits: 'Structural aerospace and offshore Ti-6Al-4V assembly up to 350°C',
    corrosionNotes: 'Delivered chemically etched/vacuum packaged for zero surface contamination under Argon purging.',
    equivalents: { uns: 'UNS R56400', ams: 'AMS 4954' },
    applications: ['Aerospace Grade 5 structural welds', 'Subsea titanium choke bodies', 'High-pressure hydraulic brackets', 'Motorsport & defense assemblies'],
  },
  'ernicrmo-3': {
    slug: 'ernicrmo-3',
    designation: 'AWS A5.14 ERNiCrMo-3 (Alloy 625 / UNS N06625) Filler Wire',
    materialSlug: 'inconel',
    standard: 'AWS A5.14 / ASME SFA-5.14 ERNiCrMo-3',
    family: 'Nickel-Chromium-Molybdenum-Niobium Superalloy Filler Wire',
    overview: 'Versatile solid-solution Alloy 625 welding wire delivering ≥ 760 MPa weld tensile strength, cryogenic notch toughness, and immunity to chloride pitting across dissimilar & sour-gas welds.',
    chemicalComp: { Ni: '≥ 58.0%', Cr: '20.0 - 23.0%', Mo: '8.0 - 10.0%', 'Nb+Ta': '3.15 - 4.15%', Fe: '≤ 5.0%', Co: '≤ 1.0%', C: '≤ 0.10%', Ti: '≤ 0.40%', Al: '≤ 0.40%' },
    mechanicalProps: { tensile: '≥ 760 MPa (110 ksi min)', yield: '≥ 415 - 470 MPa (60 - 68 ksi)', elongation: '≥ 30 - 35%' },
    thermalLimits: 'Cryogenic LNG (-196°C) up to 980°C cyclic furnace oxidation service',
    corrosionNotes: 'Benchmark filler for 6-Mo (SMO 254 / AL-6XN), Inconel 625, 9% Ni steel, and CRA sour-service clad overlays.',
    equivalents: { uns: 'UNS N06625', en: 'EN ISO 18274 S Ni 6625' },
    applications: ['CRA weld overlay cladding on valves & flanges', 'Joining Inconel 625 & SMO 254 pipes', 'Dissimilar stainless-to-carbon joints', 'Cryogenic 9% Ni LNG tank welds'],
  },
  'ernicu-7': {
    slug: 'ernicu-7',
    designation: 'AWS A5.14 ERNiCu-7 (Monel 60 / UNS N04060) Filler Wire',
    materialSlug: 'monel',
    standard: 'AWS A5.14 / ASME SFA-5.14 ERNiCu-7',
    family: 'Titanium-Deoxidized Nickel-Copper (Monel 400) Filler Wire',
    overview: 'Nickel-copper (62–69% Ni, ~30% Cu) bare TIG/MIG welding wire alloyed with Titanium to control weld porosity when joining Monel 400 and surfacing steel against seawater.',
    chemicalComp: { Ni: '62.0 - 69.0%', Cu: 'Balance (~28 - 34%)', Ti: '1.50 - 3.00%', Mn: '≤ 4.0%', Fe: '≤ 2.5%', Si: '≤ 1.25%', Al: '≤ 1.25%', C: '≤ 0.15%' },
    mechanicalProps: { tensile: '≥ 480 MPa (70 ksi min)', yield: '~240 - 358 MPa', elongation: '≥ 30%' },
    thermalLimits: 'Marine seawater & hydrofluoric acid welded vessels up to 425°C',
    corrosionNotes: 'Preserves parent Monel 400 immunity to rapidly flowing brackish water, HF acid, and caustic alkalis.',
    equivalents: { uns: 'UNS N04060', en: 'EN ISO 18274 S Ni 4060' },
    applications: ['Welding Monel 400 marine heat exchangers', 'Offshore splash-zone Monel riser sheathing', 'Hydrofluoric alkylation vessel seams', 'Cu-Ni to steel overlay cladding'],
  },
};

// ============================================================================
// 5. HELPER RETRIEVAL FUNCTIONS
// ============================================================================

export const getMaterialBySlug = (slug) => {
  if (!slug) return null;
  const s = slug.toLowerCase();
  const direct = MATERIALS.find((m) => m.slug === s || (m.aliases && m.aliases.includes(s)));
  if (direct) return direct;

  if (s.includes('duplex') || s.includes('dss') || s.includes('sdss')) {
    return MATERIALS.find((m) => m.slug === 'duplex-super-duplex');
  }
  if (s.includes('carbon')) {
    return MATERIALS.find((m) => m.slug === 'carbon-steel');
  }
  if (s.includes('copper') || s.includes('cupro') || s.includes('brass')) {
    return MATERIALS.find((m) => m.slug === 'copper-alloys');
  }
  if (s.includes('monel')) {
    return MATERIALS.find((m) => m.slug === 'monel');
  }
  if (s.includes('inconel')) {
    return MATERIALS.find((m) => m.slug === 'inconel');
  }
  if (s.includes('hastelloy')) {
    return MATERIALS.find((m) => m.slug === 'hastelloy');
  }
  if (s.includes('titanium')) {
    return MATERIALS.find((m) => m.slug === 'titanium');
  }
  if (s.includes('high-alloy') || s.includes('high-alloys')) {
    return MATERIALS.find((m) => m.slug === 'high-alloy');
  }
  if (s.includes('aluminium') || s.includes('aluminum')) {
    return MATERIALS.find((m) => m.slug === 'aluminium');
  }
  if (s.includes('alloy') && !s.includes('nickel') && !s.includes('copper')) {
    return MATERIALS.find((m) => m.slug === 'alloy-steel');
  }
  if (s.includes('nickel')) {
    return MATERIALS.find((m) => m.slug === 'nickel-alloys');
  }
  if (s.includes('stainless')) {
    return MATERIALS.find((m) => m.slug === 'stainless-steel');
  }

  return null;
};

export const getProductTaxonomyBySlug = (slug) => {
  if (!slug) return null;
  const s = slug.toLowerCase();
  return PRODUCT_TAXONOMY.find((p) => p.slug === s || (p.aliases && p.aliases.includes(s)));
};

/**
 * Canonical grade slug aliases used across ASTM product specifications and URLs
 */
export const GRADE_ALIASES = {
  // Duplex / Super Duplex
  'f51': 's31803',
  'f60': 's32205',
  '2205': 's32205',
  'f53': 's32750',
  '2507': 's32750',
  'f55': 's32760',
  // Carbon Steel shorthands & piping/fitting specs
  'lf2': 'a350-lf2',
  'a106b': 'a106-gr-b',
  'a106-b': 'a106-gr-b',
  'a53b': 'a53-gr-b',
  'api-5l-b': 'api-5l-gr-b',
  'wpb': 'a234-wpb',
  'wpl6': 'a420-wpl6',
  '2h': 'a194-2h',
  // Fasteners shorthands
  'b7': 'a193-b7',
  'b7m': 'a193-b7m',
  'b16': 'a193-b16',
  'b8': 'a193-b8',
  'b8m': 'a193-b8m',
  // Stainless product-prefix aliases (forging/pipe/buttweld -> verified base alloy chemistry)
  'f304': '304',
  'wp304': '304',
  'tp304': '304',
  'f304l': '304l',
  'wp304l': '304l',
  'tp304l': '304l',
  'f316': '316',
  'wp316': '316',
  'tp316': '316',
  'f316l': '316l',
  'wp316l': '316l',
  'tp316l': '316l',
  'f321': '321',
  'wp321': '321',
  'tp321': '321',
  'f347': '347',
  'wp347': '347',
  'tp347': '347',
  'f310s': '310s',
  'wp310s': '310s',
  'tp310s': '310s',
  'f904l': '904l',
  'wp904l': '904l',
  // Alloy Steel tube T-grades
  't5': 'p5',
  't9': 'p9',
  't11': 'p11',
  't22': 'p22',
  't91': 'p91',
  // Titanium & Copper & High-Alloy shorthands
  'ti-grade-1': 'grade-1',
  'ti-grade-2': 'grade-2',
  'ti-grade-5': 'grade-5',
  'ti-grade-7': 'grade-7',
  'cu-ni-90-10': 'c70600',
  'cu-ni-70-30': 'c71500',
  'c46400': 'naval-brass',
  'sanicro-28': 'alloy-28',
  '5083': '5083-h111',
  // Supplier Division Aliases
  '301-ss': '301',
  'ss-301': '301',
  'ss-314': '314',
  'ss-430': '430',
  'e250': 'is-2062',
  'e350': 'is-2062',
  'is2062': 'is-2062',
  'crca': 'astm-a1008',
  'a1008': 'astm-a1008',
  'a228': 'astm-a228',
  'music-wire': 'astm-a228',
  '1075': 'sae-1075',
  'c75': 'sae-1075',
  'en47': '50crv4',
  '8620': 'aisi-8620',
  'en8': 'aisi-1045',
  'en19': 'aisi-4140',
  'en24': 'aisi-4340',
  'c10200-ofhc': 'c10200',
  'ofhc': 'c10200',
  'er308': 'er308l',
  'er316': 'er316l',
  'ernicr-3': 'ernicrmo-3',
};

const normalizeCatMatKey = (materialSlug) => {
  if (!materialSlug) return 'stainless-steel';
  const s = materialSlug.toLowerCase().trim();
  if (s === 'copper' || s === 'copper-alloys') return 'copper';
  if (s === 'nickel-alloy' || s === 'nickel-alloys') return 'nickel-alloy';
  if (s === 'inconel' || s === 'inconel-alloys') return 'inconel';
  if (s === 'monel' || s === 'monel-alloys') return 'monel';
  if (s === 'hastelloy' || s === 'hastelloy-alloys') return 'hastelloy';
  if (s === 'duplex' || s === 'super-duplex' || s === 'duplex-super-duplex' || s === 'duplex-stainless-steel' || s === 'super-duplex-stainless-steel') return 'duplex-super-duplex';
  if (s === 'high-alloy' || s === 'high-alloys') return 'high-alloy';
  if (s === 'aluminium' || s === 'aluminum') return 'aluminium';
  return s;
};

const normalizeCatProdKey = (productSlug) => {
  if (!productSlug) return 'flanges';
  const s = productSlug.toLowerCase().trim();
  if (s === 'forging' || s === 'forgings' || s === 'forged-fittings') return 'forging';
  if (s === 'buttweld' || s === 'butt-weld') return 'butt-weld-fittings';
  return s;
};

/**
 * Product × Material × Grade Verified Compatibility Matrix for All 9 Manufacturing Division Categories
 */
export const PRODUCT_MATERIAL_GRADES = {
  'forging': {
    'stainless-steel': ['304', '304l', '316', '316l', '321', '347', '310s', '904l'],
    'carbon-steel': ['a105', 'a350-lf2', 'a694-f52', 'a694-f60', 'a694-f65'],
    'alloy-steel': ['f5', 'f9', 'f11', 'f22', 'f91'],
    'duplex-super-duplex': ['f51', 'f60', 'f53', 'f55'],
    'nickel-alloy': ['nickel-200', 'nickel-201', 'incoloy-800', 'incoloy-825', 'alloy-20', 'inconel-625', 'monel-400', 'hastelloy-c276'],
    'monel': ['monel-400', 'monel-k500'],
    'inconel': ['inconel-600', 'inconel-601', 'inconel-625', 'inconel-718'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22', 'hastelloy-b2'],
    'titanium': ['grade-1', 'grade-2', 'grade-5', 'grade-7'],
    'copper': ['c70600', 'c71500', 'c11000', 'naval-brass'],
    'high-alloy': ['alloy-20', '904l', 'smo-254', 'al-6xn', 'alloy-28'],
    'aluminium': ['6061-t6', '6082-t6', '7075-t6', '2014'],
  },
  'flanges': {
    'stainless-steel': ['304', '304l', '316', '316l', '321', '347', '310s', '904l'],
    'carbon-steel': ['a105', 'a350-lf2', 'a694-f52', 'a694-f60', 'a694-f65'],
    'alloy-steel': ['f5', 'f9', 'f11', 'f22', 'f91'],
    'duplex-super-duplex': ['f51', 'f60', 'f53', 'f55'],
    'nickel-alloy': ['nickel-200', 'nickel-201', 'incoloy-800', 'incoloy-825', 'alloy-20'],
    'monel': ['monel-400', 'monel-k500'],
    'inconel': ['inconel-600', 'inconel-601', 'inconel-625', 'inconel-718'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22', 'hastelloy-b2'],
    'titanium': ['grade-1', 'grade-2', 'grade-5', 'grade-7'],
    'copper': ['c70600', 'c71500', 'c11000', 'naval-brass'],
    'high-alloy': ['alloy-20', '904l', 'smo-254', 'al-6xn', 'alloy-28'],
    'aluminium': ['6061-t6', '6082-t6', '5083-h111', '7075-t6'],
  },
  'fasteners': {
    'stainless-steel': ['a193-b8', 'a193-b8m', '304', '304l', '316', '316l', '321', '347', '310s', '410', '904l'],
    'carbon-steel': ['a193-b7', 'a194-2h', 'a325'],
    'alloy-steel': ['a193-b7', 'a193-b7m', 'a193-b16', 'a194-7', 'aisi-4140', 'aisi-4340'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['nickel-200', 'incoloy-800', 'incoloy-825', 'alloy-20', 'inconel-625', 'inconel-718', 'monel-400', 'hastelloy-c276'],
    'monel': ['monel-400', 'monel-k500'],
    'inconel': ['inconel-600', 'inconel-625', 'inconel-718'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22', 'hastelloy-b2'],
    'titanium': ['grade-2', 'grade-5', 'grade-7'],
    'copper': ['c70600', 'c71500', 'naval-brass', 'c11000'],
    'high-alloy': ['alloy-20', '904l', 'smo-254', 'al-6xn'],
    'aluminium': ['6061-t6', '7075-t6', '2014'],
  },
  'butt-weld-fittings': {
    'stainless-steel': ['304', '304l', '316', '316l', '321', '347', '310s', '904l'],
    'carbon-steel': ['a234-wpb', 'a420-wpl6'],
    'alloy-steel': ['wp5', 'wp9', 'wp11', 'wp22', 'wp91'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['nickel-200', 'nickel-201', 'incoloy-800', 'incoloy-825', 'alloy-20', 'inconel-625', 'monel-400', 'hastelloy-c276'],
    'monel': ['monel-400', 'monel-k500'],
    'inconel': ['inconel-600', 'inconel-601', 'inconel-625'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22', 'hastelloy-b2'],
    'titanium': ['grade-1', 'grade-2', 'grade-5', 'grade-7'],
    'copper': ['c70600', 'c71500', 'c11000'],
    'high-alloy': ['alloy-20', '904l', 'smo-254', 'al-6xn', 'alloy-28'],
    'aluminium': ['6061-t6', '5083-h111', '6082-t6'],
  },
  'pipes-tubes': {
    'stainless-steel': ['304', '304l', '316', '316l', '321', '347', '310s', '904l'],
    'carbon-steel': ['a106-gr-b', 'a53-gr-b', 'api-5l-gr-b', 'a333-gr-6'],
    'alloy-steel': ['p5', 'p9', 'p11', 'p22', 'p91'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['nickel-200', 'nickel-201', 'incoloy-800', 'incoloy-825', 'alloy-20', 'inconel-625', 'monel-400', 'hastelloy-c276'],
    'monel': ['monel-400', 'monel-k500'],
    'inconel': ['inconel-600', 'inconel-601', 'inconel-625', 'inconel-718'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22', 'hastelloy-b2'],
    'titanium': ['grade-1', 'grade-2', 'grade-5', 'grade-7'],
    'copper': ['c70600', 'c71500', 'c12200', 'c11000'],
    'high-alloy': ['alloy-20', '904l', 'smo-254', 'al-6xn', 'alloy-28'],
    'aluminium': ['6061-t6', '6082-t6', '5083-h111', '5086'],
  },
  'sheets-plates': {
    'stainless-steel': ['304', '304l', '316', '316l', '321', '347', '310s', '904l', '410'],
    'carbon-steel': ['a516-gr-60', 'a516-gr-70'],
    'alloy-steel': ['a387-gr-11', 'a387-gr-22'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['nickel-200', 'nickel-201', 'incoloy-800', 'incoloy-825', 'alloy-20', 'inconel-625', 'monel-400', 'hastelloy-c276'],
    'monel': ['monel-400', 'monel-k500'],
    'inconel': ['inconel-600', 'inconel-601', 'inconel-625', 'inconel-718'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22', 'hastelloy-b2'],
    'titanium': ['grade-1', 'grade-2', 'grade-5', 'grade-7'],
    'copper': ['c70600', 'c71500', 'c11000', 'naval-brass'],
    'high-alloy': ['alloy-20', '904l', 'smo-254', 'al-6xn', 'alloy-28'],
    'aluminium': ['6061-t6', '6082-t6', '5083-h111', '5086', '7075-t6', '2014'],
  },
  'rods-bars': {
    'stainless-steel': ['304', '304l', '316', '316l', '321', '347', '310s', '410', '904l'],
    'carbon-steel': ['aisi-1018', 'aisi-1045', 'a105', 'a350-lf2'],
    'alloy-steel': ['aisi-4140', 'aisi-4340', 'f11', 'f22', 'f91'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['nickel-200', 'nickel-201', 'incoloy-800', 'incoloy-825', 'alloy-20', 'inconel-625', 'inconel-718', 'monel-400', 'hastelloy-c276'],
    'monel': ['monel-400', 'monel-k500'],
    'inconel': ['inconel-600', 'inconel-601', 'inconel-625', 'inconel-718'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22', 'hastelloy-b2'],
    'titanium': ['grade-1', 'grade-2', 'grade-5', 'grade-7'],
    'copper': ['c70600', 'c71500', 'naval-brass', 'c11000'],
    'high-alloy': ['alloy-20', '904l', 'smo-254', 'al-6xn', 'alloy-28'],
    'aluminium': ['6061-t6', '6082-t6', '7075-t6', '2014'],
  },
  'ferrule-fittings': {
    'stainless-steel': ['316', '316l', '304', '304l', '321', '904l'],
    'carbon-steel': ['aisi-1045', 'aisi-1018', 'a105'],
    'alloy-steel': ['f11', 'f22', 'aisi-4140'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['nickel-200', 'incoloy-825', 'alloy-20', 'inconel-625', 'monel-400', 'hastelloy-c276'],
    'monel': ['monel-400', 'monel-k500'],
    'inconel': ['inconel-600', 'inconel-625'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['grade-2', 'grade-5'],
    'copper': ['naval-brass', 'c70600', 'c71500'],
  },
  'dairy-pharma-fittings': {
    'stainless-steel': ['316l', '316', '304l', '304'],
    'carbon-steel': ['a105', 'a234-wpb'],
    'alloy-steel': ['f11', 'f22'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750'],
    'nickel-alloy': ['incoloy-825', 'alloy-20', 'hastelloy-c276', 'inconel-625'],
    'inconel': ['inconel-625'],
    'hastelloy': ['hastelloy-c22', 'hastelloy-c276'],
    'titanium': ['grade-2'],
  },

  // SUPPLIER DIVISION (9 Categories)
  'hose-pipes': {
    'stainless-steel': ['321', '316l', '316', '304l', '304'],
    'carbon-steel': ['astm-a1008', 'a106-gr-b', 'a53-gr-b'],
    'alloy-steel': ['f11', 'f22'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['inconel-625', 'hastelloy-c276', 'incoloy-825', 'monel-400'],
    'inconel': ['inconel-625', 'inconel-600'],
    'monel': ['monel-400'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['grade-2'],
    'high-alloy': ['alloy-20', '904l'],
  },
  'perforated-sheets': {
    'stainless-steel': ['304', '304l', '316', '316l', '310s', '430'],
    'carbon-steel': ['is-2062', 'astm-a1008'],
    'alloy-steel': ['a387-gr-11', 'a387-gr-22'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['inconel-600', 'inconel-625', 'monel-400', 'incoloy-825'],
    'inconel': ['inconel-600', 'inconel-625'],
    'monel': ['monel-400'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['grade-1', 'grade-2'],
    'high-alloy': ['alloy-20', '904l', 'smo-254'],
    'aluminium': ['5083-h111', '6061-t6'],
  },
  'wire-mesh': {
    'stainless-steel': ['304', '304l', '316', '316l', '314', '310s'],
    'carbon-steel': ['astm-a228', 'aisi-1045'],
    'alloy-steel': ['50crv4', 'aisi-4140'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['monel-400', 'inconel-600', 'inconel-625', 'nickel-200'],
    'inconel': ['inconel-600', 'inconel-601', 'inconel-625'],
    'monel': ['monel-400'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['grade-1', 'grade-2'],
    'high-alloy': ['904l', 'smo-254'],
  },
  'circle': {
    'stainless-steel': ['304', '304l', '316', '316l', '310s', '321', '430'],
    'carbon-steel': ['a516-gr-70', 'a516-gr-60', 'is-2062'],
    'alloy-steel': ['a387-gr-11', 'a387-gr-22'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['inconel-600', 'inconel-625', 'monel-400', 'incoloy-825', 'nickel-200'],
    'inconel': ['inconel-600', 'inconel-625'],
    'monel': ['monel-400'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['grade-1', 'grade-2', 'grade-5'],
    'high-alloy': ['alloy-20', '904l', 'smo-254'],
    'aluminium': ['5083-h111', '6061-t6', '5086'],
  },
  'flat-bars': {
    'stainless-steel': ['304', '304l', '316', '316l', '310s', '321', '410'],
    'carbon-steel': ['is-2062', 'aisi-1018', 'aisi-1045'],
    'alloy-steel': ['aisi-4140', 'aisi-4340'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['inconel-625', 'monel-400', 'hastelloy-c276', 'incoloy-825', 'nickel-200'],
    'inconel': ['inconel-600', 'inconel-625', 'inconel-718'],
    'monel': ['monel-400', 'monel-k500'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['grade-2', 'grade-5'],
    'copper': ['c11000', 'c10200', 'c70600', 'naval-brass'],
    'high-alloy': ['alloy-20', '904l', 'smo-254'],
    'aluminium': ['6061-t6', '6082-t6', '7075-t6'],
  },
  'patapatti-strips': {
    'stainless-steel': ['304', '304l', '316', '316l', '301', '430'],
    'carbon-steel': ['astm-a1008', 'sae-1075', 'is-2062'],
    'alloy-steel': ['50crv4', 'aisi-4140'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750'],
    'nickel-alloy': ['inconel-600', 'inconel-625', 'monel-400', 'nickel-201'],
    'inconel': ['inconel-600', 'inconel-601', 'inconel-625'],
    'monel': ['monel-400'],
    'hastelloy': ['hastelloy-c276'],
    'titanium': ['grade-1', 'grade-2'],
    'high-alloy': ['904l', 'smo-254'],
    'aluminium': ['5083-h111', '6061-t6'],
  },
  'ring': {
    'stainless-steel': ['304', '304l', '316', '316l', '321', '347', '310s'],
    'carbon-steel': ['a105', 'a350-lf2', 'aisi-1045'],
    'alloy-steel': ['aisi-4140', 'aisi-4340', 'aisi-8620', 'f11', 'f22'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['inconel-625', 'inconel-718', 'monel-400', 'hastelloy-c276'],
    'inconel': ['inconel-600', 'inconel-625', 'inconel-718'],
    'monel': ['monel-400', 'monel-k500'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['grade-2', 'grade-5'],
    'high-alloy': ['alloy-20', '904l', 'smo-254'],
  },
  'coil': {
    'stainless-steel': ['304', '304l', '316', '316l', '310s', '321', '430'],
    'carbon-steel': ['is-2062', 'astm-a1008'],
    'alloy-steel': ['a387-gr-11', 'a387-gr-22'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750'],
    'nickel-alloy': ['inconel-600', 'inconel-625', 'monel-400', 'incoloy-825'],
    'inconel': ['inconel-600', 'inconel-625'],
    'monel': ['monel-400'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['grade-1', 'grade-2'],
    'high-alloy': ['alloy-20', '904l', 'smo-254'],
    'aluminium': ['5083-h111', '6061-t6', '5086'],
  },
  'wires': {
    'stainless-steel': ['304', '304l', '316', '316l', 'er308l', 'er316l', '310s', '321'],
    'carbon-steel': ['astm-a228', 'aisi-1018', 'aisi-1045'],
    'alloy-steel': ['er80s-b2', 'er90s-b3', '50crv4'],
    'duplex-super-duplex': ['er2209', 's31803', 's32205', 'er2594', 's32750'],
    'nickel-alloy': ['ernicrmo-3', 'ernicu-7', 'inconel-625', 'inconel-718', 'monel-400', 'hastelloy-c276'],
    'inconel': ['ernicrmo-3', 'inconel-600', 'inconel-625', 'inconel-718'],
    'monel': ['ernicu-7', 'monel-400', 'monel-k500'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['erti-2', 'erti-5', 'grade-2', 'grade-5'],
    'high-alloy': ['alloy-20', '904l'],
    'aluminium': ['6061-t6'],
  },
};

/**
 * Product-specific engineering & manufacturing context metadata
 */
export const PRODUCT_GRADE_CONTEXT = {
  'forging': {
    productName: 'Forging & Forged Fittings',
    manufacturingInfo: 'Closed-die hot forged billets normalized/solution-annealed and CNC precision machined to Socket Weld and NPT/BSPT Screwed profiles with volumetric NDT verification.',
    availableSpecs: 'Pressure Ratings: Class 2000#, 3000#, 6000#, 9000# | Size Range: 1/8" NB to 4" NB | Dimensional Codes: ASME B16.11, BS 3799, MSS SP-79 / SP-83 / SP-95',
    dimensionalStd: 'ASME B16.11 / BS 3799 / MSS SP-83',
  },
  'flanges': {
    productName: 'Industrial Flanges',
    manufacturingInfo: 'Forged from certified grain-refined billets, heat treated, and CNC turned with serrated Raised Face (RF), Flat Face (FF), or Ring Type Joint (RTJ) seating.',
    availableSpecs: 'Pressure Classes: Class 150, 300, 400, 600, 900, 1500, 2500 (PN6–PN420) | Size Range: 1/2" NB to 48" NB | Dimensional Codes: ASME B16.5, B16.47 Series A & B, DIN EN 1092-1',
    dimensionalStd: 'ASME B16.5 / ASME B16.47 / DIN EN 1092-1',
  },
  'fasteners': {
    productName: 'Industrial Fasteners',
    manufacturingInfo: 'Cold or hot forged heads with precision rolled or cut UNC/UN/Metric threads, controlled quench-and-temper or solution annealing, and full proof-load / hardness verification.',
    availableSpecs: 'Forms: Heavy Hex Bolts, Continuous Stud Bolts, Double-End Studs, Heavy Hex Nuts, Flat/Spring Washers | Size Range: M6–M100 (1/4"–4") | Dimensional Codes: ASME B18.2.1, B18.2.2, DIN 931/933/934',
    dimensionalStd: 'ASME B18.2.1 / ASME B18.2.2 / DIN 933 / DIN 934',
  },
  'butt-weld-fittings': {
    productName: 'Butt Weld Pipe Fittings',
    manufacturingInfo: 'Mandrel-formed seamless or EFW/SAW cold-formed and solution-annealed / normalized fittings with beveled weld ends per ASME B16.25 and 100% dimensional check.',
    availableSpecs: 'Schedules: SCH 5S, 10S, 40S/STD, 80S/XS, 160, XXS | Size Range: 1/2" NB to 48" NB | Dimensional Codes: ASME B16.9, MSS SP-43, MSS SP-75',
    dimensionalStd: 'ASME B16.9 / MSS SP-43 / ASME B16.25',
  },
  'pipes-tubes': {
    productName: 'Pipes & Tubes',
    manufacturingInfo: 'Supplied in hot-extruded/cold-pilgered seamless and laser/TIG/EFW welded executions with pickling, passivation, bright annealing, and hydrostatic or eddy-current testing.',
    availableSpecs: 'Size Range: 1/8" NB to 24" NB (Pipes) & 6mm to 101.6mm OD (Heat Exchanger/Instrumentation Tubes) | Schedules: SCH 5S–XXS | Dimensional Codes: ASME B36.19M, B36.10M',
    dimensionalStd: 'ASME B36.19M / ASME B36.10M',
  },
  'sheets-plates': {
    productName: 'Sheets & Plates',
    manufacturingInfo: 'Hot-rolled annealed & pickled (HRAP No. 1) heavy plates and cold-rolled 2B/No.4 sheets supplied with flattening, ultrasonic lamination check, and waterjet/plasma custom cutting.',
    availableSpecs: 'Thickness Range: 0.5 mm to 100 mm | Widths: 1000mm, 1250mm, 1500mm, 2000mm, 2500mm | Surface Finishes: 2B, BA, No. 4, No. 1 HRAP | Mill Cert: EN 10204 3.1',
    dimensionalStd: 'ASTM A480 / ASTM A20 / EN 10088-2',
  },
  'rods-bars': {
    productName: 'Rods & Bars',
    manufacturingInfo: 'Hot rolled, forged, peeled, cold drawn, or centerless ground bars with ultrasonically checked internal soundness for valve stems, shafting, and CNC machining.',
    availableSpecs: 'Diameter / Section: 3 mm to 350 mm Round, Hex & Square | Tolerances: h8, h9, h11, k12 | Lengths: 3m to 6m Random or Cut-to-Length',
    dimensionalStd: 'ASTM A484 / ASTM A29 / ISO 286-2',
  },
  'ferrule-fittings': {
    productName: 'Instrumentation Ferrule Fittings',
    manufacturingInfo: 'CNC precision machined from traceable barstock and forgings with hardened front/back twin ferrules engineered for vibration-proof metal-to-metal compression tube seals.',
    availableSpecs: 'Tube OD Compatibility: 1/8" to 2" & 3mm to 50mm OD | Working Ratings: Matched to heavy-wall seamless instrumentation tubing | Thread Connections: NPT, BSPT, BSPP',
    dimensionalStd: 'ASME B1.20.1 / SAE J514 / ISO 8434 Compatibility',
  },
  'dairy-pharma-fittings': {
    productName: 'Sanitary Dairy & Pharma Fittings',
    manufacturingInfo: 'Precision formed and CNC-finished sanitary ferrules, Tri-Clover clamps, SMS/DIN unions, and bends electro-polished and passivated for crevice-free hygienic fluid paths.',
    availableSpecs: 'Surface Roughness: Mechanically polished & electro-polished (Ra ≤ 0.4 µm / ASME BPE SF4) | Sizes: 1/2" to 6" OD (DN10–DN150) | Standards: ASME BPE, 3-A Sanitary, DIN 11850 / 11851, SMS',
    dimensionalStd: 'ASME BPE / 3-A Sanitary / DIN 11851',
  },

  // SUPPLIER DIVISION PRODUCT CONTEXTS
  'hose-pipes': {
    productName: 'Flexible Metallic Hose Pipes',
    manufacturingInfo: 'Hydroformed or mechanically corrugated annular bellows core reinforced with single or double high-tensile wire overbraiding and TIG-welded ASME/BS flanged or NPT end terminations.',
    availableSpecs: 'Construction: Annular Corrugated Core + Single/Double Wire Overbraid | Size Range: 1/4" NB to 12" NB (DN6–DN300) | End Fittings: ASME Flanges, BSP/NPT Unions, Camlocks | Codes: ISO 10380, BS 6501 Pt. 1',
    dimensionalStd: 'ISO 10380 / BS 6501 Type A & B',
  },
  'perforated-sheets': {
    productName: 'Industrial Perforated Sheets',
    manufacturingInfo: 'CNC turret-punched and gang-die perforated sheets flattened through multi-roll precision levelers with controlled margin borders and clean burr-removed hole profiles.',
    availableSpecs: 'Hole Patterns: Round (Staggered/Straight), Square, Slotted & Hexagonal | Hole Dia: 0.5 mm to 100 mm | Open Area: 10% to 70% | Thickness: 0.5 mm to 16 mm',
    dimensionalStd: 'ASTM A240 / A480 / DIN 24041',
  },
  'wire-mesh': {
    productName: 'Woven Wire Cloth & Mesh',
    manufacturingInfo: 'Shuttled precision wire weaving looms producing tensioned plain square weave, twilled weave, and high-pressure Plain/Twilled Dutch filter cloth in rolls and cut disc packs.',
    availableSpecs: 'Mesh Range: 2 Mesh to 500 Mesh | Wire Diameter: 0.025 mm to 4.5 mm | Weaves: Plain, Twilled, Dutch & Crimped Vibrating | Standards: ASTM E2016, ISO 9044',
    dimensionalStd: 'ASTM E2016 / ISO 9044',
  },
  'circle': {
    productName: 'Circles & Round Blanks',
    manufacturingInfo: 'Precision CNC laser, abrasive waterjet, and plasma cut circular discs blanked from ultrasonic-tested plate and sheet stock with smooth square edges ready for dished-end spinning.',
    availableSpecs: 'Outer Diameter: 50 mm to 3000 mm | Thickness: 0.5 mm to 60 mm | Edge Conditioning: Clean Burr-Free Sheared / Waterjet / Machined | Surface: 2B, HRAP No.1, Pickled',
    dimensionalStd: 'ASTM A240 / A516 / A480 Cut Blanks',
  },
  'flat-bars': {
    productName: 'Solid Flat Bars & Flats',
    manufacturingInfo: 'Supplied as hot-rolled annealed & pickled (HRAP), sheared & edge-rolled strip flats, and precision cold-drawn square-edge flat bars straightness checked along length.',
    availableSpecs: 'Widths: 10 mm to 200 mm | Thicknesses: 3 mm to 50 mm | Edges: Conditioned Square, Round Edge, or De-burred Slit | Lengths: 3m to 6m Random or Fixed Cut',
    dimensionalStd: 'DIN 1017 / ASTM A276 / ASTM A484',
  },
  'patapatti-strips': {
    productName: 'Precision Patapatti & Metal Strips',
    manufacturingInfo: 'Precision gang-slit coils slit to narrow widths with shaved, de-burred safe round edges and temper rolling from soft annealed through quarter-hard, half-hard, and full spring tempers.',
    availableSpecs: 'Thickness Range: 0.10 mm to 6.0 mm | Width Range: 6 mm to 150 mm | Tempers: Soft Annealed, 1/4H, 1/2H, Full Hard / Spring | Surface: 2B, BA, Mirror, Blue-Tempered',
    dimensionalStd: 'ASTM A666 / ASTM A480 / EN 10132-4',
  },
  'ring': {
    productName: 'Forged Rings & Rolled Rings',
    manufacturingInfo: 'Upset and pierced billets expanded on radial-axial ring rolling mills to achieve circumferential grain flow, solution-annealed or Q&T heat treated, ultrasonic inspected, and proof-machined.',
    availableSpecs: 'Outer Diameter: 150 mm to 3500 mm | Wall Heights: 25 mm to 600 mm | Condition: As-Forged, Proof-Machined, or Finish CNC Turned | NDT: 100% UT per ASTM A388',
    dimensionalStd: 'ASTM A182 / ASTM A105 / ASTM A388',
  },
  'coil': {
    productName: 'CR / HR Coils & Slit Coils',
    manufacturingInfo: 'Prime continuous mill cold-rolled (2B / BA / No.4) and hot-rolled annealed & pickled (HRAP No.1) wide coils and custom precision slit baby coils with interleaved paper protection.',
    availableSpecs: 'Thickness: 0.30 mm to 12.0 mm | Standard Widths: 1000 mm, 1250 mm, 1500 mm (Custom Slit: 20 mm+) | Coil ID: 508 mm / 610 mm | Mill Cert: EN 10204 3.1',
    dimensionalStd: 'ASTM A240 / ASTM A480 / ASTM A1008',
  },
  'wires': {
    productName: 'Industrial Wires & Wire Rods',
    manufacturingInfo: 'Multi-pass tungsten-carbide and diamond die cold drawing with continuous strand bright annealing or soap-drawn cold-heading coating, supplied in precision level-layer spools, coils, and cut TIG lengths.',
    availableSpecs: 'Wire Diameter: 0.10 mm to 12.0 mm | Forms: Catchweight Coils, DIN BS300 Spools, 1000mm TIG Cut Rods | Execution: Bright Annealed, Spring Hard, TIG/MIG AWS Filler',
    dimensionalStd: 'ASTM A580 / AWS A5.9 / A5.14 / A5.16 / A5.28',
  },
};

const getProductSpecificStandardLabel = (gradeKey, baseStandard, productKey) => {
  const g = gradeKey.toLowerCase();
  if (productKey === 'flanges') {
    if (['304', '304l', '316', '316l', '321', '347', '310s', '904l'].includes(g)) return `ASTM A182 Grade F${g.toUpperCase()} / ASME SA182`;
    if (['f51', 's31803'].includes(g)) return 'ASTM A182 Grade F51 (UNS S31803) / ASME B16.5';
    if (['f60', 's32205'].includes(g)) return 'ASTM A182 Grade F60 (UNS S32205) / ASME B16.5';
    if (['f53', 's32750'].includes(g)) return 'ASTM A182 Grade F53 (UNS S32750) / NORSOK M-650';
    if (['f55', 's32760'].includes(g)) return 'ASTM A182 Grade F55 (UNS S32760) / NORSOK M-650';
  }
  if (productKey === 'forging') {
    if (['304', '304l', '316', '316l', '321', '347', '310s', '904l'].includes(g)) return `ASTM A182 F${g.toUpperCase()} / ASME B16.11`;
    if (['f51', 's31803', 'f60', 's32205', 'f53', 's32750', 'f55', 's32760'].includes(g)) return `${baseStandard.split('/')[0].trim()} / ASME B16.11`;
  }
  if (productKey === 'butt-weld-fittings') {
    if (['304', '304l', '316', '316l', '321', '347', '310s', '904l'].includes(g)) return `ASTM A403 Grade WP${g.toUpperCase()} / ASME B16.9`;
    if (['s31803', 'f51', 's32205', 'f60', 's32750', 'f53', 's32760', 'f55'].includes(g)) return `ASTM A815 UNS ${g.startsWith('s') ? g.toUpperCase() : g.toUpperCase()} / ASME B16.9`;
  }
  if (productKey === 'pipes-tubes') {
    if (['304', '304l', '316', '316l', '321', '347', '310s'].includes(g)) return `ASTM A312 TP${g.toUpperCase()} / A213 / A269`;
    if (g === '904l') return 'ASTM A312 / B677 UNS N08904 (904L)';
    if (['s31803', 'f51', 's32205', 'f60', 's32750', 'f53', 's32760', 'f55'].includes(g)) return 'ASTM A790 / A789 / ASME B36.19M';
  }
  if (productKey === 'sheets-plates') {
    if (['304', '304l', '316', '316l', '321', '347', '310s', '410'].includes(g)) return `ASTM A240 Type ${g.toUpperCase()} / ASME SA240`;
    if (g === '904l') return 'ASTM A240 / B625 UNS N08904';
    if (['s31803', 's32205', 's32750', 's32760'].includes(g)) return 'ASTM A240 / ASME SA240';
  }
  if (productKey === 'rods-bars') {
    if (['304', '304l', '316', '316l', '321', '347', '310s', '410'].includes(g)) return `ASTM A276 / A479 Type ${g.toUpperCase()}`;
    if (g === '904l') return 'ASTM B649 / A479 UNS N08904';
  }
  if (productKey === 'fasteners') {
    if (g === '304' || g === '304l') return 'ASTM A193 B8 / A194 Gr. 8 / ISO 3506 A2';
    if (g === '316' || g === '316l') return 'ASTM A193 B8M / A194 Gr. 8M / ISO 3506 A4';
  }
  if (productKey === 'ferrule-fittings') {
    if (['316', '316l', '304', '304l', '321'].includes(g)) return `ASTM A276 / A182 F${g.toUpperCase()} Barstock`;
  }
  if (productKey === 'dairy-pharma-fittings') {
    if (['316l', '316', '304l', '304'].includes(g)) return `ASME BPE / 3-A / DIN 11850 AISI ${g.toUpperCase()}`;
  }
  if (productKey === 'hose-pipes') {
    if (['321', '316l', '316', '304l', '304'].includes(g)) return `ISO 10380 / BS 6501 AISI ${g.toUpperCase()} Bellows & Braid`;
  }
  if (productKey === 'perforated-sheets') {
    if (['304', '304l', '316', '316l', '310s', '430'].includes(g)) return `ASTM A240 Type ${g.toUpperCase()} / DIN 24041 Perforated`;
  }
  if (productKey === 'wire-mesh') {
    if (['304', '304l', '316', '316l', '314', '310s'].includes(g)) return `ASTM E2016 / ASTM A580 AISI ${g.toUpperCase()} Woven Cloth`;
  }
  if (productKey === 'circle') {
    if (['304', '304l', '316', '316l', '310s', '321', '430'].includes(g)) return `ASTM A240 / A480 Type ${g.toUpperCase()} Blank`;
  }
  if (productKey === 'flat-bars') {
    if (['304', '304l', '316', '316l', '310s', '321', '410'].includes(g)) return `ASTM A276 / DIN 1017 Type ${g.toUpperCase()}`;
  }
  if (productKey === 'patapatti-strips') {
    if (['304', '304l', '316', '316l', '301', '430'].includes(g)) return `ASTM A666 / A240 Type ${g.toUpperCase()} Slit Strip`;
  }
  if (productKey === 'ring') {
    if (['304', '304l', '316', '316l', '321', '347', '310s'].includes(g)) return `ASTM A182 Grade F${g.toUpperCase()} Rolled Ring`;
    if (['s31803', 's32205', 's32750', 's32760'].includes(g)) return `ASTM A182 ${g.toUpperCase()} Seamless Forged Ring`;
  }
  if (productKey === 'coil') {
    if (['304', '304l', '316', '316l', '310s', '321', '430'].includes(g)) return `ASTM A240 / A480 Type ${g.toUpperCase()} Mill Coil`;
  }
  if (productKey === 'wires') {
    if (['304', '304l', '316', '316l', '310s', '321'].includes(g)) return `ASTM A580 Type ${g.toUpperCase()} Cold Drawn Wire`;
  }
  return baseStandard;
};

export const getGradeBySlug = (gradeSlug) => {
  if (!gradeSlug) return null;
  const s = gradeSlug.toLowerCase().trim();
  if (GRADES_DB[s]) return GRADES_DB[s];
  const aliasTarget = GRADE_ALIASES[s];
  if (aliasTarget && GRADES_DB[aliasTarget]) {
    return { ...GRADES_DB[aliasTarget], slug: s };
  }
  return null;
};

/**
 * Returns full product-aware, material-aware grade detail object for GradeDetailPage
 */
export const getGradeForProductMaterial = (gradeSlug, materialSlug, productSlug) => {
  if (!gradeSlug) return null;
  const requestedSlug = gradeSlug.toLowerCase().trim();
  const baseGrade = getGradeBySlug(requestedSlug);
  if (!baseGrade) return null;

  const normProd = normalizeCatProdKey(productSlug);
  const prodCtx = PRODUCT_GRADE_CONTEXT[normProd];

  const resolvedKey = GRADE_ALIASES[requestedSlug] || requestedSlug;
  const contextStandard = getProductSpecificStandardLabel(requestedSlug, baseGrade.standard, normProd);

  return {
    ...baseGrade,
    slug: requestedSlug,
    canonicalKey: resolvedKey,
    standard: contextStandard,
    productOverview: prodCtx
      ? `${prodCtx.productName} precision manufactured in ${baseGrade.designation} to ${contextStandard} and ${prodCtx.dimensionalStd}.`
      : baseGrade.overview,
    manufacturingInfo: prodCtx ? prodCtx.manufacturingInfo : null,
    availableSpecs: prodCtx ? prodCtx.availableSpecs : null,
    dimensionalStd: prodCtx ? prodCtx.dimensionalStd : null,
  };
};

/**
 * Returns technically verified grades array compatible with the given Product + Material
 */
export const getGradesForProductMaterial = (productSlug, materialSlug) => {
  const normProd = normalizeCatProdKey(productSlug);
  const normMat = normalizeCatMatKey(materialSlug);
  const productMap = PRODUCT_MATERIAL_GRADES[normProd];

  if (productMap && productMap[normMat]) {
    return productMap[normMat]
      .map((slugKey) => {
        const g = getGradeForProductMaterial(slugKey, normMat, normProd);
        if (!g) return null;
        // Include searchable aliases for strict URL resolution
        const matchingAliases = Object.entries(GRADE_ALIASES)
          .filter(([, target]) => target === (GRADE_ALIASES[slugKey] || slugKey))
          .map(([alias]) => alias);
        return {
          ...g,
          aliases: [...new Set([slugKey, g.canonicalKey, ...matchingAliases].filter(Boolean))],
        };
      })
      .filter(Boolean);
  }

  return getGradesForMaterial(materialSlug);
};

export const getFlangeTypeBySlug = (typeSlug) => {
  return FLANGE_TYPES.find((t) => t.slug === typeSlug);
};

export const getFastenerTypeBySlug = (typeSlug, materialSlug) => {
  if (!typeSlug) return null;
  const s = typeSlug.toLowerCase();
  const all = getFastenerTypesForMaterial(materialSlug);
  const found = all.find((t) => t.slug === s || (t.aliases && t.aliases.includes(s)));
  if (found) return found;
  return all[0] || null;
};

export const getForgedFittingTypeBySlug = (typeSlug, materialSlug) => {
  if (!typeSlug) return null;
  const s = typeSlug.toLowerCase();
  const found = FORGED_FITTING_TYPES.find(
    (t) => t.slug === s || (t.aliases && t.aliases.includes(s))
  );
  if (!found) return null;
  return {
    ...found,
    image: getForgingImageForMaterial(materialSlug, found.slug) || found.image,
  };
};

export const getButtWeldTypeBySlug = (typeSlug, materialSlug) => {
  if (!typeSlug) return null;
  const s = typeSlug.toLowerCase();
  const all = getButtWeldTypesForMaterial(materialSlug);
  const found = all.find((t) => t.slug === s || (t.aliases && t.aliases.includes(s)));
  if (found) return found;
  return all[0] || null;
};

export const getTypesForProduct = (productSlug, materialSlug) => {
  if (productSlug === 'flanges') return FLANGE_TYPES;
  if (productSlug === 'fasteners') return getFastenerTypesForMaterial(materialSlug);
  if (productSlug === 'butt-weld-fittings' || productSlug === 'buttweld') return getButtWeldTypesForMaterial(materialSlug);
  if (productSlug === 'forged-fittings' || productSlug === 'forging') {
    return FORGED_FITTING_TYPES.map((type) => ({
      ...type,
      image: getForgingImageForMaterial(materialSlug, type.slug) || type.image,
    }));
  }
  return [];
};

export const getGradesForMaterial = (materialSlug) => {
  if (!materialSlug) return [];
  const s = normalizeCatMatKey(materialSlug);
  if (s === 'monel') {
    return Object.values(GRADES_DB).filter(
      (g) => g.slug.includes('monel') || (g.designation && g.designation.toLowerCase().includes('monel'))
    );
  }
  if (s === 'inconel') {
    return Object.values(GRADES_DB).filter(
      (g) => g.slug.includes('inconel') || (g.designation && g.designation.toLowerCase().includes('inconel'))
    );
  }
  if (s === 'hastelloy') {
    return Object.values(GRADES_DB).filter(
      (g) => g.slug.includes('hastelloy') || (g.designation && g.designation.toLowerCase().includes('hastelloy'))
    );
  }
  if (s === 'titanium') {
    return Object.values(GRADES_DB).filter(
      (g) => g.materialSlug === 'titanium' || g.slug.includes('grade-')
    );
  }
  if (s === 'nickel-alloy') {
    return Object.values(GRADES_DB).filter((g) => g.materialSlug === 'nickel-alloys' || g.materialSlug === 'nickel-alloy');
  }
  if (s === 'copper') {
    return Object.values(GRADES_DB).filter((g) => g.materialSlug === 'copper-alloys' || g.materialSlug === 'copper');
  }
  if (s === 'high-alloy') {
    return Object.values(GRADES_DB).filter((g) => g.materialSlug === 'high-alloy' || g.slug === '904l');
  }
  if (s === 'aluminium') {
    return Object.values(GRADES_DB).filter((g) => g.materialSlug === 'aluminium');
  }
  return Object.values(GRADES_DB).filter((g) => g.materialSlug === s);
};

/**
 * Returns complete composite product context
 */
export const getCompositeProduct = (materialSlug, productSlug) => {
  const material = getMaterialBySlug(materialSlug) || MATERIALS[0];
  const taxonomy = getProductTaxonomyBySlug(productSlug) || PRODUCT_TAXONOMY[0];
  const grades = getGradesForProductMaterial(taxonomy.slug, material.slug);
  const types = getTypesForProduct(taxonomy.slug, material.slug);

  // Derive relevant hero image
  let heroImage = '';
  if (taxonomy.slug === 'flanges') {
    heroImage = resolveCatalogueAsset('our product images/flanges.png') || resolveCatalogueAsset('Product Section/Manufacturer division/Flanges/stainless steel.avif');
  } else if (taxonomy.slug === 'fasteners') {
    heroImage = getFastenerHeroImage(material.slug);
  } else if (taxonomy.slug === 'forging' || taxonomy.slug === 'forged-fittings') {
    heroImage = getForgingImageForMaterial(material.slug, 'elbow') || resolveCatalogueAsset('our product images/forged fittings.png') || resolveCatalogueAsset('Product Section/Manufacturer division/Forged Fittings/stainles steel.jpg');
  } else if (taxonomy.slug === 'butt-weld-fittings' || taxonomy.slug === 'buttweld') {
    heroImage = getButtWeldHeroImage(material.slug) || resolveCatalogueAsset('our product images/butt weld fittings.png');
  } else if (taxonomy.slug === 'pipes-tubes') {
    heroImage = (material.slug.includes('copper') ? resolveCatalogueAsset('Product Section/Supplier division/Pipes and Tubes/copper.png') : '') ||
                resolveCatalogueAsset('our product images/pipes and tubes.png');
  } else if (taxonomy.slug === 'sheets-plates') {
    heroImage = (material.slug.includes('copper') ? resolveCatalogueAsset('Product Section/Supplier division/Sheet and plates/copper.png') : '') ||
                resolveCatalogueAsset('our product images/sheet and plates.png');
  } else if (taxonomy.slug === 'rods-bars') {
    heroImage = (material.slug.includes('copper') ? resolveCatalogueAsset('Product Section/Supplier division/Rods and BArs/copper.png') : '') ||
                resolveCatalogueAsset('our product images/rods and bars.png');
  } else if (taxonomy.slug === 'flat-bars') {
    const flatFileMap = {
      'stainless-steel': 'Stainless-Steel-Flat-Bar.jpg',
      'carbon-steel': 'carbon.avif',
      'alloy-steel': 'alloy steel.jpg',
      'duplex-super-duplex': 'duplex.jpg',
      'nickel-alloys': 'nikle.png',
      'titanium': 'titanium-flat-bar.jpg',
      'copper-alloys': 'copper.jpg',
    };
    const fname = flatFileMap[material.slug] || 'Stainless-Steel-Flat-Bar.jpg';
    heroImage =
      resolveCatalogueAsset(`Product Section/Supplier division/flat/${fname}`) ||
      resolveCatalogueAsset('Product Section/Supplier division/flat/Stainless-Steel-Flat-Bar.jpg');
  } else if (taxonomy.slug === 'hose-pipes') {
    const hpMap = {
      'stainless-steel': 'hose_stainless_steel.png',
      'carbon-steel': 'hose_carbon_steel.png',
      'alloy-steel': 'hose_alloy_steel.png',
      'duplex-super-duplex': 'hose_duplex.png',
      'nickel-alloys': 'hose_nickel_alloy.png',
      'inconel': 'hose_nickel_alloy.png',
      'monel': 'hose_nickel_alloy.png',
      'hastelloy': 'hose_nickel_alloy.png',
      'titanium': 'hose_titanium.png',
    };
    const fname = hpMap[material.slug] || 'hose_pipes_collage.png';
    heroImage = resolveCatalogueAsset(`Product Section/Manufacturer division/Hose Pipes/${fname}`);
  } else if (taxonomy.slug === 'perforated-sheets') {
    const psMap = {
      'stainless-steel': 'stainless steel.png',
      'carbon-steel': 'carbon.png',
      'alloy-steel': 'Alloy steel.png',
      'duplex-super-duplex': 'Duplex.png',
      'nickel-alloys': 'nikle alloy.png',
      'inconel': 'nikle alloy.png',
      'monel': 'nikle alloy.png',
      'hastelloy': 'nikle alloy.png',
      'titanium': 'titanium.png',
    };
    const fname = psMap[material.slug] || 'stainless steel.png';
    heroImage = resolveCatalogueAsset(`Product Section/Manufacturer division/Perforated sheet/${fname}`);
  } else if (taxonomy.slug === 'wire-mesh') {
    const wmMap = {
      'stainless-steel': 'Stainless steel.png',
      'carbon-steel': 'Carbon.png',
      'alloy-steel': 'alloy steel.png',
      'duplex-super-duplex': 'Duplex.png',
      'nickel-alloys': 'Nikle Alloys.png',
      'inconel': 'Nikle Alloys.png',
      'monel': 'Nikle Alloys.png',
      'hastelloy': 'Nikle Alloys.png',
      'titanium': 'titanium.png',
    };
    const fname = wmMap[material.slug] || 'Stainless steel.png';
    heroImage = resolveCatalogueAsset(`Product Section/Manufacturer division/Wire Mesh/${fname}`);
  } else if (taxonomy.slug === 'circle') {
    const cirMap = {
      'stainless-steel': 'Stainless steel.png',
      'carbon-steel': 'carbon.jpg',
      'alloy-steel': 'alloy steel.jpg',
      'duplex-super-duplex': 'duplex.jpg',
      'nickel-alloys': 'nikle.webp',
      'inconel': 'nikle.webp',
      'monel': 'nikle.webp',
      'hastelloy': 'nikle.webp',
      'titanium': 'Titanium.png',
    };
    const fname = cirMap[material.slug] || 'Stainless steel.png';
    heroImage = resolveCatalogueAsset(`Product Section/Supplier division/Circle/${fname}`);
  } else if (taxonomy.slug === 'patapatti-strips') {
    const patMap = {
      'stainless-steel': 'stainless steel.jpeg',
      'carbon-steel': 'carbon.jpg',
      'alloy-steel': 'alloy steel.jpg',
      'duplex-super-duplex': 'duplex.webp',
      'nickel-alloys': 'nikle.webp',
      'inconel': 'nikle.webp',
      'monel': 'nikle.webp',
      'hastelloy': 'nikle.webp',
      'titanium': 'titainium.jpg',
    };
    const fname = patMap[material.slug] || 'stainless steel.jpeg';
    heroImage = resolveCatalogueAsset(`Product Section/Supplier division/Patapatti/${fname}`);
  } else if (taxonomy.slug === 'ring') {
    const ringMap = {
      'stainless-steel': 'stainless steel.jpg',
      'carbon-steel': 'carbon.jpeg',
      'alloy-steel': 'alloy steel.jpg',
      'duplex-super-duplex': 'duplex.jpg',
      'nickel-alloys': 'nikle.jpeg',
      'inconel': 'nikle.jpeg',
      'monel': 'nikle.jpeg',
      'hastelloy': 'nikle.jpeg',
      'titanium': 'titainium.webp',
    };
    const fname = ringMap[material.slug] || 'stainless steel.jpg';
    heroImage = resolveCatalogueAsset(`Product Section/Supplier division/Ring/${fname}`);
  } else if (taxonomy.slug === 'coil') {
    const coilMap = {
      'stainless-steel': 'stainless steel.jpg',
      'carbon-steel': 'carbon.jpeg',
      'alloy-steel': 'alloy steel.jpg',
      'duplex-super-duplex': 'duplex.jpg',
      'nickel-alloys': 'nikle.webp',
      'inconel': 'nikle.webp',
      'monel': 'nikle.webp',
      'hastelloy': 'nikle.webp',
      'titanium': 'Titanium-Coils.jpg',
    };
    const fname = coilMap[material.slug] || 'stainless steel.jpg';
    heroImage = resolveCatalogueAsset(`Product Section/Supplier division/Coil/${fname}`);
  } else if (taxonomy.slug === 'wires') {
    const wireMap = {
      'stainless-steel': 'stainless steel.png',
      'carbon-steel': 'carbon.png',
      'alloy-steel': 'alloy steel.png',
      'duplex-super-duplex': 'duplex.png',
      'nickel-alloys': 'Nikle.png',
      'inconel': 'Nikle.png',
      'monel': 'Nikle.png',
      'hastelloy': 'Nikle.png',
      'titanium': 'titainium.png',
    };
    const fname = wireMap[material.slug] || 'stainless steel.png';
    heroImage = resolveCatalogueAsset(`Product Section/Supplier division/Wires/${fname}`);
  } else {
    heroImage = resolveCatalogueAsset(`Product Section/Manufacturer division/${taxonomy.name}/stainless steel.jpg`) ||
                resolveCatalogueAsset(`Product Section/Supplier division/${taxonomy.name}/stainless steel.png`);
  }

  const isForging = taxonomy.slug === 'forging' || taxonomy.slug === 'forged-fittings';
  const isSupplierDivision = taxonomy.categoryDivision === 'Supplier Division';
  const supplierCtx = isSupplierDivision ? PRODUCT_GRADE_CONTEXT[taxonomy.slug] : null;

  return {
    material,
    taxonomy,
    grades,
    types,
    heroImage,
    fullName: `${material.name} ${taxonomy.displayName || taxonomy.name}`,
    title: `${material.name} ${taxonomy.displayName || taxonomy.name}`,
    standards: `${taxonomy.name === 'Flanges' ? 'ASME B16.5, ASME B16.47, DIN EN 1092-1, MSS SP-44' : taxonomy.name === 'Fasteners' ? 'ASTM A193, ASTM A194, ASME B18.2.1, ISO 4014' : isForging ? 'ASME B16.11, BS 3799, MSS SP-79/83/95, ASTM A182 / B564 / A105' : supplierCtx ? `${supplierCtx.dimensionalStd}, EN 10204 3.1 Certified` : 'ASTM / ASME Standards, EN 10204 3.1 Certified'}`,
  };
};
