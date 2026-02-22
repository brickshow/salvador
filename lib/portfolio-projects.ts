export type PortfolioProject = {
  id: number
  title: string
  category: string
  description: string
  image: string
  featured?: boolean
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 1,
    title: 'Brand Identity System',
    category: 'Branding',
    description: 'Complete brand identity including logo, color palette, and guidelines.',
    image: '/images/portfolio/page-03.jpg',
    featured: true,
  },
  {
    id: 2,
    title: 'Social Campaign',
    category: 'Social Media',
    description: 'Integrated social media design for product launch.',
    image: '/images/portfolio/page-04.jpg',
    featured: true,
  },
  {
    id: 3,
    title: 'Packaging Design',
    category: 'Packaging',
    description: 'Luxury packaging solution for premium product line.',
    image: '/images/portfolio/page-05.jpg',
    featured: true,
  },
  {
    id: 4,
    title: 'Marketing Collateral',
    category: 'Print',
    description: 'Complete set of marketing materials and collateral.',
    image: '/images/portfolio/page-06.jpg',
  },
  {
    id: 5,
    title: 'Photo Retouching Series',
    category: 'Photography',
    description: 'Professional photo editing and enhancement portfolio.',
    image: '/images/portfolio/page-07.jpg',
  },
  {
    id: 6,
    title: 'Digital Assets',
    category: 'Digital',
    description: 'Custom digital design elements and illustrations.',
    image: '/images/portfolio/page-08.jpg',
  },
  {
    id: 7,
    title: 'Editorial Layout',
    category: 'Editorial',
    description: 'Clean publication layout with strong visual hierarchy.',
    image: '/images/portfolio/page-09.jpg',
  },
  {
    id: 8,
    title: 'Campaign Visuals',
    category: 'Advertising',
    description: 'High-impact campaign visuals across channels.',
    image: '/images/portfolio/page-10.jpg',
  },
  {
    id: 9,
    title: 'Product Storytelling',
    category: 'Branding',
    description: 'Narrative-focused design for product positioning.',
    image: '/images/portfolio/page-11.jpg',
  },
]

export const galleryProjects: PortfolioProject[] = Array.from({ length: 20 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0')
  return {
    id: 100 + index,
    title: `Portfolio Page ${number}`,
    category: 'Gallery',
    description: 'High-resolution project page from the studio portfolio.',
    image: `/images/portfolio/page-${number}.jpg`,
  }
})
