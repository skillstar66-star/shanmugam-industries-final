import { Product } from '../types';

const METAL_PASTE_CONTENT: Pick<
  Product,
  | 'category'
  | 'tag'
  | 'shortDesc'
  | 'fullDesc'
  | 'benefits'
  | 'howToUseSteps'
  | 'applicationProcedure'
  | 'storageInfo'
> = {
  category: 'Metal Paste',
  tag: 'Powerful Repairs. Lasting Performance.',
  shortDesc:
    'Easy-to-apply metal paste for automotive metal repair, filling dents, gaps, and surface imperfections on metal parts.',
  fullDesc:
    'Shanmugam Industry manufactures metal paste for automotive metal repair and surface restoration work. Our metal paste is easy to apply and helps fill dents, gaps, and surface imperfections on metal parts. Designed for smooth spreading and easy sanding, it makes repair work more convenient and prepares the surface for further finishing. Suitable for automotive workshops, metal repair professionals, and vehicle body restoration applications.',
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
  | 'shortDesc'
  | 'fullDesc'
  | 'benefits'
  | 'howToUseSteps'
  | 'applicationProcedure'
  | 'storageInfo'
> = {
  category: 'Automotive Body Filler',
  shortDesc:
    'Automotive body filler for repairing dents, scratches, and uneven surfaces with smooth spreading and an even, paint-ready finish.',
  fullDesc:
    'Shanmugam Industry manufactures automotive body fillers for reliable vehicle body repairs. Our fillers are designed to repair dents, scratches, and uneven surfaces with ease. They spread smoothly, making surface preparation simple and convenient for painters. Suitable for car body repairs, dent removal, and automotive refinishing. Our products help create an even surface ready for painting. Made for body shops and repair professionals who value good work and a clean finish.',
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
    image: '/images/products/smg-car-patch.jpeg',
    specs: [
      { label: 'Base Type', val: 'Reinforced Patch Repair Compound' },
      { label: 'Dry Time', val: 'Initial: 8 mins | Full Cure: 30-45 mins' },
      { label: 'Mix Ratio', val: '100:2 to 100:3 with Hardener' },
      { label: 'Available Sizes', val: '400g, 1kg, 2kg' },
    ],
    uses: 'Automotive workshops, metal repair professionals, and vehicle body restoration applications.',
    packSizes: ['400g', '1kg', '2kg'],
    badge: '01 • Car Patch',
    featured: true,
  },
  {
    id: 'smg-white-metal-paste',
    name: 'SMG White Metal Paste',
    ...METAL_PASTE_CONTENT,
    image: '/images/products/smg-white-metal-paste.jpeg',
    specs: [
      { label: 'Base Type', val: 'Polyester Metal Compound' },
      { label: 'Dry Time', val: 'Initial: 8 mins | Sandable: 25-40 mins' },
      { label: 'Mix Ratio', val: '100:2 to 100:3 with Hardener' },
      { label: 'Available Sizes', val: '200g, 400g, 1kg, 2kg' },
    ],
    uses: 'Automotive workshops, metal repair professionals, and vehicle body restoration applications.',
    packSizes: ['200g', '400g', '1kg', '2kg'],
    badge: '02 • Metal Paste',
    featured: true,
  },
  {
    id: 'smg-maxfill-paste',
    name: 'SMG Maxfill Paste',
    ...METAL_PASTE_CONTENT,
    image: '/images/products/smg-maxfill-paste.jpeg',
    specs: [
      { label: 'Base Type', val: 'Specialized Automotive Filling Paste' },
      { label: 'Dry Time', val: 'Initial: 6-8 mins | Sandable: 20-35 mins' },
      { label: 'Mix Ratio', val: '100:2 with BPO Hardener' },
      { label: 'Available Sizes', val: '200g, 400g, 1kg, 2kg' },
    ],
    uses: 'Automotive workshops, metal repair professionals, and vehicle body restoration applications.',
    packSizes: ['200g', '400g', '1kg', '2kg'],
    badge: '03 • Filling Paste',
    featured: true,
  },
  {
    id: 'smg-dent-max-filler',
    name: 'SMG Dent Max Filler',
    ...BODY_FILLER_CONTENT,
    tag: 'Advanced Dent Filling Solution',
    image: '/images/products/smg-dent-max-filler.jpeg',
    specs: [
      { label: 'Base Type', val: '2K Polyester Dent Filler' },
      { label: 'Dry Time', val: 'Initial: 6 mins | Sandable: 20-30 mins' },
      { label: 'Mix Ratio', val: '100:2 (Filler to Hardener)' },
      { label: 'Available Sizes', val: '200g, 400g, 1kg, 2kg, 3kg' },
    ],
    uses: 'Car body repairs, dent removal, and automotive refinishing for body shops and repair professionals.',
    packSizes: ['200g', '400g', '1kg', '2kg', '3kg'],
    badge: '04 • Dent Filler',
  },
  {
    id: 'smg-auto-smooth-body-filler',
    name: 'SMG Auto Smooth Body Filler',
    ...BODY_FILLER_CONTENT,
    tag: 'The Foundation of Better Body Restoration',
    image: '/images/products/smg-auto-smooth-body-filler.jpeg',
    specs: [
      { label: 'Base Type', val: 'Smooth 2K Polyester Body Filler' },
      { label: 'Dry Time', val: 'Initial: 5-6 mins | Sandable: 20-30 mins' },
      { label: 'Mix Ratio', val: '100:2 (Filler to Hardener)' },
      { label: 'Available Sizes', val: '200g, 400g, 1kg, 2kg, 3kg' },
    ],
    uses: 'Car body repairs, dent removal, and automotive refinishing for body shops and repair professionals.',
    packSizes: ['200g', '400g', '1kg', '2kg', '3kg'],
    badge: '05 • Auto Smooth',
  },
  {
    id: 'smg-light-weight-body-filler',
    name: 'SMG Light Weight Body Filler',
    ...BODY_FILLER_CONTENT,
    tag: 'Lighter Application. Better Bodywork.',
    image: '/images/products/smg-light-weight-body-filler.jpeg',
    specs: [
      { label: 'Base Type', val: 'Lightweight Polyester Body Filler' },
      { label: 'Dry Time', val: 'Initial: 5 mins | Sandable: 15-25 mins' },
      { label: 'Mix Ratio', val: '100:2 (Filler to Hardener)' },
      { label: 'Available Sizes', val: '500g, 1kg, 2kg' },
    ],
    uses: 'Car body repairs, dent removal, and automotive refinishing for body shops and repair professionals.',
    packSizes: ['500g', '1kg', '2kg'],
    badge: '06 • Lightweight',
  },
  {
    id: 'smg-polyester-putty',
    name: 'SMG Polyester Putty',
    ...BODY_FILLER_CONTENT,
    tag: 'The Final Touch to a Perfect Surface',
    image: '/images/products/smg-polyester-putty.jpeg',
    specs: [
      { label: 'Base Type', val: 'Fine-Grade Polyester Finishing Putty' },
      { label: 'Dry Time', val: 'Initial: 5 mins | Ready to Prime: 20-25 mins' },
      { label: 'Mix Ratio', val: '100:2 with Hardener' },
      { label: 'Available Sizes', val: '500g, 1kg, 2kg' },
    ],
    uses: 'Car body repairs, dent removal, and automotive refinishing for body shops and repair professionals.',
    packSizes: ['500g', '1kg', '2kg'],
    badge: '07 • Polyester Putty',
  },
];

export const FEATURED_PRODUCTS: Product[] = ALL_PRODUCTS.filter((p) => p.featured);
