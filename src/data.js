const img = (id) => `https://picsum.photos/seed/${id}/400/225`;

export const featured = {
  title: 'Stranger Things',
  tagline: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
  match: 98,
  year: 2025,
  rating: 'U/A 16+',
  seasons: 4,
  backdrop: 'https://picsum.photos/seed/netflix-hero/1600/900',
}

export const rows = [
  { title: 'Trending Now', items: ['trend1', 'trend2', 'trend3', 'trend4', 'trend5', 'trend6', 'trend7', 'trend8', 'trend9', 'trend10'] },
  { title: 'Popular on Netflix', items: ['pop1', 'pop2', 'pop3', 'pop4', 'pop5', 'pop6', 'pop7', 'pop8', 'pop9', 'pop10'] },
  { title: 'New Releases', items: ['new1', 'new2', 'new3', 'new4', 'new5', 'new6', 'new7', 'new8', 'new9', 'new10'] },
  { title: 'Only on Netflix', items: ['orig1', 'orig2', 'orig3', 'orig4', 'orig5', 'orig6', 'orig7', 'orig8', 'orig9', 'orig10'] },
  { title: 'Watch It Again', items: ['again1', 'again2', 'again3', 'again4', 'again5', 'again6', 'again7', 'again8', 'again9', 'again10'] },
]

export const thumb = (id) => img(id)
