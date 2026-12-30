/** The photos of Sahan that search engines may show. Each one has its own address with the full name in it. `file` is the photo's name in src/photos. */
export const PORTRAITS = [
  { id: 'sahan-pramuditha-software-engineer', file: 'wall-1', width: 640, height: 640, alt: 'Sahan Pramuditha, a software engineer in Sri Lanka, in a navy blazer and a white shirt', caption: 'Sahan Pramuditha, software engineer in Sri Lanka' },
  { id: 'sahan-pramuditha-misty-mountains', file: 'poster', width: 1254, height: 1254, alt: 'Sahan Pramuditha in a white hoodie in front of misty mountains, beside the words: Know me before you judge me', caption: 'Sahan Pramuditha, with misty mountains behind' },
  { id: 'sahan-pramuditha-by-the-pool', file: 'fridge', width: 960, height: 1280, alt: 'Sahan Pramuditha in a green shirt and sunglasses, sitting by a pool on a sunny day', caption: 'Sahan Pramuditha, on a sunny day by the pool' },
  { id: 'sahan-pramuditha-tea-field', file: 'wall-6', width: 960, height: 1280, alt: 'Sahan Pramuditha in a black UOC university shirt and sunglasses, standing among green tea bushes', caption: 'Sahan Pramuditha, in a tea field' },
] as const;

export const portrait = (id: string) => `/photos/${id}.webp`;
