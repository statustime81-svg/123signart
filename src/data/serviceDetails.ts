
export interface ServiceDetail {
  slug: string
  title: string
  category: string
  description: string
  overview: string
  features: string[]
  process: string[]
}

export const serviceDetails: ServiceDetail[] = [
  {
    slug: 'flex-digital-printing',
    title: 'Flex & Digital Printing',
    category: 'PRINTING SOLUTIONS',
    description: 'Creative and high-quality printing solutions for your brand.',
    overview:
      'Flex and digital printing are useful for promotional graphics, business advertising, display materials and custom branding requirements.',
    features: [
      'Custom size printing',
      'Promotional graphics',
      'Indoor and outdoor applications',
      'Creative branding designs',
    ],
    process: [
      'Share your design or requirements',
      'Confirm size and printing details',
      'Design and print preparation',
      'Final quality check and delivery',
    ],
  },
  {
    slug: 'banner-printing',
    title: 'Banner Printing',
    category: 'PRINTING SOLUTIONS',
    description: 'Eye-catching banners for promotions, events and business advertising.',
    overview:
      'Banner printing helps businesses communicate promotions, offers, announcements and brand messages through customised printed displays.',
    features: [
      'Custom banner sizes',
      'Promotional banner designs',
      'Event and advertising banners',
      'Indoor and outdoor display options',
    ],
    process: [
      'Discuss banner requirements',
      'Confirm dimensions and artwork',
      'Printing and finishing',
      'Final inspection',
    ],
  },
  {
    slug: 'acrylic-letters-boards',
    title: 'Acrylic Letters & Boards',
    category: 'PREMIUM SIGNAGE',
    description: 'Professional acrylic signage for modern business identities.',
    overview:
      'Acrylic letters and boards offer a clean and modern appearance for shop fronts, offices, reception areas and business branding.',
    features: [
      'Custom acrylic lettering',
      'Different shapes and sizes',
      'Custom branding layouts',
      'Suitable for indoor and outdoor signage',
    ],
    process: [
      'Discuss the signage concept',
      'Confirm design and dimensions',
      'Prepare and cut acrylic material',
      'Finishing and installation planning',
    ],
  },
  {
    slug: '3d-led-letters',
    title: '3D LED Letters',
    category: 'ILLUMINATED SIGNAGE',
    description: 'Three-dimensional illuminated letters for standout branding.',
    overview:
      '3D LED letters combine dimensional lettering with illumination to create visible and distinctive business signage.',
    features: [
      'Custom 3D lettering',
      'Illuminated signage options',
      'Brand-focused designs',
      'Custom dimensions and layouts',
    ],
    process: [
      'Understand branding requirements',
      'Finalise lettering design',
      'Fabrication and lighting preparation',
      'Finishing and installation planning',
    ],
  },
  {
    slug: 'glow-sign-boards',
    title: 'Glow Sign Boards',
    category: 'ILLUMINATED SIGNAGE',
    description: 'Illuminated sign boards for business visibility.',
    overview:
      'Glow sign boards are designed to display business names, logos and messages with illumination for better visibility.',
    features: [
      'Custom board designs',
      'Illuminated display options',
      'Business logo integration',
      'Custom sizes and layouts',
    ],
    process: [
      'Share your business details',
      'Confirm board design and size',
      'Fabrication and lighting work',
      'Final checking and installation planning',
    ],
  },
  {
    slug: 'acp-fabrication-elevation',
    title: 'ACP Fabrication & Elevation',
    category: 'ARCHITECTURAL SIGNAGE',
    description: 'Modern ACP fabrication for professional exterior appearances.',
    overview:
      'ACP fabrication and elevation work can be used to create structured exterior surfaces and business-front branding.',
    features: [
      'Custom ACP panel layouts',
      'Exterior elevation concepts',
      'Business frontage design',
      'Custom finishing options',
    ],
    process: [
      'Discuss site and design requirements',
      'Confirm measurements and layout',
      'Fabrication preparation',
      'Finishing and installation planning',
    ],
  },
  {
    slug: 'neon-signs',
    title: 'Neon Signs',
    category: 'CREATIVE SIGNAGE',
    description: 'Creative neon-style signage for distinctive spaces.',
    overview:
      'Neon signs can add a decorative and expressive touch to business spaces, interiors, displays and branding environments.',
    features: [
      'Custom text and logo designs',
      'Decorative signage concepts',
      'Custom shapes and layouts',
      'Business and interior branding',
    ],
    process: [
      'Choose the design concept',
      'Confirm text, size and layout',
      'Sign fabrication',
      'Final checking',
    ],
  },
  {
    slug: 'metal-steel-letters',
    title: 'Metal & Steel Letters',
    category: 'PREMIUM SIGNAGE',
    description: 'Distinctive metal lettering for business signage.',
    overview:
      'Metal and steel letters provide a structured lettering style for business names, logos and professional signage applications.',
    features: [
      'Custom metal lettering',
      'Different lettering styles',
      'Logo and name fabrication',
      'Custom dimensions',
    ],
    process: [
      'Discuss lettering requirements',
      'Confirm design and dimensions',
      'Cutting and fabrication',
      'Finishing and final inspection',
    ],
  },
  {
    slug: 'vinyl-printing',
    title: 'Vinyl Printing',
    category: 'PRINTING SOLUTIONS',
    description: 'Custom vinyl graphics for branding and display applications.',
    overview:
      'Vinyl printing is used for customised graphics, promotional displays, branding elements and decorative applications.',
    features: [
      'Custom vinyl graphics',
      'Logo and text printing',
      'Promotional designs',
      'Custom shapes and sizes',
    ],
    process: [
      'Share artwork or requirements',
      'Confirm material and dimensions',
      'Printing and cutting',
      'Finishing and quality check',
    ],
  },
  {
    slug: 'visiting-cards',
    title: 'Visiting Cards',
    category: 'BUSINESS PRINTING',
    description: 'Professional visiting cards for your business identity.',
    overview:
      'Visiting cards help businesses and professionals share their contact information and create a consistent brand identity.',
    features: [
      'Custom card layouts',
      'Business logo and details',
      'Different design styles',
      'Personalised printing',
    ],
    process: [
      'Share business information',
      'Select the card design',
      'Confirm artwork',
      'Printing and finishing',
    ],
  },
  {
    slug: 'name-plates',
    title: 'Name Plates',
    category: 'CUSTOM SIGNAGE',
    description: 'Custom name plates for offices, homes and workplaces.',
    overview:
      'Name plates can display names, designations, room details and business information in a customised format.',
    features: [
      'Custom text and layouts',
      'Different size options',
      'Personalised designs',
      'Office and residential applications',
    ],
    process: [
      'Share the required text',
      'Choose the design and size',
      'Prepare the name plate',
      'Final finishing',
    ],
  },
  {
    slug: 'laser-cutting',
    title: 'Laser Cutting',
    category: 'CUTTING SOLUTIONS',
    description: 'Precision-oriented cutting for customised designs.',
    overview:
      'Laser cutting is used to create customised shapes, lettering and design elements according to the supplied requirements.',
    features: [
      'Custom shape cutting',
      'Detailed design patterns',
      'Letter and logo cutting',
      'Custom dimensions',
    ],
    process: [
      'Share the design file',
      'Confirm material and dimensions',
      'Prepare cutting layout',
      'Cutting and finishing',
    ],
  },
  {
    slug: 'cnc-cutting',
    title: 'CNC Cutting',
    category: 'CUTTING SOLUTIONS',
    description: 'Custom CNC cutting for signage and fabrication designs.',
    overview:
      'CNC cutting helps create customised shapes, panels and design elements based on the required dimensions and design.',
    features: [
      'Custom cutting patterns',
      'Panel and shape cutting',
      'Logo and lettering elements',
      'Design-based fabrication',
    ],
    process: [
      'Discuss the design requirements',
      'Confirm material and measurements',
      'Prepare the CNC design',
      'Cutting and finishing',
    ],
  },
  {
    slug: 'radium-cutting',
    title: 'Radium Cutting',
    category: 'CUTTING SOLUTIONS',
    description: 'Custom radium graphics and lettering for display applications.',
    overview:
      'Radium cutting is used to prepare customised reflective graphics, lettering and shapes for selected signage applications.',
    features: [
      'Custom reflective graphics',
      'Letter and number cutting',
      'Custom shapes and sizes',
      'Design-based layouts',
    ],
    process: [
      'Share the required design',
      'Confirm dimensions and material',
      'Cutting and preparation',
      'Final quality check',
    ],
  },
  {
    slug: '2d-3d-digital-boards',
    title: '2D & 3D Digital Boards',
    category: 'DIGITAL SIGNAGE',
    description: 'Custom 2D and 3D boards for business branding.',
    overview:
      '2D and 3D digital boards provide customised display formats for business names, logos, promotional messages and signage.',
    features: [
      'Custom 2D and 3D layouts',
      'Business logo integration',
      'Different display dimensions',
      'Custom signage concepts',
    ],
    process: [
      'Understand the display requirement',
      'Confirm design and dimensions',
      'Prepare the board',
      'Final finishing and inspection',
    ],
  },
]
