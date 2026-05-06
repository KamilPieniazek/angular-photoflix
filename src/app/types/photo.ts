export type PhotoTag =
  | 'popular'
  | 'landscapes'
  | 'urban'
  | 'interiors'
  | 'nature'
  | 'quiet'

export interface TagDefinition {
  id: PhotoTag
  label: string
  description: string
}

export interface FeaturedPhoto {
  id: string
  title: string
  label: string
  match: string
  year: string
  quality: string
  description: string
  imageUrl: string
}

export interface PhotoItem {
  id: string
  title: string
  imageUrl: string
  description: string
  photographer: string
  location: string
  year: string
  tags: readonly PhotoTag[]
  moodTags: readonly string[]
}

export interface PhotoRow {
  id: string
  title: string
  items: readonly PhotoItem[]
}
