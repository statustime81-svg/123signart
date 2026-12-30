
export interface PortfolioProject {
  id: string
  title: string
  category: string
  type: string
  description: string
  background: string
  symbol: string
  image: string
}

export const portfolioCategories = [
  'All Projects',
  '3D Letters',
  'Glow Signs',
  'ACP',
  'Neon',
  'Printing',
]

export const projects: PortfolioProject[] = [
  {
    id: '01',
    title: 'Premium 3D Acrylic Letters',
    category: '3D Letters',
    type: '3D LETTER SIGNAGE',
    description:
      'Premium dimensional acrylic lettering designed to give business spaces a bold, professional and memorable identity.',
    background: 'from-[#193D55] to-[#071B2B]',
    symbol: '3D',
    image: '/images/services/acrylic-letters.png',
  },
  {
    id: '02',
    title: 'Illuminated Glow Sign',
    category: 'Glow Signs',
    type: 'ILLUMINATED SIGNAGE',
    description:
      'Eye-catching illuminated signage that improves brand visibility and creates an impressive presence after dark.',
    background: 'from-[#5A4727] to-[#172333]',
    symbol: 'GLOW',
    image: '/images/services/3d-led-letters.png',
  },
  {
    id: '03',
    title: 'Modern ACP Elevation',
    category: 'ACP',
    type: 'ACP FABRICATION',
    description:
      'Modern ACP cladding and elevation solutions that create a clean, premium and distinctive commercial exterior.',
    background: 'from-[#40545A] to-[#102333]',
    symbol: 'ACP',
    image: '/images/services/acp-fabrication.png',
  },
  {
    id: '04',
    title: 'Creative Neon Sign',
    category: 'Neon',
    type: 'CUSTOM NEON SIGN',
    description:
      'Creative illuminated signage concepts that add personality, atmosphere and a distinctive visual touch to spaces.',
    background: 'from-[#523D55] to-[#15243A]',
    symbol: 'NEON',
    image: '/images/services/3d-led-letters.png',
  },
  {
    id: '05',
    title: 'Digital Printing Design',
    category: 'Printing',
    type: 'DIGITAL PRINTING',
    description:
      'High-quality digital printing for promotional campaigns, business branding and impactful visual communication.',
    background: 'from-[#294D50] to-[#102333]',
    symbol: 'PRINT',
    image: '/images/services/flex-printing.png',
  },
  {
    id: '06',
    title: 'Custom Business Letters',
    category: '3D Letters',
    type: 'CUSTOM LETTERING',
    description:
      'Custom lettering solutions crafted to reflect your brand identity with premium materials and precise finishing.',
    background: 'from-[#4B4935] to-[#172333]',
    symbol: 'BRAND',
    image: '/images/services/acrylic-letters.png',
  },
]
