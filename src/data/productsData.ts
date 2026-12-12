import { Product } from '../types';

const METAL_PASTE_CONTENT: Pick<
  Product,
  | 'category'
  | 'tag'
  | 'benefits'
  | 'howToUseSteps'
  | 'applicationProcedure'
  | 'storageInfo'
> = {
  category: 'Metal Paste',
  tag: 'Powerful Repairs. Lasting Performance.',
  benefits: [
    'Strong Metal Adhesion – Designed for reliable bonding to properly prepared metal surfaces.',
    'Vibration Resistance – Supports durable repairs in automotive applications exposed to regular vibration.',
    'Deep Gap Filling – Suitable for filling surface imperfections and deeper repair areas.',
    'Smooth Application – Offers controlled spreading for consistent repair work.',
    'Moisture Resistance – Helps protect repaired surfaces when used as part of a suitable finishing system.',
  ],
  howToUseSteps: [
    {
      title: 'Surface Preparation',
      desc: 'Clean the metal surface properly to remove rust, dust, oil, and grease. Make sure the area is completely dry and free from loose materials before applying the paste.',
    },
    {
      title: 'Mix the Paste',
      desc: 'Take the required amount of metal paste and add the recommended hardener as per the product instructions. Mix well until both are evenly blended.',
    },
    {
      title: 'Apply the Paste',
      desc: 'Spread the prepared paste evenly over the repair area using a suitable applicator. Fill surface imperfections while maintaining a smooth layer.',
    },
    {
      title: 'Allow to Cure',
      desc: 'Allow the applied paste to cure under the recommended conditions before proceeding with sanding.',
    },
    {
      title: 'Sand & Finish',
      desc: 'Once the paste has hardened, sand the repaired area to smooth out rough spots and uneven surfaces. Clean away the sanding dust before moving on to the next finishing stage.',
    },
  ],
  applicationProcedure: {
    heading: 'Standard Metal Paste Application Procedure',
    steps: [
      {
        title: 'Surface Preparation',
        desc: 'Clean the repair area thoroughly to remove rust, grease, dirt, and loose coatings. Sand the surface appropriately and ensure it is completely dry before application.',
      },
      {
        title: 'Mixing Preparation',
        desc: 'Take the required quantity of Metal Paste and mix it with the recommended hardener according to the product technical datasheet. Blend thoroughly until a uniform consistency is achieved.',
      },
      {
        title: 'Application',
        desc: 'Apply the prepared paste evenly over the damaged area using a suitable applicator. Fill surface imperfections carefully while maintaining a smooth and uniform layer.',
      },
      {
        title: 'Sanding & Finishing',
        desc: 'Allow the applied material to cure completely under recommended conditions. Sand the repaired surface using suitable abrasive paper to achieve a smooth finish ready for further refinishing.',
      },
    ],
  },
  storageInfo: {
    substrates:
      'Suitable for properly prepared compatible metal surfaces used in automotive repair and restoration applications. Ensure surfaces are clean, dry, and free from contaminants before application.',
    storage:
      'Store in the original sealed container in a cool, dry, and well-ventilated location. Protect from direct sunlight, excessive heat, moisture, and contamination.',
    shelfLife:
      'For optimal performance, store unopened products under the recommended conditions and use within the shelf life specified on the product packaging.',
  },
};

const BODY_FILLER_CONTENT: Pick<
  Product,
  | 'category'
  | 'benefits'
  | 'howToUseSteps'
  | 'applicationProcedure'
  | 'storageInfo'
> = {
  category: 'Automotive Body Filler',
  benefits: [
    'Smooth & Creamy Consistency – Easy to spread and shape, allowing better control during application.',
    'Superior Surface Finish – Helps create an even surface by filling dents, scratches, and minor imperfections.',
    'Excellent Vertical Stability – Maintains its position during application, making it suitable for vertical body panels.',
    'Easy Sandability – Allows quick shaping and smooth sanding with less effort during surface preparation.',
    'Strong Surface Adhesion – Helps the filler hold firmly to properly prepared surfaces for dependable repair work.',
  ],
  howToUseSteps: [
    {
      title: 'Surface Preparation',
      desc: 'Remove dirt, rust, grease, and loose paint from the damaged area. Sand the surface well to remove rough edges and ensure it is clean and dry before starting the repair.',
    },
    {
      title: 'Mix the Filler',
      desc: 'Take the required amount of automotive body filler and mix it with the recommended hardener according to the product instructions. Mix thoroughly until a uniform consistency is achieved.',
    },
    {
      title: 'Apply Evenly',
      desc: 'Apply the prepared filler evenly over the damaged area using a suitable applicator. Fill dents and surface imperfections while maintaining a smooth and uniform layer.',
    },
    {
      title: 'Allow to Dry',
      desc: 'Allow the filler to harden properly before sanding. Once dry, sand the surface to remove excess filler and achieve a smooth finish ready for painting.',
    },
    {
      title: 'Sand & Finish',
      desc: 'Once the filler has hardened, sand the surface to remove excess material and smooth uneven areas. Clean off the dust to prepare for primer and painting.',
    },
  ],
  applicationProcedure: {
    heading: 'Application & Mixing Guide',
    steps: [
      {
        title: 'Easy Mixing',
        desc: 'Mix the filler with the recommended hardener in the specified ratio for a smooth, ready-to-use consistency.',
      },
      {
        title: 'Smooth Application',
        desc: 'Apply with a suitable spreader to fill dents, scratches, and uneven areas with better control.',
      },
      {
        title: 'Consistent Workability',
        desc: 'Allows easy handling and spreading during dent filling and surface correction.',
      },
      {
        title: 'Efficient Sanding',
        desc: 'Once fully cured, sand the surface to remove excess filler and smooth out uneven areas.',
      },
      {
        title: 'Paint-Ready Preparation',
        desc: 'Leaves the repaired surface properly shaped and smooth for primer application and final painting.',
      },
    ],
  },
  storageInfo: {
    substrates:
      'Suitable for properly prepared automotive surfaces, including bare steel, aluminum panels, galvanized metal, and compatible fiberglass surfaces. Ensure all substrates are clean, dry, and free from rust, grease, and loose coatings before application.',
    storage:
      'Store the product in its original, tightly sealed container in a cool, dry, and well-ventilated area. Protect it from direct sunlight, excessive heat, moisture, and ignition sources. Keep the container securely closed when not in use.',
    shelfLife:
      'Store and use the product within the expiry period mentioned on the packaging to maintain its intended quality. Always check the manufacturing date and shelf life before application. Follow the recommended storage instructions and keep the product sealed until use.',
  },
};

export const ALL_PRODUCTS: Product[] = [
  {
    id: 'smg-car-patch',
    name: 'SMG Car Patch',
    ...METAL_PASTE_CONTENT,
    shortDesc:
      'Reinforced automotive patch repair compound engineered for high-strength bridging of rusted panels, perforations, and heavy metal gaps.',
    fullDesc:
      'SMG Car Patch by Shanmugam Industries™ is a reinforced patch repair compound formulated for structural automotive panel restoration, rusted section bridging, and tough metal gap repairs. Designed to bond firmly to bare metal and resist road vibration, it cures cleanly in 30–45 minutes for reliable shaping and priming in commercial workshops.',
    seoTitle: 'SMG Car Patch (400g–2kg) – Reinforced Car Patch Repair Compound | Shanmugam Industries™',
    seoDescription:
      'Buy SMG Car Patch reinforced automotive patch repair compound (400g, 1kg, 2kg) manufactured by Shanmugam Industries™ in Coimbatore. High-strength metal adhesion & 100:2–3 mix ratio.',
    keywords: [
      'SMG Car Patch',
      'car patch repair compound India',
      'reinforced metal patch paste',
      'car rust hole repair filler',
      'Shanmugam Industries Car Patch',
    ],
    image: '/images/products/smg-car-patch.png',
    specs: [
      { label: 'Base Type', val: 'Reinforced Patch Repair Compound' },
      { label: 'Dry Time', val: 'Initial: 8 mins | Full Cure: 30-45 mins' },
      { label: 'Mix Ratio', val: '100:2 to 100:3 with Hardener' },
      { label: 'Available Sizes', val: '400g, 1kg, 2kg' },
    ],
    uses: 'Automotive workshops, rusted panel patching, metal repair professionals, and vehicle body restoration applications.',
    packSizes: ['400g', '1kg', '2kg'],
    badge: '01 • Car Patch',
    featured: true,
    faqs: [
      {
        question: 'What is SMG Car Patch used for?',
        answer:
          'SMG Car Patch is a reinforced patch repair compound used for bridging rusted spots, small perforations, weld seams, and deep metal gaps on automotive body panels.',
      },
      {
        question: 'What is the mixing ratio and cure time for SMG Car Patch?',
        answer:
          'Mix 100 parts SMG Car Patch with 2 to 3 parts hardener (100:2 to 100:3 by weight). Initial set occurs in around 8 minutes, with full cure in 30–45 minutes.',
      },
      {
        question: 'What pack sizes are available for SMG Car Patch?',
        answer:
          'SMG Car Patch is supplied in 400g, 1kg, and 2kg sealed metal tins, plus bulk trade and distributor quantities from Shanmugam Industries™ in Karamadai, Coimbatore.',
      },
    ],
  },
  {
    id: 'smg-white-metal-paste',
    name: 'SMG White Metal Paste',
    ...METAL_PASTE_CONTENT,
    shortDesc:
      'High-adhesion polyester white metal paste for cars, two-wheelers, and commercial vehicles requiring vibration-resistant dent repair.',
    fullDesc:
      'SMG White Metal Paste from Shanmugam Industries™ is a polyester metal compound tailored for automotive cars, two-wheelers, and commercial vehicles. It spreads smoothly across prepared steel and metal panels, fills surface imperfections without shrinking, and sands cleanly within 25–40 minutes for durable refinish performance.',
    seoTitle: 'SMG White Metal Paste (200g–2kg) – Automotive & Commercial Metal Paste | Shanmugam Industries™',
    seoDescription:
      'SMG White Metal Paste manufactured in Coimbatore by Shanmugam Industries™. Polyester metal compound for cars, two-wheelers & commercial vehicles in 200g, 400g, 1kg & 2kg packs.',
    keywords: [
      'SMG White Metal Paste',
      'white metal paste automotive',
      'metal paste for two wheeler and commercial vehicle',
      'metal paste manufacturer Coimbatore',
      'car metal putty India',
    ],
    image: '/images/products/smg-white-metal-paste.png',
    specs: [
      { label: 'Base Type', val: 'Polyester Metal Compound' },
      { label: 'Dry Time', val: 'Initial: 8 mins | Sandable: 25-40 mins' },
      { label: 'Mix Ratio', val: '100:2 to 100:3 with Hardener' },
      { label: 'Available Sizes', val: '200g, 400g, 1kg, 2kg' },
    ],
    uses: 'Automotive bodyshops, two-wheeler tank & panel repair, commercial vehicle bodies, and metal restoration.',
    packSizes: ['200g', '400g', '1kg', '2kg'],
    badge: '02 • Metal Paste',
    featured: true,
    faqs: [
      {
        question: 'Where can SMG White Metal Paste be used?',
        answer:
          'SMG White Metal Paste is formulated for automotive cars, two-wheelers, and commercial vehicles to repair dents, weld seams, and surface imperfections on properly prepared metal panels.',
      },
      {
        question: 'How long does SMG White Metal Paste take before sanding?',
        answer:
          'After mixing at 100:2 to 100:3 with hardener, initial set takes approximately 8 minutes and the surface becomes sandable in 25–40 minutes.',
      },
      {
        question: 'Which tin sizes does SMG White Metal Paste come in?',
        answer:
          'It is available in 200g, 400g, 1kg, and 2kg tins, as well as bulk distributor orders.',
      },
    ],
  },
  {
    id: 'smg-maxfill-paste',
    name: 'SMG Maxfill Paste',
    ...METAL_PASTE_CONTENT,
    shortDesc:
      'Fast-setting automotive filling paste engineered for quick deep-gap buildup and smooth sanding in high-throughput bodyshops.',
    fullDesc:
      'SMG Maxfill Paste is a specialized automotive filling paste formulated by Shanmugam Industries™ for high-volume bodyshops needing rapid turnaround. Mixed at 100:2 with BPO hardener, it achieves an initial set in 6–8 minutes and sands smoothly in 20–35 minutes while maintaining strong metal adhesion and vibration resistance.',
    seoTitle: 'SMG Maxfill Paste (200g–2kg) – Fast-Cure Automotive Filling Paste | Shanmugam Industries™',
    seoDescription:
      'SMG Maxfill Paste fast-setting automotive filling paste (200g, 400g, 1kg, 2kg) with 100:2 BPO hardener mix ratio and 20–35 min sanding time. Made in India by Shanmugam Industries™.',
    keywords: [
      'SMG Maxfill Paste',
      'automotive filling paste India',
      'fast cure metal paste',
      'BPO hardener metal paste',
      'bodyshop metal filler paste',
    ],
    image: '/images/products/smg-maxfill-paste.png',
    specs: [
      { label: 'Base Type', val: 'Specialized Automotive Filling Paste' },
      { label: 'Dry Time', val: 'Initial: 6-8 mins | Sandable: 20-35 mins' },
      { label: 'Mix Ratio', val: '100:2 with BPO Hardener' },
      { label: 'Available Sizes', val: '200g, 400g, 1kg, 2kg' },
    ],
    uses: 'High-volume automotive workshops, metal repair professionals, and rapid vehicle body restoration.',
    packSizes: ['200g', '400g', '1kg', '2kg'],
    badge: '03 • Filling Paste',
    featured: true,
    faqs: [
      {
        question: 'What is the hardener ratio for SMG Maxfill Paste?',
        answer:
          'SMG Maxfill Paste mixes at 100:2 by weight (100 parts Maxfill Paste to 2 parts BPO paste hardener) for fast, consistent curing.',
      },
      {
        question: 'How fast can I sand SMG Maxfill Paste?',
        answer:
          'Initial gel/set occurs in 6–8 minutes and the repaired metal area is sandable within 20–35 minutes under standard workshop conditions.',
      },
      {
        question: 'How does SMG Maxfill Paste differ from White Metal Paste?',
        answer:
          'SMG Maxfill Paste offers a slightly faster initial set (6–8 mins) and sanding window (20–35 mins) with a 100:2 BPO hardener ratio for rapid collision-shop workflows.',
      },
    ],
  },
  {
    id: 'smg-dent-max-filler',
    name: 'SMG Dent Max Filler',
    ...BODY_FILLER_CONTENT,
    tag: 'Advanced Dent Filling Solution',
    shortDesc:
      'Heavy-duty 2K polyester dent filler engineered for deep automotive dents, strong panel adhesion, and effortless sanding in 20–30 minutes.',
    fullDesc:
      'SMG Dent Max Filler by Shanmugam Industries™ is a heavy-duty 2K polyester dent filler built for deep automotive dent filling, panel reshaping, and collision repair. Available up to 3kg trade packs, it combines high-build vertical stability with smooth spreading and low-effort dry sanding in 20–30 minutes across bare steel, aluminum, and galvanized panels.',
    seoTitle: 'SMG Dent Max Filler (200g–3kg) – 2K Polyester Car Dent Filler | Shanmugam Industries™',
    seoDescription:
      'SMG Dent Max Filler 2K polyester dent filler (200g to 3kg) for deep car dent repair. Initial set in 6 mins, sandable in 20–30 mins, 100:2 hardener ratio. Manufacturer in Coimbatore, India.',
    keywords: [
      'SMG Dent Max Filler',
      '2K polyester dent filler India',
      'best body filler for deep car dents',
      'automotive dent filler 3kg',
      'car body filler manufacturer Coimbatore',
    ],
    image: '/images/products/smg-dent-max-filler.png',
    specs: [
      { label: 'Base Type', val: '2K Polyester Dent Filler' },
      { label: 'Dry Time', val: 'Initial: 6 mins | Sandable: 20-30 mins' },
      { label: 'Mix Ratio', val: '100:2 (Filler to Hardener)' },
      { label: 'Available Sizes', val: '200g, 400g, 1kg, 2kg, 3kg' },
    ],
    uses: 'Car body repairs, deep dent filling, commercial collision centers, and automotive refinishing professionals.',
    packSizes: ['200g', '400g', '1kg', '2kg', '3kg'],
    badge: '04 • Dent Filler',
    faqs: [
      {
        question: 'Is SMG Dent Max Filler suitable for deep car dents?',
        answer:
          'Yes. SMG Dent Max Filler is a 2K polyester dent filler engineered for deep dent filling and panel reshaping with strong adhesion to bare steel, aluminum, galvanized metal, and fiberglass.',
      },
      {
        question: 'What is the mixing ratio and sanding time for SMG Dent Max Filler?',
        answer:
          'Mix 100 parts filler with 2 parts hardener (100:2). It reaches initial set in about 6 minutes and is ready for sanding in 20–30 minutes.',
      },
      {
        question: 'Does SMG Dent Max Filler come in 3kg workshop tins?',
        answer:
          'Yes. SMG Dent Max Filler is available in 200g, 400g, 1kg, 2kg, and 3kg pack sizes, as well as bulk industrial orders.',
      },
    ],
  },
  {
    id: 'smg-auto-smooth-body-filler',
    name: 'SMG Auto Smooth Body Filler',
    ...BODY_FILLER_CONTENT,
    tag: 'The Foundation of Better Body Restoration',
    shortDesc:
      'Ultra-creamy 2K polyester body filler designed for buttery knife spreading, zero-sag vertical control, and a silky paint-ready finish.',
    fullDesc:
      'SMG Auto Smooth Body Filler by Shanmugam Industries™ delivers an ultra-creamy, buttery consistency that glides effortlessly across complex automotive contours. Formulated for professional painters who demand minimal pinholing and fine feather-edging, it sets in 5–6 minutes and sands cleanly within 20–30 minutes for primer-ready body restoration.',
    seoTitle: 'SMG Auto Smooth Body Filler (200g–3kg) – Smooth 2K Body Filler | Shanmugam Industries™',
    seoDescription:
      'SMG Auto Smooth Body Filler offers ultra-creamy spreading, vertical stability, and fast 20–30 min sanding (200g–3kg). Manufactured by Shanmugam Industries™ in Coimbatore, Tamil Nadu.',
    keywords: [
      'SMG Auto Smooth Body Filler',
      'smooth 2K polyester body filler',
      'creamy car body filler India',
      'automotive body filler Tamil Nadu',
      'zero pinhole body filler',
    ],
    image: '/images/products/smg-auto-smooth-body-filler.png',
    specs: [
      { label: 'Base Type', val: 'Smooth 2K Polyester Body Filler' },
      { label: 'Dry Time', val: 'Initial: 5-6 mins | Sandable: 20-30 mins' },
      { label: 'Mix Ratio', val: '100:2 (Filler to Hardener)' },
      { label: 'Available Sizes', val: '200g, 400g, 1kg, 2kg, 3kg' },
    ],
    uses: 'Car body restoration, contour leveling, dent removal, and fine automotive refinishing.',
    packSizes: ['200g', '400g', '1kg', '2kg', '3kg'],
    badge: '05 • Auto Smooth',
    faqs: [
      {
        question: 'What makes SMG Auto Smooth Body Filler different?',
        answer:
          'SMG Auto Smooth Body Filler features an extra-creamy consistency for effortless spreading across curved panels, smooth feather-edging, and a uniform paint-ready surface.',
      },
      {
        question: 'Which substrates does SMG Auto Smooth Body Filler bond to?',
        answer:
          'It adheres strongly to properly prepared bare steel, aluminum panels, galvanized metal, and compatible fiberglass surfaces.',
      },
      {
        question: 'How much hardener should I mix with Auto Smooth Body Filler?',
        answer:
          'Use a 100:2 ratio by weight (100 parts filler to 2 parts hardener). Initial set takes 5–6 minutes and sanding begins in 20–30 minutes.',
      },
    ],
  },
  {
    id: 'smg-light-weight-body-filler',
    name: 'SMG Light Weight Body Filler',
    ...BODY_FILLER_CONTENT,
    tag: 'Lighter Application. Better Bodywork.',
    shortDesc:
      'Lightweight, non-sag polyester body filler with ultra-fast 15–25 minute sanding and effortless feathering on vertical car panels.',
    fullDesc:
      'SMG Light Weight Body Filler by Shanmugam Industries™ is engineered with low-density micro-fillers for easier spreading, reduced panel weight, and faster dry sanding in just 15–25 minutes. Its non-sag vertical stability holds firm on doors, fenders, and quarter panels without slumping, cutting technician labor and abrasive paper wear.',
    seoTitle: 'SMG Light Weight Body Filler (500g–2kg) – Fast-Sand Non-Sag Filler | Shanmugam Industries™',
    seoDescription:
      'SMG Light Weight Body Filler sands in just 15–25 mins with non-sag vertical hold (500g, 1kg, 2kg). Lightweight 2K polyester filler manufactured by Shanmugam Industries™, India.',
    keywords: [
      'SMG Light Weight Body Filler',
      'lightweight automotive body filler India',
      'fast sandable car putty 15 mins',
      'non-sag vertical body filler',
      'lightweight polyester filler wholesale',
    ],
    image: '/images/products/smg-light-weight-body-filler.png',
    specs: [
      { label: 'Base Type', val: 'Lightweight Polyester Body Filler' },
      { label: 'Dry Time', val: 'Initial: 5 mins | Sandable: 15-25 mins' },
      { label: 'Mix Ratio', val: '100:2 (Filler to Hardener)' },
      { label: 'Available Sizes', val: '500g, 1kg, 2kg' },
    ],
    uses: 'Vertical car body panels, rapid collision repairs, fleet refinishing, and high-efficiency paint shops.',
    packSizes: ['500g', '1kg', '2kg'],
    badge: '06 • Lightweight',
    faqs: [
      {
        question: 'Why choose a lightweight body filler like SMG Light Weight Body Filler?',
        answer:
          'Lightweight formulations spread with less drag, stay put on vertical body panels without sagging, and sand significantly faster (15–25 minutes) with less abrasive clogging.',
      },
      {
        question: 'How fast is SMG Light Weight Body Filler ready to sand?',
        answer:
          'After mixing at 100:2 with hardener, initial set takes about 5 minutes and the repaired area is ready to sand in 15–25 minutes.',
      },
      {
        question: 'What sizes is SMG Light Weight Body Filler available in?',
        answer:
          'It is supplied in 500g, 1kg, and 2kg containers for bodyshops and automotive paint distributors.',
      },
    ],
  },
  {
    id: 'smg-polyester-putty',
    name: 'SMG Polyester Putty',
    ...BODY_FILLER_CONTENT,
    tag: 'The Final Touch to a Perfect Surface',
    shortDesc:
      'Fine-grade polyester finishing putty engineered to skim minor scratches, micro-pinholes, and sanding marks before primer.',
    fullDesc:
      'SMG Polyester Putty by Shanmugam Industries™ is a fine-grade polyester finishing putty crafted for the final surface preparation stage before primer and topcoat. It fills minor scratches, stone chips, and pinholes left by coarse fillers, curing to a tight, sandable finish in 20–25 minutes for showroom-quality automotive refinishing.',
    seoTitle: 'SMG Polyester Putty (500g–2kg) – Fine Automotive Finishing Putty | Shanmugam Industries™',
    seoDescription:
      'SMG Polyester Putty fine-grade finishing putty (500g, 1kg, 2kg) eliminates pinholes & micro-scratches before primer in 20–25 mins. Manufactured in Coimbatore by Shanmugam Industries™.',
    keywords: [
      'SMG Polyester Putty',
      'polyester finishing putty India',
      'car glazing putty before primer',
      'automotive polyester putty manufacturer',
      'pinhole filler car body putty',
    ],
    image: '/images/products/smg-polyester-putty.png',
    specs: [
      { label: 'Base Type', val: 'Fine-Grade Polyester Finishing Putty' },
      { label: 'Dry Time', val: 'Initial: 5 mins | Ready to Prime: 20-25 mins' },
      { label: 'Mix Ratio', val: '100:2 with Hardener' },
      { label: 'Available Sizes', val: '500g, 1kg, 2kg' },
    ],
    uses: 'Final skim coating, pinhole filling, minor scratch leveling, and pre-primer automotive surface preparation.',
    packSizes: ['500g', '1kg', '2kg'],
    badge: '07 • Polyester Putty',
    faqs: [
      {
        question: 'What is the difference between body filler and SMG Polyester Putty?',
        answer:
          'Body fillers like Dent Max or Auto Smooth rebuild deeper dents, whereas SMG Polyester Putty is a finer-grade finishing putty applied as a thin skim coat to eliminate micro-pinholes and fine scratches before priming.',
      },
      {
        question: 'How soon can I prime after applying SMG Polyester Putty?',
        answer:
          'Mixed at 100:2 with hardener, SMG Polyester Putty sets in around 5 minutes and sands ready to prime within 20–25 minutes.',
      },
      {
        question: 'What pack sizes does SMG Polyester Putty come in?',
        answer:
          'SMG Polyester Putty is available in 500g, 1kg, and 2kg packs.',
      },
    ],
  },
];

export const FEATURED_PRODUCTS: Product[] = ALL_PRODUCTS.filter((p) => p.featured);
