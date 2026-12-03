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
    cover: '/projects/sandstone-shores-living.png',
    coverAlt:
      'Living room material board with a blue chenille sectional, fluted oak coffee table, blue rug, and beige rope drum chandelier',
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
        src: '/projects/sandstone-shores-plan.png',
        alt: 'Floor plan showing two bedrooms, one bathroom, kitchen with island, round dining table, living room with fireplace, and covered patio',
        caption: 'Floor plan, drafted in Revit at 1/4" = 1\'',
        width: 1417,
        height: 1168,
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
    slug: 'tidewater-coffee',
    title: 'Tidewater Coffee',
    category: 'Brand Identity',
    year: '2026',
    role: 'Brand designer',
    duration: '6 weeks',
    tools: ['Illustrator', 'InDesign', 'Photoshop'],
    summary:
      'A warm, coastal identity for a small-batch coffee roaster — logo, packaging system, and print collateral.',
    cover: '/projects/tidewater-coffee.png',
    coverAlt: 'Tidewater Coffee packaging, business cards and cup on a linen surface',
    sections: [
      {
        heading: 'The brief',
        body: 'Tidewater is a two-person roastery opening its first café. They needed an identity that felt local and handmade without looking rustic or dated, and packaging that could flex across a rotating menu of single-origin beans.',
      },
      {
        heading: 'Process',
        body: 'I interviewed the founders, audited 30+ specialty coffee brands, and built three directions. The chosen route pairs a custom wordmark inspired by tide charts with a modular label system where each origin gets its own color band.',
      },
      {
        heading: 'Solution',
        body: 'A flexible system of wordmark, secondary monogram, and a restrained palette of sand, cream, and charcoal. The label template lets the team print new origins in-house in minutes.',
      },
    ],
    outcome: 'Adopted by the client and now in use across their café and online shop.',
  },
  {
    slug: 'fieldnote-app',
    title: 'Fieldnote',
    category: 'UI / UX',
    year: '2026',
    role: 'Product designer',
    duration: '10 weeks',
    tools: ['Figma', 'Protopie'],
    summary:
      'A calm, distraction-free note-taking app for field researchers, designed from user interviews to high-fidelity prototype.',
    cover: '/projects/fieldnote-app.png',
    coverAlt: 'Two phones showing the Fieldnote app interface',
    sections: [
      {
        heading: 'Problem',
        body: 'Ethnography students told me existing note apps were cluttered and slow to capture observations on the go. Notes ended up scattered across photos, voice memos, and paper.',
      },
      {
        heading: 'Research',
        body: 'Eight interviews and a diary study revealed that speed of capture and tagging location/time automatically mattered most. I mapped the journey and prioritized a one-tap capture flow.',
      },
      {
        heading: 'Design',
        body: 'The final prototype features a single capture button, automatic context tagging, and a timeline view. Usability testing cut the time to log an observation from 24 to 9 seconds.',
      },
    ],
    outcome: 'Selected for the department’s spring showcase.',
  },
  {
    slug: 'margins-magazine',
    title: 'Margins Magazine',
    category: 'Editorial',
    year: '2025',
    role: 'Art director & layout designer',
    duration: 'Semester',
    tools: ['InDesign', 'Photoshop'],
    summary:
      'Art direction and layout for a 64-page student arts magazine built on a strict grid and expressive serif typography.',
    cover: '/projects/margins-magazine.png',
    coverAlt: 'Open Margins Magazine spread with a large serif headline',
    sections: [
      {
        heading: 'Concept',
        body: 'Margins celebrates work that lives at the edges of the art school. The design leans into that idea by letting images and pull quotes break into the margins of an otherwise strict 12-column grid.',
      },
      {
        heading: 'Typography',
        body: 'A high-contrast display serif for headlines paired with a quiet grotesk for body copy. I built paragraph and character styles so the five-person editorial team could lay out pages consistently.',
      },
      {
        heading: 'Production',
        body: 'Managed prepress, proofing, and coordination with a local printer for a 300-copy risograph-cover run.',
      },
    ],
  },
  {
    slug: 'library-wayfinding',
    title: 'Library Wayfinding',
    category: 'Environmental',
    year: '2025',
    role: 'Designer (team of 3)',
    duration: '8 weeks',
    tools: ['Illustrator', 'SketchUp'],
    summary:
      'A wayfinding and signage system for a public library renovation, focused on legibility and accessibility.',
    cover: '/projects/wayfinding-library.png',
    coverAlt: 'Charcoal wayfinding signs with white lettering on concrete library walls',
    sections: [
      {
        heading: 'Challenge',
        body: 'After a renovation, visitors struggled to find collections spread across three floors. The library wanted signage that worked for children, seniors, and visitors with low vision.',
      },
      {
        heading: 'Approach',
        body: 'We mapped visitor paths, ran shadowing sessions, and tested sign sizes and contrast ratios on site. I led the typography and pictogram set.',
      },
      {
        heading: 'Result',
        body: 'A hierarchy of directional, identification, and information signs with tactile and braille elements, documented in a 40-page standards manual.',
      },
    ],
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
