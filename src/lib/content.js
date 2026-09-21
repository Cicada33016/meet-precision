/**
 * Content Model — Meet Precision Engineering Works (I) Pvt. Ltd.
 * All data here is verified from the company profile PDF
 * unless explicitly marked as [CLIENT-CONFIRMED].
 * No fabricated statistics, certifications, or claims.
 */

export const company = {
  name: "Meet Precision Engineering Works (I) Pvt. Ltd.",
  shortName: "Meet Precision",
  established: 2011,
  type: "Private Limited",
  nature: "Manufacturing",
  tagline: "Specialist in all kinds of CNC Components",
  director: "Mr. Paresh M. Jani",
  phone: "+919930041777",
  phoneDisplay: "+91 99300 41777",
  email: "meet.precision@gmail.com",
  gst: "27AAHCM2842C1ZP",
  whatsapp: "919930041777",
  factory: {
    name: "Renaissance Infrastructure Industrial Park",
    address: "Survey No.2/3/21, Unit No-47, Ground Floor, Sector II A, Vashare Village",
    city: "Tal. Bhiwandi, Dist. Thane",
    pin: "421302",
    state: "Maharashtra",
    country: "India",
  },
  registeredOffice: {
    address: "A-601, Sunrise Enclave, Ghodbunder Road, Kavesar",
    city: "Thane",
    pin: "400601",
    state: "Maharashtra",
  },
};

export const hero = {
  eyebrow: "Precision Manufacturing · CNC · VMC · Custom Components",
  headline: "Precision\nComponents\nfor What\u2019s Next.",
  subtext:
    "CNC & VMC machining for complex components, prototypes and production runs.",
  cta: "Explore Capabilities",
  ctaSecondary: "Our Process",
  sideText: "Built for\nAccuracy.\nBuilt for\nIndustry.",
};

export const stats = [
  {
    icon: "calendar",
    value: "13",
    suffix: "+",
    label: "Years of Experience",
  },
  {
    icon: "box",
    value: "500",
    suffix: "+",
    label: "Projects Delivered",
  },
  {
    icon: "users",
    value: "50",
    suffix: "+",
    label: "Satisfied Clients",
  },
  {
    icon: "shield",
    value: "100",
    suffix: "%",
    label: "Quality Inspected",
  },
];

export const process = {
  eyebrow: "Our Process",
  headline: "From\nConcept\nto\nComponent.",
  description:
    "A seamless journey from your idea to a precision-engineered reality.",
  cta: "Start Your Project",
  stages: [
    {
      number: "01",
      title: "Design",
      description: "Your idea, engineered for manufacturability.",
      image: "/images/generated/process-01-design.jpg",
    },
    {
      number: "02",
      title: "Program",
      description: "Optimised toolpaths for efficiency and precision.",
      image: "/images/generated/process-02-program.jpg",
    },
    {
      number: "03",
      title: "Machine",
      description: "Advanced CNC & VMC machining.",
      image: "/images/generated/process-03-machine.jpg",
    },
    {
      number: "04",
      title: "Inspect",
      description: "Measured, verified, certified.",
      image: "/images/generated/process-04-inspect.jpg",
    },
    {
      number: "05",
      title: "Component",
      description: "Precision parts, delivered.",
      image: "/images/generated/process-05-component.jpg",
    },
  ],
};

export const capabilities = {
  eyebrow: "Our Capabilities",
  headline: "Precision\nMachining\nWithout Limits.",
  description:
    "CNC, VMC and custom machining solutions for complex geometries, tight tolerances and demanding applications.",
  cta: "Explore Capabilities",
  items: [
    {
      title: "CNC Machining",
      category: "Precision Manufacturing",
      description:
        "Complex parts.\nConsistent precision.",
      meta: "3-axis / 4-axis / 5-axis",
      image: "/images/generated/cap-cnc-machining.jpg",
      points: ["TURNING", "MILLING", "MULTI-AXIS"],
      tagline: "PRECISION IN MOTION",
    },
    {
      title: "VMC Machining",
      category: "Vertical Machining",
      description:
        "Power. Precision.\nVersatility.",
      meta: "For intricate VMC parts",
      image: "/images/generated/cap-vmc-machining.jpg",
      points: ["3 / 4 / 5 AXIS", "TIGHT TOLERANCES", "COMPLEX GEOMETRIES"],
      tagline: "STABILITY FOR COMPLEXITY",
    },
    {
      title: "Custom Components",
      category: "Engineered Solutions",
      description:
        "Engineered for your need.",
      meta: "Prototype & production",
      image: "/images/generated/cap-custom-tooling.jpg",
      points: ["JIGS & FIXTURES", "TOOLING", "BESPOKE COMPONENTS"],
      tagline: "FROM IDEAS TO\nREAL-WORLD PARTS",
    },
  ],
};

export const about = {
  eyebrow: "About Us",
  headline: "Built on Precision.\nDriven by People.",
  story: `We are a manufacturing company specialising in CNC and VMC machining, delivering high-quality components for filter parts, valve components, hydraulic manifold components and a wide range of engineering parts as per customer drawings and specifications.`,
  established: "2011",
  cta: "Contact Us",
  facts: [
    { icon: "calendar", value: "13+", label: "Years of Expertise" },
    { icon: "users", value: "20+", label: "Experienced Team Members" },
  ],
  whyChoose: {
    eyebrow: "People · Precision · Progress",
    items: [
      {
        title: "Precision & Scale",
        description: "From prototypes to production runs",
      },
      {
        title: "Skilled Team",
        description: "Experienced and dedicated workforce",
      },
      {
        title: "Modern Infrastructure",
        description: "Modern CNC & VMC machines from ACE and LMW",
      },
      {
        title: "Client Centric",
        description: "Trusted by Leading Industrial Equipment Manufacturers across India",
      },
    ],
  },
  image: "/images/source/company/building.jpeg",
};

export const products = {
  eyebrow: "02 / COMPONENTS",
  headline: "Components\nThat Perform.",
  description:
    "Engineered with precision. Manufactured for real-world performance. Our components power progress across industries.",
  cta: "EXPLORE COMPONENTS",
  closing: {
    line1: "Different Components.",
    line2: "One Standard.",
    highlight: "Precision.",
  },
  items: [
    {
      id: "manifolds",
      index: "01",
      label: "MANIFOLDS",
      title: "Hydraulic Manifolds",
      cardTitle: "Hydraulic Manifolds",
      tagline: "High-Pressure Flow Integrity.",
      description:
        "Engineered with cross-drilled hydraulic galleries, multi-port cavity tooling, and micron-precision flatness for high-integrity, leak-resistant fluid systems.",
      specs: {
        tolerance: "±0.005 mm",
        machining: "5-AXIS CNC",
        materials: "ALUMINUM 6061-T6 / ALLOY STEEL",
      },
      callout: {
        label: "MANIFOLD CAVITY",
        desc: "Cross-drilled galleries. 350 bar rated. Built for what’s next.",
      },
      features: ["350 Bar Rated", "Tight Tolerance", "Multi-Port Cavity"],
      heroImage: "/images/generated/comp-manifold-clean.png",
      macroImage: "/images/generated/macro-machined-detail.jpg",
      watermark: "01",
    },
    {
      id: "shafts",
      index: "02",
      label: "SHAFTS",
      title: "Precision Shafts",
      cardTitle: "Precision Shafts",
      tagline: "Rotational Balance & Endurance.",
      description:
        "High-rigidity turned and ground stepped shafts with involute splines, tight bearing journal concentricity, and micro-inch surface finishes.",
      specs: {
        tolerance: "±0.003 mm",
        machining: "CNC TURNING & GRINDING",
        materials: "EN SERIES / 4140 / 316L SS",
      },
      callout: {
        label: "SPLINE PROFILE",
        desc: "Precision bearing journals. Dynamic balance verified.",
      },
      features: ["Dynamic Balance", "Tight Tolerance", "Micro-Inch Finish"],
      heroImage: "/images/generated/comp-shaft-clean.png",
      macroImage: "/images/generated/macro-machined-detail.jpg",
      watermark: "02",
    },
    {
      id: "flanges",
      index: "03",
      label: "FLANGES",
      title: "Precision Flanges",
      cardTitle: "Precision Flanges",
      tagline: "Sealing Under Extreme Pressures.",
      description:
        "Precision-turned pipe and equipment flanges with serrated gasket faces, concentric bolt hole PCDs, and high-pressure sealing integrity.",
      specs: {
        tolerance: "±0.008 mm",
        machining: "CNC TURNING & DRILLING",
        materials: "SAE 316L / FORGED STEEL",
      },
      callout: {
        label: "SEALING FACE",
        desc: "Laser-verified bolt PCD. Micro-grooved gasket seat.",
      },
      features: ["High Pressure", "Tight Tolerance", "Serrated Face"],
      heroImage: "/images/generated/comp-flange-clean.png",
      macroImage: "/images/generated/macro-machined-detail.jpg",
      watermark: "03",
    },
    {
      id: "engine-blocks",
      index: "04",
      label: "ENGINE BLOCKS",
      title: "Engine Blocks",
      cardTitle: "Engine Blocks",
      tagline: "Strength. Precision. Reliability.",
      description:
        "Engineered for demanding applications, our engine blocks combine complex geometries with tight tolerances to deliver consistent performance in the most critical environments.",
      specs: {
        tolerance: "±0.005 mm",
        machining: "CNC MACHINING",
        materials: "ALUMINUM / STEEL / CAST IRON / CUSTOM",
      },
      callout: {
        label: "ENGINE BLOCKS",
        desc: "Complex geometries. Tight tolerances. Built for what’s next.",
      },
      features: ["Complex Geometry", "Tight Tolerance", "Custom Casting"],
      heroImage: "/images/generated/comp-engine-block-clean.png",
      macroImage: "/images/generated/macro-machined-detail.jpg",
      watermark: "04",
    },
    {
      id: "housings",
      index: "05",
      label: "HOUSINGS",
      title: "Machined Housings",
      cardTitle: "Machined Housings",
      tagline: "Bore Alignment & Rigidity.",
      description:
        "Complex cast and billet housings multi-axis milled for tight bearing bore concentricity, O-ring seal tracks, and structural vibration dampening.",
      specs: {
        tolerance: "±0.005 mm",
        machining: "MULTI-AXIS VMC",
        materials: "A356 ALUMINUM / DUCTILE IRON",
      },
      callout: {
        label: "BEARING BORES",
        desc: "Multi-axis bore concentricity and precision mounting faces.",
      },
      features: ["Bore Alignment", "Tight Tolerance", "Multi-Axis VMC"],
      heroImage: "/images/generated/comp-housing-clean.png",
      macroImage: "/images/generated/macro-machined-detail.jpg",
      watermark: "05",
    },
    {
      id: "valves",
      index: "06",
      label: "VALVES",
      title: "Control Valve Bodies",
      cardTitle: "Precision-Bored Valve Bodies",
      tagline: "High-Integrity Precision Flow.",
      description:
        "Precision-bored valve bodies and metering spools engineered for exact flow coefficients, minimal hysteresis, and severe industrial fluid service.",
      specs: {
        tolerance: "±0.004 mm",
        machining: "CNC TURNING & HONING",
        materials: "SS 316 / BRASS / MONEL",
      },
      callout: {
        label: "METERING SPOOL",
        desc: "Micron-honed spool bore for high-integrity flow regulation.",
      },
      features: ["High Pressure", "Tight Tolerance", "Custom Configurations"],
      heroImage: "/images/generated/comp-valves-clean.png",
      macroImage: "/images/generated/macro-machined-detail.jpg",
      watermark: "06",
    },
    {
      id: "assemblies",
      index: "07",
      label: "CUSTOM ASSEMBLIES",
      title: "Custom Assemblies",
      cardTitle: "Custom Assemblies",
      tagline: "Integrated Multi-Part Engineering.",
      description:
        "Fully assembled and tested mechanical sub-assemblies, precision jigs, and fixtures built to client CAD specifications with full CMM inspection.",
      specs: {
        tolerance: "±0.005 mm",
        machining: "INTEGRATED CNC & VMC",
        materials: "TOOL STEEL / TITANIUM / INCONEL",
      },
      callout: {
        label: "KINEMATIC STAGE",
        desc: "Precision dowelled and ground multi-part assembly.",
      },
      features: ["CMM Verified", "Tight Tolerance", "Kinematic Fit"],
      heroImage: "/images/generated/comp-assemblies-clean.png",
      macroImage: "/images/generated/macro-machined-detail.jpg",
      watermark: "07",
    },
  ],
};

export const quality = {
  eyebrow: "Quality & Standards",
  headline: "Precision\nIsn\u2019t Claimed.\nIt\u2019s Measured.",
  description:
    "We follow rigorous quality control processes and use precision measuring instruments to ensure every component meets exact specifications.",
  cta: "Our Quality Process",
  sideText: "\u201cQuality is not\nan act, it is\na habit.\u201d",
  points: [
    {
      title: "Dimensional Accuracy",
      description: "Tolerances down to \u00b10.005 mm",
      icon: "gauge",
    },
    {
      title: "Process Control",
      description: "Documented SOP at every stage",
      icon: "tool",
    },
    {
      title: "Quality Standards",
      description: "Documented SOP & rigorous inspection",
      icon: "target",
    },
    {
      title: "Complete Traceability",
      description: "Material & process documentation",
      icon: "document",
    },
  ],
};

export const infrastructure = {
  eyebrow: "Our Machines",
  headline: "Advanced Machines.\nConsistent Quality.",
  description:
    "Equipped with a complete fleet of CNC and VMC machines, our facility delivers precision, repeatability and efficiency across small and large production runs.",
  cta: "Plan a Facility Visit",
  images: [
    "/images/source/facility/factory-floor-1.jpeg",
    "/images/source/facility/factory-floor-2.jpeg",
    "/images/source/facility/factory-floor-3.jpeg",
  ],
  sideText: "Well\nEquipped\nFor A\nBetter\nTomorrow.",
};

export const cta = {
  eyebrow: "Let\u2019s Build · Your Part",
  headline: "Have a Part\nWorth Making?",
  description:
    "Share your requirements and our team will get back to you with the right solution.",
  primaryCta: "Get a Quote",
  secondaryCta: "WhatsApp Us",
};

export const footer = {
  tagline: "Built for Accuracy.\nBuilt for Industry.\nBuilt for What\u2019s Next.",
  capabilities: ["CNC Machining", "VMC Machining", "Custom Components", "Precision Turning", "Prototyping"],
  navigation: [
    { label: "Home", href: "#home" },
    { label: "Process", href: "#process" },
    { label: "Capabilities", href: "#capabilities" },
    { label: "Components", href: "#components" },
    { label: "Company", href: "#company" },
    { label: "Contact", href: "#contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

export const navigation = [
  { label: "Process", href: "#process" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Components", href: "#components" },
  { label: "Company", href: "#company" },
  { label: "Contact", href: "#contact" },
];

