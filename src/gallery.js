import { MEDICAL_PROJECTS } from './medical/projects.js'

export const categories = {
  architecture: 'Architectural Visualization',
  interior: 'Interior & Furniture CGI',
  medical: 'Medical & Scientific CGI',
  product: 'Product Visualization',
  motion: 'Animation & Motion',
}

function still(file, alt, width = 1500) {
  return {
    src: '/gallery/' + file + '.webp',
    thumb: '/gallery/' + file + '-sm.webp',
    width, alt,
  }
}

function loop(file, alt) {
  return {
    video: '/gallery/' + file + '.mp4',
    thumb: '/gallery/' + file + '-poster.webp',
    alt,
  }
}



// A project has one place in the index. The Motion filter draws from its films.
export const projects = [
  {
    id: 'royal-hotel', title: 'Royal Hotel Stockholm', category: 'architecture',
    position: '50% 73%',
    media: [
      still('royal-hotel-stockholm-2', 'Arched hotel entrance and blue stone façade at dusk', 2400),
      still('royal-hotel-stockholm-1', 'Glass courtyard surrounding a domed roof at blue hour', 2400),
      still('royal-hotel-stockholm-3', 'Tall hotel atrium with a suspended walkway and vaulted doorway', 2400),
    ],
  },
  {
    id: 'grand-230', title: 'Grand 230', category: 'product',
    media: [
      still('grand-230-studio-01-4k', 'Detail of the seams and cushions of a sand-coloured sofa', 2400),
      still('grand-230-studio-02-4k', 'Grand 230 sofa in dark taupe upholstery', 2400),
      still('grand-230-studio-03-4k', 'Grand 230 sofa in pale grey upholstery', 2400),
      loop('grand-environment-bird-view', 'Overhead view of the sofa in light falling across parquet'),
      loop('grand-environment-candle-closeup', 'Candlelight on a book and a marble coffee table'),
    ],
  },
  {
    id: 'androgyne', title: 'Androgyne', category: 'interior',
    media: [
      still('a3-androgyne', 'Dark timber pedestal table and curved chairs in afternoon light', 2400),
      still('a3-cam01-set01-132f', 'Androgyne dining table beneath a single globe pendant'),
      loop('a3-androgyn-bird-v01', 'An overhead view of the round tabletop and chairs'),
    ],
  },
  ...MEDICAL_PROJECTS.map(medical => ({
    id: medical.id, title: medical.title, category: 'medical', href: medical.href,
    media: [{ video: medical.video.src, thumb: medical.video.poster, alt: medical.video.label }],
  })),
  {
    id: 't1', title: 'T1', category: 'motion',
    media: [
      loop('a4-t1-bird-v01', 'Top view of a white dining table and chairs on herringbone parquet'),
      loop('a2-t1-closeup-02-v01', 'Glassware and silver cutlery in shallow focus'),
    ],
  },
  {
    id: 'torparangen', title: 'Torparängen', category: 'architecture',
    media: [
      still('torparangen-final', 'Sunlit residential courtyard lined with timber apartments', 2400),
    ],
  },
  {
    id: 'dining', title: 'Dining Studies', category: 'interior',
    media: [
      still('cam05-bodhy-front', 'View through a doorway to a round table and bentwood chairs'),
      still('cam-01-frontside001-set01', 'Black circular table framed by tall windows and curtains'),
      still('cam01-frontside-set03-f55', 'Dining room lit by a low disc pendant'),
      still('cam01-set02-124f', 'Black dining chairs and two globe pendants against a grey backdrop'),
      loop('terrazo-bodhi-front-v01', 'Bodhi table and chairs with a white sculptural pendant'),
    ],
  },
  {
    id: 'terrace-kitchen', title: 'Terrace Kitchen', category: 'interior',
    media: [
      still('kuhinja', 'Sunlight through open steel-framed kitchen doors leading onto a terrace', 2400),
    ],
  },
  {
    id: 'high-bar', title: 'High Bar', category: 'product',
    media: [
      still('highbar-env-apartment-view01-01-4k', 'Pair of fine black metal stools at a marble counter', 2400),
    ],
  },
  {
    id: 'kalmarsand', title: 'Kalmarsand', category: 'architecture',
    media: [
      still('kalmarsand-garage-cam-02', 'Aerial view of a parking structure enclosed by trees', 2400),
    ],
  },
  {
    id: 'daylight-office', title: 'Daylight Office', category: 'interior',
    media: [
      still('cam12', 'Sunlit workstations beside tall arched windows', 1000),
      still('cam02', 'Office partitions and a grid of desks viewed from above', 1000),
      still('cam10', 'Mesh chair at a workstation with multiple screens', 1000),
      still('cam14b', 'Detail of white desk accessories in window light', 1000),
      still('glare11', 'Soft window light falling over office chairs', 1000),
    ],
  },
  {
    id: 'sofas', title: 'Sofas in Motion', category: 'motion',
    media: [
      loop('a1-sidetrack-front-v01', 'Light passing over cream-coloured cushions and a gallery wall'),
      loop('baltasar-bird-v01', 'Overhead view of a grey sofa and a stone coffee table'),
    ],
  },
  {
    id: 'symphony', title: 'Symphony', category: 'interior',
    media: [
      still('a3-cam01-set02-132f', 'Pale dining chairs beneath a tiered pendant light'),
      loop('a3-symphony-closeup-v01', 'Close-up of a curved dining chair beside a table'),
    ],
  },
  {
    id: 'window-seat', title: 'Window Seat', category: 'interior',
    media: [
      still('final-render-02-1', 'Timber benches and a long table by a wall of windows', 2400),
    ],
  },
]

export const features = ['androgyne', 'royal-hotel', 'grand-230', 'antibody-neutralization', 'sofas']
  .map(id => projects.find(project => project.id === id))

export function workFor(filter) {
  if (filter === 'motion') {
    return projects.map(project => ({
      ...project,
      media: project.media.filter(item => item.video),
    })).filter(project => project.media.length)
  }
  return filter === 'all' ? projects : projects.filter(project => project.category === filter)
}
