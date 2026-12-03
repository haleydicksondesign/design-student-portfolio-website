export type Project = {
  slug: string
  title: string
  category: string
  year: string
  role: string
  duration: string
  tools: string[]
  summary: string
  cover: string
  coverAlt: string
  sections: { heading: string; body: string }[]
  outcome?: string
  gallery?: { src: string; alt: string; caption: string; width: number; height: number }[]
  materials?: { room: string; items: string[] }[]
  boardPdf?: string
}

// To add a project: copy one of the objects below, give it a unique slug,
// and put its cover image in /public/projects.
export const projects: Project[] = [
  {
    slug: 'sandstone-shores',
    title: 'Sandstone Shores',
    category: 'Residential Interiors',
    year: '2026',
    role: 'Interior designer',
    duration: 'Fall semester',
    tools: ['Revit', 'Canva'],
    summary:
      'A cozy two-bedroom, one-bath coastal retreat minutes from Jockey’s Ridge in Nags Head, North Carolina, designed to sleep up to six guests.',
    cover: '/projects/sandstone-shores-cover.png',
    coverAlt:
      'Floor plan showing two bedrooms, one bathroom, kitchen with island, round dining table, living room with fireplace, and covered patio',
    sections: [
      {
        heading: 'The brief',
        body: 'Design a vacation rental near Jockey’s Ridge in Nags Head for families visiting the Outer Banks: comfortable for up to six guests, with easy access to the beach, dunes, and local restaurants and shops.',
      },
      {
        heading: 'Design approach',
        body: 'I gave the home a warm, traditional feel with classic Outer Banks character, blending coastal materials, neutral tones, and natural textures. I drafted the floor plan in Revit, with an open kitchen, dining, and living area anchored by a fireplace, plus a covered patio. Material boards were assembled in Canva.',
      },
      {
        heading: 'Result',
        body: 'A calming space that feels both familiar and elevated: a queen suite and a bunk room for kids, sandy oak floors, soft ocean blues, and champagne brass details throughout.',
      },
    ],
    gallery: [
      {
        src: '/projects/sandstone-shores-board.png',
        alt: 'Full Sandstone Shores presentation board with floor plan, description, and living room and kitchen material selections',
        caption: 'Presentation board, 11 x 17',
        width: 2720,
        height: 1760,
      },
      {
        src: '/projects/sandstone-shores-living.png',
        alt: 'Living room material board with a blue chenille sectional, fluted oak coffee table, blue rug, and beige rope drum chandelier',
        caption: 'Living room materials and finishes',
        width: 1723,
        height: 968,
      },
      {
        src: '/projects/sandstone-shores-kitchen.png',
        alt: 'Kitchen material board with blue-veined quartz, River Blue tile, Petit Oak cabinets, sand porcelain tile, and champagne brass hardware',
        caption: 'Kitchen materials and finishes',
        width: 1723,
        height: 962,
      },
    ],
    materials: [
      {
        room: 'Living room',
        items: [
          'Beige rope drum chandelier',
          'COREtec Springfield Oak vinyl flooring',
          'Esser solid blue rug',
          'Blue chenille couch',
        ],
      },
      {
        room: 'Kitchen',
        items: [
          'Tilebar Bronx Sand porcelain tile',
          'Amerock champagne brass hardware',
          'Kitchen Cabinet Kings Petit Oak cabinets',
          'Tilebar River Blue porcelain tile',
        ],
      },
    ],
    boardPdf: '/projects/sandstone-shores-board.pdf',
  },
  {
    slug: 'interior-match-challenge',
    title: 'Interior Match Challenge',
    category: 'Residential Interiors',
    year: '2026',
    role: 'Interior designer',
    duration: 'Spring semester',
    tools: ['SketchUp'],
    summary:
      'A 3D modeling exercise recreating a professor-selected living room image in SketchUp, matching its layout, furniture, lighting, and materials as closely as possible.',
    cover: '/projects/interior-match-sheet.jpg',
    coverAlt:
      'Side-by-side comparison of a SketchUp-rendered living room and the reference image, with line drawings of both views below',
    sections: [
      {
        heading: 'The brief',
        body: 'Choose one of the interior images selected by the professor and recreate it as accurately as possible as a 3D model in SketchUp.',
      },
      {
        heading: 'Design approach',
        body: 'I studied the reference for proportion and composition, then modeled the sectional, low wood coffee table, pendant lights, recessed ceiling lights, and floor-to-ceiling glazing that frames the greenery. I matched the warm wood tones, neutral upholstery, and burnt-orange accent pillows, and set up lighting to echo the soft afternoon glow.',
      },
      {
        heading: 'Result',
        body: 'A finished rendering presented next to the original, with line-work views of both to show how closely the model follows the reference’s geometry.',
      },
    ],
    gallery: [
      {
        src: '/projects/interior-match-render.jpg',
        alt: 'SketchUp rendering of a living room with a neutral sectional, orange pillows, a low oak coffee table, and pendant lights beside glazing that opens to greenery',
        caption: 'My SketchUp recreation',
        width: 1384,
        height: 1674,
      },
      {
        src: '/projects/interior-match-reference.jpg',
        alt: 'Reference image of a living room with amber glass pendants, a linear fireplace, a neutral sectional with orange pillows, and floor-to-ceiling windows',
        caption: 'Reference image',
        width: 1106,
        height: 1662,
      },
      {
        src: '/projects/interior-match-linework.jpg',
        alt: 'Black and white line drawings of the modeled living room from two viewpoints',
        caption: 'Line-work views from the model',
        width: 2445,
        height: 777,
      },
    ],
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
