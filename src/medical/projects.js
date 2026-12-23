// Medical CGI projects, newest first. To add one: put its media in public/projects/<id>/ and append an entry here.
// Stills: <name>.webp (full size) and <name>-sm.webp (960 px wide). Video and stills are expected to be 16:9.
const antibody = '/projects/antibody-neutralization'

export const MEDICAL_PROJECTS = [
  {
    id: 'bacteriophage-lysis',
    href: '/medical/?film=bacteriophage-lysis',
    title: 'Bacteriophage Lysis',
    meta: '11-second animation · 1920 × 1080, 24 fps',
    video: {
      src: '/projects/bacteriophage-lysis/bacteriophage-lysis.mp4',
      poster: '/projects/bacteriophage-lysis/poster.webp',
      label: 'A bacterial cell ruptures and releases bacteriophages',
    },
    description: 'A bacteriophage, or phage, is a virus that infects bacteria. In the cycle shown here, the phage uses a bacterial cell to make copies of itself, then causes the cell to burst and release the new phages.',
    legend: [],
    stills: [],
  },
  {
    id: 'antibody-neutralization',
    href: '/medical/?film=antibody-neutralization',
    title: 'Antibody Neutralization',
    meta: 'Influenza A and IgG · 10-second animation · 1920 × 1080, 24 fps',
    software: ['3ds Max', 'FStormRender', 'tyFlow', 'DaVinci Resolve / Fusion'], // optional; omit to hide the section
    video: {
      src: `${antibody}/antibody-neutralization.mp4`,
      poster: `${antibody}/poster.webp`,
      label: 'Animation: antibodies approach an influenza virus and bind to its surface spikes',
    },
    description: 'An influenza A particle approaches the surface of a respiratory epithelial cell. IgG antibodies meet it and bind hemagglutinin (HA), the spike the virus uses to attach to host cells. By occupying the receptor-binding site, antibodies such as CH65 block that attachment and neutralize the virus.',
    legend: [
      { color: '#e08a3c', label: 'IgG antibody' },
      { color: '#8f7aa8', label: 'Hemagglutinin and virus envelope' },
      { color: '#4f8f6a', label: 'Neuraminidase' },
    ],
    stills: [
      { name: `${antibody}/still-01-approach`, alt: 'Many Y-shaped antibodies around a spherical influenza virus', caption: 'Antibodies spread around the virion near the cell surface.' },
      { name: `${antibody}/still-02-encounter`, alt: 'Antibodies close to the spike layer of the virus', caption: 'IgG molecules close in on the crowded layer of surface spikes.' },
      { name: `${antibody}/still-03-closing-in`, alt: 'Close view of two antibodies reaching the virus spikes', caption: 'The Y shape in detail: two antigen-binding arms and a stem.' },
      { name: `${antibody}/still-04-binding`, alt: 'An antibody arm bound at the head of a viral spike', caption: 'Binding: an antibody arm at the head of hemagglutinin.' },
    ],
  },
]
