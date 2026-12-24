export interface ProductCategory {
  slug: string;
  num: string;
  name: string;
  shortName: string;
  shortDescription: string;
  overview: string[];
  offeringsTitle: string;
  keyOfferings: {
    title: string;
    description: string;
    image: string;
  }[];
  image: string;
  iconName:
    | "ShieldCheck"
    | "Stethoscope"
    | "ClipboardList"
    | "Truck"
    | "Droplets"
    | "Armchair";
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "safety-equipment",
    num: "01",
    name: "Safety Equipment",
    shortName: "Safety Equipment",
    shortDescription:
      "Certified personal protective equipment (PPE), industrial fall protection, and workplace safety gear meeting international HSE standards.",
    overview: [
      "Workplace safety is non-negotiable across oil and gas, construction, maritime, and industrial operations. Quicka Nig Ltd supplies a comprehensive range of certified Safety Equipment engineered to protect your workforce in demanding environments.",
      "We source directly from globally recognized safety manufacturers to guarantee durability, comfort, and strict compliance with OSHA, ISO, and Nigerian industrial safety regulations—delivered reliably to your sites nationwide.",
    ],
    offeringsTitle: "Key Safety Equipment Supplied",
    keyOfferings: [
      {
        title: "Head, Eye & Hearing Protection",
        description:
          "Industrial hard hats, impact-resistant safety goggles, face shields, and high-attenuation ear muffs and earplugs.",
        image: "/images/offerings/head-eye-hearing.jpg",
      },
      {
        title: "Protective Workwear & Footwear",
        description:
          "Flame-resistant coveralls, high-visibility reflective vests, chemical-resistant aprons, and steel-toe safety boots.",
        image: "/images/offerings/workwear-footwear.jpg",
      },
      {
        title: "Respiratory & Fall Protection",
        description:
          "Particulate respirators, gas detection gear, full-body safety harnesses, lanyards, and confined-space rescue kits.",
        image: "/images/offerings/respiratory-fall.jpg",
      },
      {
        title: "Fire Safety & Emergency Response",
        description:
          "Fire extinguishers, emergency eyewash stations, spill containment kits, safety signage, and first-aid cabinets.",
        image: "/images/offerings/fire-safety.jpg",
      },
    ],
    image: "/images/safety-equip.jpg",
    iconName: "ShieldCheck",
  },
  {
    slug: "medical-supplies-and-equipment",
    num: "02",
    name: "Medical Supplies and Equipment",
    shortName: "Medical Supplies & Equipment",
    shortDescription:
      "Hospital-grade diagnostic instruments, clinical consumables, and healthcare facility equipment sourced with strict quality assurance.",
    overview: [
      "Reliable healthcare delivery depends on timely access to authentic, high-precision medical equipment and consumables. Quicka Nig Ltd partners with accredited global manufacturers to procure and deliver Medical Supplies and Equipment for hospitals, clinics, laboratories, and corporate medical centers.",
      "From temperature-controlled handling to customs clearance and direct facility delivery, our logistics network ensures sensitive medical supplies arrive intact, compliant, and ready for immediate clinical use.",
    ],
    offeringsTitle: "Key Medical Supplies & Equipment",
    keyOfferings: [
      {
        title: "Diagnostic & Monitoring Equipment",
        description:
          "Patient monitors, digital blood pressure systems, pulse oximeters, ECG machines, stethoscopes, and laboratory analyzers.",
        image: "/images/offerings/diagnostic-monitoring.jpg",
      },
      {
        title: "Clinical & Surgical Consumables",
        description:
          "Sterile surgical gloves, syringes, IV infusion sets, wound dressings, gauze, sutures, and sterilization pouches.",
        image: "/images/offerings/clinical-consumables.jpg",
      },
      {
        title: "Hospital Furniture & Mobility",
        description:
          "Hospital beds, examination couches, wheelchairs, stretchers, instrument trolleys, and bedside cabinets.",
        image: "/images/offerings/hospital-furniture.jpg",
      },
      {
        title: "Emergency & Occupational Health Kits",
        description:
          "Trauma kits, automated external defibrillators (AEDs), oxygen cylinders, and industrial clinic replenishment packs.",
        image: "/images/offerings/emergency-health-kits.jpg",
      },
    ],
    image: "/images/medical.jpg",
    iconName: "Stethoscope",
  },
  {
    slug: "stationery-and-office-supplies",
    num: "03",
    name: "Stationery and Office Supplies",
    shortName: "Stationery & Office Supplies",
    shortDescription:
      "Bulk corporate stationery, printing paper, filing systems, and day-to-day workplace essentials for seamless office operations.",
    overview: [
      "Keep your teams productive without procurement bottlenecks. Quicka Nig Ltd provides dependable, bulk Stationery and Office Supplies tailored for corporate headquarters, government institutions, schools, and project offices across Nigeria.",
      "Whether fulfilling recurring monthly replenishment contracts or outfitting a new branch office from scratch, we deliver consistent product quality, transparent pricing, and prompt doorstep fulfillment.",
    ],
    offeringsTitle: "Key Stationery & Office Essentials",
    keyOfferings: [
      {
        title: "Paper Products & Print Media",
        description:
          "A4 and A3 copier paper, notebooks, letterheads, envelopes, sticky notes, and thermal receipt rolls.",
        image: "/images/offerings/paper-print-media.jpg",
      },
      {
        title: "Writing & Presentation Supplies",
        description:
          "Executive pens, markers, highlighters, whiteboards, flipcharts, and conference presentation accessories.",
        image: "/images/offerings/writing-presentation.jpg",
      },
      {
        title: "Filing, Archiving & Desk Organization",
        description:
          "Lever-arch files, suspension folders, document trays, binders, laminating pouches, and archive storage boxes.",
        image: "/images/offerings/filing-organization.jpg",
      },
      {
        title: "Office Consumables & Toners",
        description:
          "Genuine printer toners and ink cartridges, staplers, shredders, calculators, batteries, and breakroom supplies.",
        image: "/images/offerings/office-consumables.jpg",
      },
    ],
    image: "/images/stationery.jpg",
    iconName: "ClipboardList",
  },
  {
    slug: "heavy-duty-equipment-and-spare-parts",
    num: "04",
    name: "Heavy-Duty Equipment and Spare Parts for Trucks and Tractors",
    shortName: "Heavy-Duty Equipment & Parts",
    shortDescription:
      "OEM and aftermarket heavy-duty machinery, truck components, and tractor spare parts engineered to maximize fleet uptime.",
    overview: [
      "Downtime in haulage, construction, and agricultural fleets is costly. Quicka Nig Ltd specializes in sourcing and supplying Heavy-Duty Equipment and Spare Parts for Trucks and Tractors, keeping your commercial vehicles and machinery operating at peak efficiency.",
      "Backed by our international freight forwarding and customs brokerage expertise, we rapidly procure genuine OEM and certified replacement parts—even for specialized or hard-to-find fleet models.",
    ],
    offeringsTitle: "Equipment & Spare Parts Capabilities",
    keyOfferings: [
      {
        title: "Engine & Drivetrain Components",
        description:
          "Pistons, cylinder heads, turbochargers, fuel injectors, clutches, gearboxes, axles, and differential assemblies.",
        image: "/images/offerings/engine-drivetrain.jpg",
      },
      {
        title: "Hydraulic & Filtration Systems",
        description:
          "Hydraulic pumps, hoses, cylinders, air/oil/fuel filters, and cooling system radiators built for rugged operation.",
        image: "/images/offerings/hydraulic-filtration.jpg",
      },
      {
        title: "Braking, Suspension & Undercarriage",
        description:
          "Heavy-duty brake pads, air brake valves, leaf springs, shock absorbers, wheel hubs, bearings, and tractor tracks.",
        image: "/images/offerings/braking-suspension.jpg",
      },
      {
        title: "Electrical & Auxiliary Machinery",
        description:
          "Heavy-duty alternators, starter motors, batteries, lighting kits, PTO shafts, and earthmoving attachments.",
        image: "/images/offerings/electrical-auxiliary.jpg",
      },
    ],
    image: "/images/spare-part.jpg",
    iconName: "Truck",
  },
  {
    slug: "lubricants-and-industrial-oils",
    num: "05",
    name: "Lubricants and Industrial Oils",
    shortName: "Lubricants & Industrial Oils",
    shortDescription:
      "High-performance diesel engine oils, hydraulic fluids, gear lubricants, and specialty industrial greases in drum and bulk volumes.",
    overview: [
      "Superior lubrication extends equipment life, reduces friction wear, and lowers maintenance costs. Quicka Nig Ltd supplies premium Lubricants and Industrial Oils formulated for heavy-duty fleets, marine vessels, power generators, and manufacturing plants.",
      "We offer flexible packaging from pails and 200-liter steel drums to bulk industrial orders, ensuring authentic, spec-compliant fluids with full batch traceability.",
    ],
    offeringsTitle: "Lubricant & Industrial Oil Range",
    keyOfferings: [
      {
        title: "Heavy-Duty Engine Oils",
        description:
          "Synthetic and mineral diesel and petrol engine oils designed for commercial trucks, tractors, and heavy generators.",
        image: "/images/offerings/heavy-duty-engine-oils.jpg",
      },
      {
        title: "Hydraulic & Transmission Fluids",
        description:
          "Anti-wear hydraulic oils (ISO VG 32/46/68), automatic transmission fluids (ATF), and heavy-duty gear oils.",
        image: "/images/offerings/hydraulic-transmission-fluids.jpg",
      },
      {
        title: "Industrial & Marine Lubricants",
        description:
          "Compressor oils, turbine oils, transformer oils, metalworking fluids, and marine-grade cylinder lubricants.",
        image: "/images/offerings/industrial-marine-lubricants.jpg",
      },
      {
        title: "Specialty Greases & Coolants",
        description:
          "High-temperature lithium complex greases, extreme-pressure (EP) greases, and long-life industrial engine coolants.",
        image: "/images/offerings/greases-coolants.jpg",
      },
    ],
    image: "/images/lubricant-oil.jpg",
    iconName: "Droplets",
  },
  {
    slug: "home-and-office-furniture",
    num: "06",
    name: "Home and Office Furniture",
    shortName: "Home & Office Furniture",
    shortDescription:
      "Ergonomic office workstations, executive desks, conference suites, and stylish modern furniture for corporate and residential spaces.",
    overview: [
      "Well-designed spaces inspire productivity and comfort. Quicka Nig Ltd procures and delivers contemporary Home and Office Furniture combining ergonomic support, lasting craftsmanship, and refined aesthetics.",
      "From turnkey corporate office fit-outs and boardroom installations to residential and staff-quarters furnishing, our team handles sourcing, safe packaging, logistics, and on-site delivery.",
    ],
    offeringsTitle: "Home & Office Furniture Solutions",
    keyOfferings: [
      {
        title: "Executive & Workstation Systems",
        description:
          "Executive desks, modular multi-user workstations, reception counters, and height-adjustable sit-stand desks.",
        image: "/images/offerings/executive-workstations.jpg",
      },
      {
        title: "Ergonomic Seating & Boardrooms",
        description:
          "Mesh ergonomic task chairs, leather executive chairs, visitor seating, and custom-sized conference tables.",
        image: "/images/offerings/ergonomic-seating-boardrooms.jpg",
      },
      {
        title: "Storage & Filing Cabinets",
        description:
          "Fire-resistant safes, steel and wooden filing cabinets, credenzas, bookshelves, and staff lockers.",
        image: "/images/offerings/storage-filing-cabinets.jpg",
      },
      {
        title: "Residential & Lounge Furnishings",
        description:
          "Modern sofas, dining sets, bedroom suites, coffee tables, and hospitality lounge furniture built for durability.",
        image: "/images/offerings/residential-lounge.jpg",
      },
    ],
    image: "/images/office.jpg",
    iconName: "Armchair",
  },
];

export function getProductCategoryBySlug(
  slug: string
): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((cat) => cat.slug === slug);
}
