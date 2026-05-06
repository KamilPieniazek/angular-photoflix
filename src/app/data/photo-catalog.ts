import type { FeaturedPhoto, PhotoItem, PhotoRow, PhotoTag, TagDefinition } from '../types/photo'

export const tagDefinitions: readonly TagDefinition[] = [
  {
    id: 'popular',
    label: 'Popular',
    description: 'The most watched photo stories across PhotoFlix right now.',
  },
  {
    id: 'landscapes',
    label: 'Landscapes',
    description: 'Wide, atmospheric frames built around distance, weather, and place.',
  },
  {
    id: 'urban',
    label: 'Urban',
    description: 'Street-level scenes, architecture, city lights, and graphic downtown frames.',
  },
  {
    id: 'interiors',
    label: 'Interiors',
    description: 'Quiet rooms, warm corners, editorial objects, and designed domestic spaces.',
  },
  {
    id: 'nature',
    label: 'Nature',
    description: 'Forests, coastlines, skies, trails, and organic texture-heavy images.',
  },
  {
    id: 'quiet',
    label: 'Quiet',
    description: 'Soft, restrained photographs made for slower browsing.',
  },
]

export const featuredPhotoItem: PhotoItem = createPhoto(
  'night-gallery',
  'Night Gallery',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=90',
  'A cinematic stream of curated photography: city lights, quiet interiors, distant roads, and frames that feel like a scene paused at exactly the right second.',
  'PhotoFlix Curators',
  'Pacific Northwest',
  '2026',
  ['popular', 'landscapes', 'quiet'],
  ['HD', 'Cinematic', 'Atmosphere'],
)

export const featuredPhoto: FeaturedPhoto = {
  id: featuredPhotoItem.id,
  title: 'Night Gallery',
  label: 'PHOTOFLIX ORIGINAL',
  match: '98% match',
  year: '2026',
  quality: 'HD',
  description: featuredPhotoItem.description,
  imageUrl: featuredPhotoItem.imageUrl,
}

export const photoRows: readonly PhotoRow[] = [
  {
    id: 'popular',
    title: 'Popular on PhotoFlix',
    items: [
      createPhoto('glass-coast', 'Glass Coast', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85', 'A wide coastal frame built around clean water, open sky, and the feeling of a quiet first scene.', 'Mara Ellis', 'Amalfi Coast', '2026', ['popular', 'landscapes', 'nature'], ['HD', 'Photo essay', 'Atmosphere']),
      createPhoto('after-hours', 'After Hours', 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=85', 'A dense green landscape with late light pushing through the trees like a slow reveal.', 'Jon Vale', 'Olympic Peninsula', '2025', ['popular', 'landscapes', 'nature'], ['HD', 'Night', 'Cinematic']),
      createPhoto('last-train', 'Last Train', 'https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=900&q=85', 'A travel image framed with motion, patience, and the strange calm that arrives near the end of a route.', 'Nina Park', 'Kyoto', '2024', ['popular', 'urban', 'quiet'], ['HD', 'Travel', 'Quiet']),
      createPhoto('warm-room', 'Warm Room', 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85', 'A graphic interior study where sharp geometry, warmth, and shadow sit in deliberate balance.', 'Theo Novak', 'Barcelona', '2026', ['popular', 'interiors', 'quiet'], ['HD', 'Interior', 'Soft light']),
      createPhoto('signal-hill', 'Signal Hill', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=85', 'A landscape that feels suspended between weather systems, with a trail pulling the eye into distance.', 'Iris Stone', 'Scottish Highlands', '2025', ['popular', 'landscapes', 'nature'], ['HD', 'Landscape', 'Drama']),
      createPhoto('blue-motel', 'Blue Motel', 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&w=900&q=85', 'A cool-toned forest image with layered silhouettes and a soft, cinematic sense of depth.', 'Leon Hart', 'Black Forest', '2024', ['popular', 'landscapes', 'nature'], ['HD', 'Forest', 'Moody']),
    ],
  },
  {
    id: 'landscapes',
    title: 'Moody Landscapes',
    items: [
      createPhoto('pine-silence', 'Pine Silence', 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=85', 'Tall trees, low contrast, and a quiet path create a meditative frame for slow looking.', 'Marta Sloan', 'Bavarian Forest', '2026', ['landscapes', 'nature', 'quiet'], ['HD', 'Forest', 'Nature']),
      createPhoto('white-ridge', 'White Ridge', 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85', 'A mountain panorama shaped by crisp air, scale, and a horizon that never feels fully reachable.', 'Owen Reed', 'Dolomites', '2025', ['landscapes', 'nature'], ['HD', 'Mountains', 'Wide']),
      createPhoto('cold-valley', 'Cold Valley', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85', 'A high alpine view with heavy atmosphere and enough negative space to feel almost silent.', 'Lena Frost', 'Swiss Alps', '2026', ['landscapes', 'nature', 'quiet'], ['HD', 'Alpine', 'Epic']),
      createPhoto('red-desert', 'Red Desert', 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=85', 'Sand, heat, and color compress into a frame that plays like a still from a road movie.', 'Amir Cole', 'Mojave Desert', '2024', ['landscapes', 'nature'], ['HD', 'Desert', 'Heat']),
      createPhoto('soft-horizon', 'Soft Horizon', 'https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=900&q=85', 'A cloud study with soft tonal shifts and a patient composition built for breathing room.', 'Vera Lin', 'Cornwall', '2025', ['landscapes', 'nature', 'quiet'], ['HD', 'Sky', 'Calm']),
      createPhoto('green-drop', 'Green Drop', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=85', 'A misty trail image where the landscape feels close, textured, and slightly unreal.', 'Iris Stone', 'Scottish Highlands', '2025', ['landscapes', 'nature', 'quiet'], ['HD', 'Trail', 'Mist']),
    ],
  },
  {
    id: 'urban',
    title: 'Urban Stories',
    items: [
      createPhoto('neon-rain', 'Neon Rain', 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85', 'A night-city frame with wet reflections, glowing edges, and a charged street-level rhythm.', 'Kai Monroe', 'Tokyo', '2026', ['urban', 'popular'], ['HD', 'City', 'Night']),
      createPhoto('concrete-sun', 'Concrete Sun', 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?auto=format&fit=crop&w=900&q=85', 'Urban height and hard light meet in a clean skyline composition with a warm pulse.', 'Dane Porter', 'Chicago', '2025', ['urban'], ['HD', 'Skyline', 'Warm']),
      createPhoto('yellow-cab', 'Yellow Cab', 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=85', 'A street frame that catches domestic architecture with the quickness of a passing glance.', 'Mila Chen', 'Brooklyn', '2024', ['urban', 'quiet'], ['HD', 'Street', 'Motion']),
      createPhoto('metro-lines', 'Metro Lines', 'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?auto=format&fit=crop&w=900&q=85', 'A structural city image where repeating forms make the scene feel edited and intentional.', 'Rafael Quinn', 'London', '2026', ['urban'], ['HD', 'Architecture', 'Lines']),
      createPhoto('late-window', 'Late Window', 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85', 'A sharp interior detail with enough warmth to suggest the life outside the frame.', 'Theo Novak', 'Barcelona', '2026', ['urban', 'interiors', 'quiet'], ['HD', 'Interior', 'Night']),
      createPhoto('crosswalk', 'Crosswalk', 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=900&q=85', 'A downtown scene built around movement, scale, and the graphic punch of a busy street.', 'Noa Wright', 'New York', '2025', ['urban', 'popular'], ['HD', 'Downtown', 'Pulse']),
    ],
  },
  {
    id: 'quiet-frames',
    title: 'Because You Watched Quiet Frames',
    items: [
      createPhoto('book-light', 'Book Light', 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85', 'A workspace image with controlled warmth, clean surfaces, and a gentle editorial mood.', 'Eden Blair', 'Copenhagen', '2026', ['interiors', 'quiet'], ['HD', 'Still life', 'Warm']),
      createPhoto('still-table', 'Still Table', 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=85', 'A composed interior still life that turns simple objects into a quiet visual rhythm.', 'Sofia Marin', 'Lisbon', '2025', ['interiors', 'quiet'], ['HD', 'Interior', 'Clean']),
      createPhoto('museum-air', 'Museum Air', 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85', 'An architectural interior with gallery-like restraint, warm planes, and controlled shadow.', 'Theo Novak', 'Barcelona', '2026', ['interiors', 'quiet'], ['HD', 'Gallery', 'Quiet']),
      createPhoto('morning-sheet', 'Morning Sheet', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85', 'A soft domestic frame with morning light and a calm, unhurried sense of texture.', 'Ada Wells', 'Stockholm', '2024', ['interiors', 'quiet'], ['HD', 'Morning', 'Soft']),
      createPhoto('muted-door', 'Muted Door', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=85', 'A residential exterior photographed with clean lines, muted contrast, and design-magazine restraint.', 'Felix Grant', 'Palm Springs', '2025', ['interiors', 'popular'], ['HD', 'House', 'Design']),
      createPhoto('window-seat', 'Window Seat', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85', 'A restful interior image that turns soft fabric and window light into the whole story.', 'Ada Wells', 'Stockholm', '2024', ['interiors', 'quiet'], ['HD', 'Rest', 'Calm']),
    ],
  },
]

export const allPhotos: readonly PhotoItem[] = [featuredPhotoItem, ...photoRows.flatMap((row) => row.items)]

export function getPhotoById(id: string): PhotoItem | undefined {
  return allPhotos.find((photo) => photo.id === id)
}

export function getPhotosByTag(tag: string): readonly PhotoItem[] {
  const normalizedTag = normalizeTag(tag)

  if (!isKnownTag(normalizedTag)) {
    return []
  }

  return allPhotos.filter((photo) => photo.tags.includes(normalizedTag))
}

export function getSimilarPhotos(photo: PhotoItem, limit = 6): readonly PhotoItem[] {
  const scoredPhotos = allPhotos
    .filter((candidate) => candidate.id !== photo.id)
    .map((candidate) => ({
      candidate,
      score: candidate.tags.filter((tag) => photo.tags.includes(tag)).length,
    }))
    .sort((left, right) => right.score - left.score || left.candidate.title.localeCompare(right.candidate.title))

  return scoredPhotos.slice(0, limit).map(({ candidate }) => candidate)
}

export function getTagDefinition(tag: string): TagDefinition | undefined {
  const normalizedTag = normalizeTag(tag)

  return tagDefinitions.find((definition) => definition.id === normalizedTag)
}

export function getTagLabel(tag: PhotoTag): string {
  return tagDefinitions.find((definition) => definition.id === tag)?.label ?? tag
}

function createPhoto(
  id: string,
  title: string,
  imageUrl: string,
  description: string,
  photographer: string,
  location: string,
  year: string,
  tags: readonly PhotoTag[],
  moodTags: readonly string[],
): PhotoItem {
  return { id, title, imageUrl, description, photographer, location, year, tags, moodTags }
}

function isKnownTag(tag: string): tag is PhotoTag {
  return tagDefinitions.some((definition) => definition.id === tag)
}

function normalizeTag(tag: string): string {
  return tag.trim().toLowerCase()
}
