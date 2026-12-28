export const COMPANY = {
  name: 'Shyam Electricals',
  shortName: 'SE',
  tagline: 'Industrial Electrical Control Panels, AC Drives (VFD), Earthing & Switchgear Solutions',
  proprietor: 'Ramesh Sharma',
  phones: ['9953432711', '7982169584'],
  primaryPhone: '9953432711',
  primaryPhoneFormatted: '+91 9953432711',
  secondaryPhoneFormatted: '+91 7982169584',
  whatsappNumber: '919953432711',
  gstin: '09DYUPS4245C1ZW',
  email: 'info@shyamelectricals.in',
  address: 'C-264, Road No. 12, Jhandapur, Site-IV Industrial Area, Sahibabad, Ghaziabad, UP - 201010',
  shortAddress: 'Site-IV Industrial Area, Sahibabad, Ghaziabad',
  workingHours: 'Monday – Saturday: 09:30 AM – 07:00 PM',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Site-IV+Industrial+Area,+Jhandapur,+Sahibabad,+Ghaziabad,+Uttar+Pradesh+201010&output=embed',
  logo: '/images/logo.jpg',
};

export const SERVICES = [
  {
    slug: 'electrical-control-panels',
    number: '01',
    title: 'Electrical Control Panels',
    shortTitle: 'Control Panels',
    iconName: 'Cpu',
    tagline: 'Custom-Engineered PLC, VFD, APFC, MCC & PCC Panels Built to IS/IEC Standards',
    summary:
      'Precision-wired industrial control panels engineered for safe power distribution, automation, and power-factor correction across factories and commercial plants.',
    heroImage: '/images/panel-plc-servo.jpg',
    secondaryImage: '/images/panel-apfc-capacitor.jpg',
    accentTag: 'Custom Fabrication & Wiring',
    highlights: [
      'IP54 / IP55 powder-coated CRCA enclosures',
      'Organized ferrule-marked DIN-rail wiring & copper busbars',
      'Integrated Schneider / L&T / Siemens switchgear',
      'Load-tested before dispatch with wiring schematics',
    ],
    description:
      'At Shyam Electricals, we design, assemble, wire, and test custom electrical control panels tailored to your machinery load and automation workflow. From compact wall-mounted VFD enclosures to multi-bay PLC servo automation panels and APFC capacitor bank panels, every unit delivers maximum operational uptime, operator safety, and neat serviceability.',
    offerings: [
      {
        title: 'PLC & Servo Automation Panels',
        desc: 'High-precision industrial automation panels featuring organized DIN rails, relay banks, servo drives, SMPS power supplies, and labeled terminal blocks.',
        image: '/images/panel-plc-servo.jpg',
      },
      {
        title: 'APFC Capacitor Bank Panels',
        desc: 'Automatic Power Factor Correction panels with Schneider MCBs, heavy-duty capacitor-duty contactors, and L&T cylindrical capacitors to cut electricity penalties.',
        image: '/images/panel-apfc-capacitor.jpg',
      },
      {
        title: 'VFD Drive Enclosure Panels',
        desc: 'Dedicated dust-protected enclosures housing CG Emotron / INVT AC drives with built-in MCB isolation, cooling louvers, and front keypad viewing window.',
        image: '/images/panel-emotron-enclosure.jpg',
      },
    ],
    specs: [
      { label: 'Rated Operating Voltage', value: '415V AC ±10%, 3-Phase, 50Hz' },
      { label: 'Enclosure Protection', value: 'IP42 / IP54 / IP55 Powder-Coated CRCA' },
      { label: 'Sheet Thickness', value: '1.6mm – 2.0mm CRCA Steel' },
      { label: 'Busbar System', value: 'Electrolytic Grade Copper / Aluminium' },
      { label: 'Switchgear Brands', value: 'Schneider Electric, L&T, Siemens, ABB' },
      { label: 'Compliance Standards', value: 'IS 8623 / IEC 61439' },
      { label: 'Finish Color', value: 'RAL 7035 Industrial Light Grey' },
      { label: 'Testing', value: 'HV, Insulation (Megger) & Functional Trial' },
    ],
    applications: [
      'Manufacturing & Packaging Lines',
      'Plastic Extrusion & Injection Moulding',
      'HVAC, Chillers & Pumping Stations',
      'Food Processing & Cold Storage',
      'Textile, Printing & Paper Mills',
      'Commercial Buildings & Warehouses',
    ],
    faqs: [
      {
        q: 'Can you fabricate a control panel as per our custom wiring drawing?',
        a: 'Yes. Share your single-line diagram (SLD), motor kW rating, or automation specs and our engineering team builds, wires, ferrule-labels, and tests the panel to match exactly.',
      },
      {
        q: 'Which switchgear brands do you use inside your panels?',
        a: 'We integrate genuine components from Schneider Electric, L&T Switchgear, Siemens, ABB, CG Emotron, and INVT based on your technical preference and budget.',
      },
      {
        q: 'Do you also provide APFC panels to reduce power factor penalties?',
        a: 'Yes, we build automatic capacitor bank panels with detuned reactors and heavy-duty capacitor contactors to maintain power factor near 0.99 lagging.',
      },
      {
        q: 'Do you supply panels across Delhi NCR?',
        a: 'Located in Site-IV Industrial Area, Sahibabad (Ghaziabad), we deliver and commission panels across Sahibabad, Noida, Greater Noida, Delhi, Faridabad, and Gurugram.',
      },
    ],
  },
  {
    slug: 'ac-drives-vfd',
    number: '02',
    title: 'AC Drives (VFD)',
    shortTitle: 'AC Drives (VFD)',
    iconName: 'Activity',
    tagline: 'Energy-Saving Variable Frequency Drives from CG Emotron, INVT & Leading Brands',
    summary:
      'High-efficiency Variable Frequency Drives (VFDs) for smooth motor speed control, reduced energy bills, torque precision, and complete motor protection.',
    heroImage: '/images/vfd-emotron-cg.jpg',
    secondaryImage: '/images/vfd-invt-goodrive10.jpg',
    accentTag: 'Sales, Panels & Commissioning',
    highlights: [
      'Up to 30%–50% energy savings on pump & fan loads',
      'Genuine CG Emotron Dedicated & INVT Goodrive series',
      'Soft start/stop extends motor & gearbox life',
      'Complete parameter programming & fault diagnostics',
    ],
    description:
      'Shyam Electricals supplies, configures, and panel-integrates reliable AC Drives (VFDs) for industrial motors ranging from fractional HP to heavy-duty multi-kilowatt applications. Whether you need a compact INVT Goodrive10 for conveyors, a CG Emotron dedicated drive for HVAC/pumps, or a turnkey VFD enclosure panel, we provide expert sizing, wiring, and on-site commissioning.',
    offerings: [
      {
        title: 'Emotron Dedicated AC Drive (CG Product)',
        desc: 'Compact white VFD engineered for reliable speed control in pumps, blowers, compressors, and process machinery with built-in PID & fault logs.',
        image: '/images/vfd-emotron-cg.jpg',
      },
      {
        title: 'INVT Goodrive10 Compact VFD',
        desc: 'High-performance mini vector drive with rotary potentiometer, intuitive keypad, RS485 Modbus support, and robust industrial thermal protection.',
        image: '/images/vfd-invt-goodrive10.jpg',
      },
      {
        title: 'Heavy-Duty Industrial Vector VFD',
        desc: 'Versatile black chassis VFD built for high-torque starting, variable speed conveyors, mixers, cranes, and demanding factory environments.',
        image: '/images/vfd-black-drive.jpg',
      },
    ],
    specs: [
      { label: 'Power Range', value: '0.4 kW (0.5 HP) to 160 kW (215 HP)' },
      { label: 'Input Supply', value: '1-Phase 230V AC / 3-Phase 415V AC' },
      { label: 'Output Frequency', value: '0 – 400 Hz (Stepless Control)' },
      { label: 'Control Modes', value: 'V/F Control & Sensorless Vector Control' },
      { label: 'Overload Capacity', value: '150% Rated Current for 60s' },
      { label: 'Communication', value: 'RS-485 / Modbus RTU / Analog 0–10V, 4–20mA' },
      { label: 'Protection', value: 'Over-current, Over-voltage, Phase Loss, Overload' },
      { label: 'Brands Stocked', value: 'CG Emotron, INVT, Delta, ABB, Schneider' },
    ],
    applications: [
      'Centrifugal Pumps & Borewell Systems',
      'Industrial Blowers, Exhaust & AHU Fans',
      'Conveyor Belts & Material Handling',
      'Mixers, Agitators & Grinders',
      'Textile Spinning & Winding Machines',
      'Air Compressors & Cooling Towers',
    ],
    faqs: [
      {
        q: 'How much electricity can an AC Drive (VFD) save?',
        a: 'On variable torque loads such as pumps, blowers, and cooling tower fans, running a motor at 80% speed using a VFD can cut power consumption by nearly 40–50%.',
      },
      {
        q: 'Do you handle VFD programming and parameter setup?',
        a: 'Yes, our technicians help configure acceleration/deceleration ramps, motor nameplate protection, external pot/PLC speed reference, and PID loop parameters.',
      },
      {
        q: 'Can I order a VFD pre-mounted inside a metal enclosure panel?',
        a: 'Absolutely! We supply turnkey wall-mounted VFD panels pre-wired with MCB isolation, cooling louvers, terminals, and front keypad access windows.',
      },
      {
        q: 'Which drive should I choose between Emotron and INVT?',
        a: 'Both are proven industrial workhorses. CG Emotron excels in dedicated pump/HVAC and continuous-duty applications, while INVT Goodrive10 offers great compact value for conveyors and general OEM machines.',
      },
    ],
  },
  {
    slug: 'earthing-rods',
    number: '03',
    title: 'Earthing Rods',
    shortTitle: 'Earthing Rods',
    iconName: 'Zap',
    tagline: 'Copper-Bonded Chemical Earthing Electrodes, GI Rods & Lightning Arresters',
    summary:
      'Maintenance-free copper-bonded and GI chemical earthing electrodes with backfill compounds and multi-spike lightning arresters for total electrical safety.',
    heroImage: '/images/service-earthing-rods.jpg',
    secondaryImage: '/images/service-earthing-rods.jpg',
    accentTag: 'Safety & Lightning Protection',
    highlights: [
      'High-purity copper-bonded & hot-dip GI earthing electrodes',
      'Low earth resistance even in dry or rocky soils',
      'Corrosion-resistant brass & copper clamps included',
      'Multi-prong copper lightning arresters & earthing strips',
    ],
    description:
      'A rock-solid earthing system is the backbone of industrial safety—protecting human lives, sensitive CNC/PLC electronics, VFD drives, and heavy transformers from fault currents and lightning surges. Shyam Electricals supplies ISI-grade copper-bonded rods, perforated GI chemical earthing electrodes, braided copper earth straps, brass clamps, and copper lightning arresters engineered for decades of maintenance-free conductivity.',
    offerings: [
      {
        title: 'Copper-Bonded Earthing Rods',
        desc: 'Molecularly bonded 250-micron copper over high-tensile steel cores with threaded couplers and driving tips for deep, ultra-low resistance grounding.',
        image: '/images/service-earthing-rods.jpg',
      },
      {
        title: 'GI Chemical Earthing Electrodes',
        desc: 'Perforated galvanized iron pipe-in-pipe electrodes with green weather caps and conductive crystalline backfill compound for stable year-round impedance.',
        image: '/images/service-earthing-rods.jpg',
      },
      {
        title: 'Copper Lightning Arresters & Clamps',
        desc: 'Multi-spike solid copper air terminals, heavy-duty brass earthing clamps, and flexible braided copper bonding jumpers for industrial rooftops.',
        image: '/images/service-earthing-rods.jpg',
      },
    ],
    specs: [
      { label: 'Rod Lengths Available', value: '1 mtr, 1.5 mtr, 2 mtr & 3 mtr' },
      { label: 'Rod Diameters', value: '14mm, 17mm, 25mm, 40mm, 50mm & 80mm' },
      { label: 'Copper Coating', value: 'Up to 250 Microns (99.9% Electrolytic Cu)' },
      { label: 'GI Electrode Grade', value: 'Hot-Dip Galvanized, IS 3043 Compliant' },
      { label: 'Target Earth Resistance', value: '< 1.0 Ohm (Soil & Design Dependent)' },
      { label: 'Accessories', value: 'Brass Clamps, Earth Strips, BFC Compound, Pit Covers' },
      { label: 'Lightning Arrester', value: 'Multi-Spike Solid Copper / Brass Base' },
      { label: 'Service Life', value: '15 – 25+ Years Maintenance-Free' },
    ],
    applications: [
      'Industrial Control Rooms & Panel Grounds',
      'Transformers, DG Sets & Substations',
      'CNC Machines, PLC & Sensitive VFD Drives',
      'Factory Sheds & Warehouse Lightning Protection',
      'Commercial Complexes, Hospitals & Data Rooms',
      'Solar Power Plants & Telecom Towers',
    ],
    faqs: [
      {
        q: 'What is the difference between copper-bonded and GI chemical earthing?',
        a: 'Copper-bonded rods offer superior corrosion resistance and longevity (ideal for critical panels, IT, and substations), whereas GI chemical electrodes deliver a cost-effective high-surface-area solution for general factory grounding.',
      },
      {
        q: 'Do you supply backfill compound and earth pit covers together?',
        a: 'Yes, we provide complete earthing kits including electrode, conductive backfill compound (BFC), heavy-duty PVC/CI inspection pit covers, and brass/copper clamps.',
      },
      {
        q: 'Why is dedicated earthing important for AC Drives and PLCs?',
        a: 'VFDs and PLCs generate high-frequency switching currents and contain sensitive semiconductors. Proper low-impedance earthing prevents nuisance trips, stray shocks, and board damage.',
      },
      {
        q: 'Can you help select the right size and quantity of earthing rods?',
        a: 'Yes, call Ramesh Sharma on 9953432711 with your connected kW load and site details—we will recommend the exact electrode rating and count.',
      },
    ],
  },
  {
    slug: 'contactors',
    number: '04',
    title: 'Contactors',
    shortTitle: 'Contactors',
    iconName: 'ShieldCheck',
    tagline: 'Heavy-Duty Power Contactors, Capacitor Duty Contactors & Overload Relays',
    summary:
      'Industrial-grade 3-pole & 4-pole AC contactors, thermal overload relays, and DIN-rail switchgear built for reliable motor switching and high endurance.',
    heroImage: '/images/service-contactors.jpg',
    secondaryImage: '/images/panel-apfc-capacitor.jpg',
    accentTag: 'Genuine Industrial Switchgear',
    highlights: [
      'AC-3 motor duty & AC-6b capacitor duty contactors',
      'Matched bimetallic thermal overload relays & add-on blocks',
      'Wide coil voltage options (24V DC, 110V, 230V, 415V AC)',
      'Ready stock from Schneider, L&T, Siemens & ABB',
    ],
    description:
      'Contactors are the switching muscle inside every motor starter, APFC panel, and industrial control cabinet. Shyam Electricals keeps genuine heavy-duty 3-pole and 4-pole power contactors, capacitor-duty switching contactors, thermal overload relays, and auxiliary contact blocks ready for rapid industrial dispatch—ensuring arc-free reliability, low coil wattage, and long electrical switching life.',
    offerings: [
      {
        title: '3-Pole Power Contactors (AC-3 Duty)',
        desc: 'Compact DIN-rail and base-mounted contactors designed for frequent DOL and Star-Delta motor starting across pumps, compressors, and factory lines.',
        image: '/images/service-contactors.jpg',
      },
      {
        title: 'Capacitor Duty Contactors',
        desc: 'Equipped with pre-charge damping resistor blocks to safely limit inrush currents during capacitor bank switching in APFC panels.',
        image: '/images/panel-apfc-capacitor.jpg',
      },
      {
        title: 'Thermal Overload & Auxiliary Blocks',
        desc: 'Adjustable phase-failure sensitive overload relays, mechanical interlocks, and NO/NC add-on auxiliary contacts for seamless control circuit protection.',
        image: '/images/service-contactors.jpg',
      },
    ],
    specs: [
      { label: 'Current Rating Range', value: '9A to 800A (AC-3 Motor Duty)' },
      { label: 'Pole Configurations', value: '3-Pole & 4-Pole' },
      { label: 'Coil Voltages', value: '24V DC, 110V AC, 230V AC, 415V AC' },
      { label: 'Utilization Categories', value: 'AC-1, AC-3, AC-4 & AC-6b (Capacitor Duty)' },
      { label: 'Mounting Type', value: '35mm DIN-Rail & Base Panel Mount' },
      { label: 'Compliance Standards', value: 'IEC 60947-4-1 / IS 13947' },
      { label: 'Matched Accessories', value: 'OLR Relays, NO/NC Aux Blocks, Timers' },
      { label: 'Authorized Brands', value: 'Schneider Electric, L&T, Siemens, ABB' },
    ],
    applications: [
      'DOL & Star-Delta Motor Starters',
      'APFC & Capacitor Bank Switching',
      'HVAC Compressors & Chiller Panels',
      'Lighting & Heater Control Panels',
      'Hoists, Cranes & Reverse-Forward Circuits',
      'Automated Conveyor & Packaging Machines',
    ],
    faqs: [
      {
        q: 'How do I select the right contactor rating for my motor?',
        a: 'Selection depends on motor kW/HP, full-load current (FLC), duty category (AC-3 for normal starts, AC-4 for inching/plugging), and control coil voltage.',
      },
      {
        q: 'Why should APFC panels use capacitor-duty contactors instead of standard contactors?',
        a: 'Capacitor banks create huge inrush currents when switched on. Capacitor-duty contactors include early-make damping resistors that suppress surge spikes and prevent contact welding.',
      },
      {
        q: 'Do you keep spare coils and auxiliary contact blocks in stock?',
        a: 'Yes, we stock replacement coils (24V/110V/230V/415V), NO/NC add-on blocks, and matched thermal overload relays for quick plant maintenance.',
      },
      {
        q: 'Can we get GST billing for bulk industrial contactor orders?',
        a: 'Yes, all purchases come with proper GST tax invoices under GSTIN 09DYUPS4245C1ZW and competitive B2B wholesale pricing.',
      },
    ],
  },
];

export const PRODUCTS = [
  {
    id: 'plc-servo-panel',
    name: 'PLC & Servo Automation Control Panel',
    category: 'Electrical Control Panels',
    categorySlug: 'electrical-control-panels',
    brand: 'Custom Engineered',
    badge: 'Best Seller',
    image: '/images/panel-plc-servo.jpg',
    shortDesc: 'Precision-wired PLC, servo drive, and relay automation panel with labeled DIN-rail wiring.',
    specs: [
      'Voltage: 415V AC, 3-Phase / 24V DC Control',
      'Enclosure: Powder-Coated CRCA (IP54)',
      'Complete ferrule tagging & cable ducting',
      'Factory-tested with full schematic diagram',
    ],
  },
  {
    id: 'apfc-capacitor-panel',
    name: 'APFC Capacitor Bank Panel',
    category: 'Electrical Control Panels',
    categorySlug: 'electrical-control-panels',
    brand: 'Schneider & L&T Inside',
    badge: 'Energy Saver',
    image: '/images/panel-apfc-capacitor.jpg',
    shortDesc: 'Automatic Power Factor Correction panel built with Schneider MCBs, contactors & L&T capacitors.',
    specs: [
      'Capacity: 25 kVAR to 500 kVAR Custom',
      'Heavy-duty cylindrical L&T capacitor cans',
      'Capacitor-duty contactors & MCB protection',
      'Maintains 0.99 lagging power factor',
    ],
  },
  {
    id: 'vfd-enclosure-panel',
    name: 'Emotron VFD Drive Enclosure Panel',
    category: 'Electrical Control Panels',
    categorySlug: 'electrical-control-panels',
    brand: 'CG Emotron',
    badge: 'Ready-to-Mount',
    image: '/images/panel-emotron-enclosure.jpg',
    shortDesc: 'Wall-mounted industrial VFD panel pre-wired with CG Emotron AC drive, MCB isolation & display window.',
    specs: [
      'Lockable hinged metal enclosure with louvers',
      'Front glass viewing window for drive status',
      'Pre-wired input MCB & terminal blocks',
      'Plug-and-play industrial installation',
    ],
  },
  {
    id: 'invt-goodrive10',
    name: 'INVT Goodrive10 Compact AC Drive',
    category: 'AC Drives (VFD)',
    categorySlug: 'ac-drives-vfd',
    brand: 'INVT',
    badge: 'Top Rated',
    image: '/images/vfd-invt-goodrive10.jpg',
    shortDesc: 'Compact, rugged mini VFD with rotary speed knob, LED keypad, and RS-485 Modbus communication.',
    specs: [
      'Range: 0.4 kW to 2.2 kW (1-Ph / 3-Ph)',
      'Built-in potentiometer & RUN/STOP keypad',
      'Overload, over-voltage & short-circuit protection',
      'Ideal for conveyors, mixers & packaging',
    ],
  },
  {
    id: 'emotron-dedicated-drive',
    name: 'Emotron Dedicated AC Drive (CG)',
    category: 'AC Drives (VFD)',
    categorySlug: 'ac-drives-vfd',
    brand: 'CG Emotron',
    badge: 'CG Product',
    image: '/images/vfd-emotron-cg.jpg',
    shortDesc: 'Reliable CG Emotron dedicated VFD engineered for energy savings in pumps, HVAC, and blowers.',
    specs: [
      'Built-in PID controller & sleep/wake logic',
      'High-efficiency motor speed regulation',
      'Clear LCD display with intuitive navigation',
      'Low harmonic distortion & smooth soft start',
    ],
  },
  {
    id: 'industrial-black-vfd',
    name: 'Heavy-Duty Vector AC Drive (VFD)',
    category: 'AC Drives (VFD)',
    categorySlug: 'ac-drives-vfd',
    brand: 'Industrial Series',
    badge: 'High Torque',
    image: '/images/vfd-black-drive.jpg',
    shortDesc: 'High-torque variable frequency drive for industrial compressors, grinders, and continuous machinery.',
    specs: [
      'Control: V/F & Sensorless Vector Mode',
      'Digital keypad with rotary frequency dial',
      '150% starting torque for heavy loads',
      'Compact heatsink design for panel mounting',
    ],
  },
  {
    id: 'earthing-rods-kit',
    name: 'Copper-Bonded & GI Chemical Earthing Rods',
    category: 'Earthing Rods',
    categorySlug: 'earthing-rods',
    brand: 'ISI Grade',
    badge: 'Safety Essential',
    image: '/images/service-earthing-rods.jpg',
    shortDesc: 'Complete grounding solutions with copper-bonded rods, GI chemical electrodes, clamps & lightning arresters.',
    specs: [
      'Lengths: 1 mtr, 1.5 mtr, 2 mtr & 3 mtr',
      'Copper coating up to 250 microns',
      'Perforated GI pipe with green safety cap',
      'Brass clamps & copper arresters included',
    ],
  },
  {
    id: 'power-contactors',
    name: '3-Pole Power Contactors & Overload Relays',
    category: 'Contactors',
    categorySlug: 'contactors',
    brand: 'Multi-Brand Stock',
    badge: 'B2B Stock',
    image: '/images/service-contactors.jpg',
    shortDesc: 'Heavy-duty AC-3 power contactors, thermal overload relays & DIN-rail switchgear for motor panels.',
    specs: [
      'Current Rating: 9A to 800A (AC-3 Duty)',
      'Coil Voltages: 24V DC, 110V, 230V, 415V AC',
      'DIN-rail mountable with aux contact blocks',
      'IEC 60947-4-1 compliant reliability',
    ],
  },
];

export const BRANDS = [
  { name: 'CG Emotron', category: 'AC Drives & VFDs' },
  { name: 'INVT', category: 'Goodrive VFD Series' },
  { name: 'Schneider Electric', category: 'Switchgear & Contactors' },
  { name: 'L&T Switchgear', category: 'Capacitors & Panels' },
  { name: 'Siemens', category: 'Automation & Control' },
  { name: 'ABB', category: 'Drives & Protection' },
  { name: 'Havells', category: 'Industrial Cables & MCB' },
  { name: 'Polycab', category: 'Wiring & Power Cables' },
];

export const WHY_CHOOSE = [
  {
    iconName: 'ShieldCheck',
    title: '100% Genuine & Tested Components',
    desc: 'Every panel, VFD drive, earthing electrode, and contactor is sourced from trusted brands and thoroughly inspected before dispatch.',
  },
  {
    iconName: 'Wrench',
    title: 'Custom Industrial Engineering',
    desc: 'Built strictly around your machine kW ratings, single-line diagrams, space constraints, and safety requirements.',
  },
  {
    iconName: 'Zap',
    title: 'Energy-Efficient Automation',
    desc: 'Our VFD enclosures and APFC capacitor bank panels actively cut monthly factory power bills and prevent low-PF penalties.',
  },
  {
    iconName: 'Clock',
    title: 'Fast NCR Dispatch & Support',
    desc: 'Strategically located inside Site-IV Industrial Area, Sahibabad for rapid turnaround across Ghaziabad, Noida, Delhi & Faridabad.',
  },
  {
    iconName: 'FileCheck2',
    title: 'GST-Compliant B2B Billing',
    desc: 'Transparent factory-direct pricing with proper tax invoices (GSTIN: 09DYUPS4245C1ZW) for industrial procurement teams.',
  },
  {
    iconName: 'Headphones',
    title: 'Direct Owner Guidance',
    desc: 'Speak directly with Ramesh Sharma and our technical team for honest sizing advice, fault troubleshooting, and after-sales care.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Requirement & Load Audit',
    desc: 'Share your motor kW ratings, SLD drawing, or site challenge by phone, WhatsApp, or visit our Sahibabad unit.',
  },
  {
    step: '02',
    title: 'Technical Design & Quotation',
    desc: 'We recommend the right panel configuration, VFD sizing, switchgear rating, and earthing layout with transparent pricing.',
  },
  {
    step: '03',
    title: 'Fabrication, Wiring & Testing',
    desc: 'Neat DIN-rail assembly, ferrule-labeled wiring, insulation checks, and full functional load trials before dispatch.',
  },
  {
    step: '04',
    title: 'Delivery & Ongoing Support',
    desc: 'Timely delivery across Delhi NCR with commissioning guidance, parameter setup, and responsive technical backup.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'PLC & Servo Automation Control Panel',
    category: 'Control Panels',
    image: '/images/panel-plc-servo.jpg',
    caption: 'Precision-wired PLC panel interior with servo drives, relays, MCB bank, and labeled blue control wiring.',
  },
  {
    id: 2,
    title: 'APFC Capacitor Bank Panel',
    category: 'Control Panels',
    image: '/images/panel-apfc-capacitor.jpg',
    caption: 'Automatic Power Factor Correction panel with Schneider MCBs, contactors, and heavy-duty L&T capacitors.',
  },
  {
    id: 3,
    title: 'Turnkey Emotron VFD Enclosure',
    category: 'Control Panels',
    image: '/images/panel-emotron-enclosure.jpg',
    caption: 'Dust-protected lockable VFD cabinet equipped with CG Emotron drive, isolator MCB, and viewing window.',
  },
  {
    id: 4,
    title: 'INVT Goodrive10 AC Drive',
    category: 'AC Drives (VFD)',
    image: '/images/vfd-invt-goodrive10.jpg',
    caption: 'Compact industrial Goodrive10 VFD unit ready for conveyor, mixer, and packaging line integration.',
  },
  {
    id: 5,
    title: 'Emotron Dedicated Drive (CG)',
    category: 'AC Drives (VFD)',
    image: '/images/vfd-emotron-cg.jpg',
    caption: 'High-efficiency CG Emotron AC Drive designed for continuous pump, blower, and HVAC applications.',
  },
  {
    id: 6,
    title: 'Industrial Vector VFD Unit',
    category: 'AC Drives (VFD)',
    image: '/images/vfd-black-drive.jpg',
    caption: 'Heavy-duty variable frequency drive featuring rotary frequency dial and intuitive diagnostic keypad.',
  },
  {
    id: 7,
    title: 'Copper-Bonded & GI Earthing Rods',
    category: 'Earthing Rods',
    image: '/images/service-earthing-rods.jpg',
    caption: 'Maintenance-free copper-bonded rods, perforated GI electrodes, brass clamps, and multi-spike arresters.',
  },
  {
    id: 8,
    title: 'Power Contactors & Overload Relays',
    category: 'Contactors',
    image: '/images/service-contactors.jpg',
    caption: 'DIN-rail mounted 3-pole power contactors, thermal overload relays, and auxiliary switchgear assemblies.',
  },
  {
    id: 9,
    title: 'Industrial Control Room Showcase',
    category: 'Facility',
    image: '/images/hero-industrial.jpg',
    caption: 'Full-scale industrial MCC, PCC, and APFC electrical control panel bay environment.',
  },
];

export const REVIEWS = [
  {
    id: 1,
    name: 'Rajesh Verma',
    company: 'Verma Packaging Industries',
    location: 'Site-IV, Sahibabad',
    service: 'Electrical Control Panels',
    rating: 5,
    date: '2 weeks ago',
    comment:
      'Shyam Electricals built our PLC & VFD control panel right on schedule. The internal wiring neatness, ferrule labeling, and Schneider switchgear quality exceeded our expectations. Zero downtime since commissioning.',
  },
  {
    id: 2,
    name: 'Sandeep Gupta',
    company: 'Shree Balaji Plastics Pvt. Ltd.',
    location: 'Sector 63, Noida',
    service: 'AC Drives (VFD)',
    rating: 5,
    date: '1 month ago',
    comment:
      'Ordered two CG Emotron drives inside lockable enclosures along with an INVT Goodrive10 for our extrusion line. Ramesh ji personally guided us on sizing and parameter setup. Honest pricing and genuine material.',
  },
  {
    id: 3,
    name: 'Manoj Chaudhary',
    company: 'Chaudhary Engineering Works',
    location: 'Kavi Nagar Industrial Area, Ghaziabad',
    service: 'Electrical Control Panels',
    rating: 5,
    date: '1 month ago',
    comment:
      'Our APFC capacitor bank panel supplied by Shyam Electricals brought our power factor from 0.84 to 0.99 within days. The L&T capacitors and neat busbar layout show true professional craftsmanship.',
  },
  {
    id: 4,
    name: 'Vikash Tyagi',
    company: 'Apex Cold Storage & Foods',
    location: 'Greater Noida',
    service: 'Earthing Rods',
    rating: 5,
    date: '2 months ago',
    comment:
      'Purchased copper-bonded earthing rods, brass clamps, and lightning arresters for our entire warehouse expansion. Excellent heavy-gauge quality and super fast delivery with complete GST billing.',
  },
  {
    id: 5,
    name: 'Harish Malhotra',
    company: 'Malhotra Metal Fabricators',
    location: 'Faridabad, Haryana',
    service: 'Contactors',
    rating: 5,
    date: '2 months ago',
    comment:
      'Whenever we need urgent 3-pole power contactors, capacitor-duty contactors, or thermal overload relays, Shyam Electricals is our first call. Genuine stock, quick response, and very reliable support.',
  },
  {
    id: 6,
    name: 'Amit Sharma',
    company: 'NCR Print & Pack Solutions',
    location: 'Mohan Nagar, Ghaziabad',
    service: 'AC Drives (VFD)',
    rating: 5,
    date: '3 months ago',
    comment:
      'Best industrial electrical supplier in Sahibabad Site-IV. They replaced our faulty blower starter with a pre-wired VFD panel—energy consumption dropped immediately and motor starting is silky smooth.',
  },
];

export const STATS = [
  { label: 'Industrial Projects Delivered', value: '500+', suffix: '' },
  { label: 'Active Factory Clients', value: '250+', suffix: '' },
  { label: 'Genuine Brands Stocked', value: '8+', suffix: '' },
  { label: 'Client Satisfaction Rating', value: '4.9', suffix: '/5' },
];
