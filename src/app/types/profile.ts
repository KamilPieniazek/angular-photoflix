export interface UserProfile {
  id: string
  name: string
  avatarColor: string
  accentColor: string
  description: string
  preferredTags: readonly string[]
  stats: {
    photosViewed: number
    savedPhotos: number
    favoriteCategory: string
  }
}
