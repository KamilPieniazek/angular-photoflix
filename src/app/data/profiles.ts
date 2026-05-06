import type { UserProfile } from '../types/profile'

export const profiles: readonly UserProfile[] = [
  {
    id: 'kamil',
    name: 'Kamil',
    avatarColor: '#1f7f5c',
    accentColor: '#46d369',
    description: 'Likes cinematic landscapes, city nights, and quiet frames with a strong sense of place.',
    preferredTags: ['Landscapes', 'Urban', 'Quiet'],
    stats: {
      photosViewed: 128,
      savedPhotos: 34,
      favoriteCategory: 'Landscapes',
    },
  },
  {
    id: 'maya',
    name: 'Maya',
    avatarColor: '#7c3aed',
    accentColor: '#a78bfa',
    description: 'Collects interiors, warm editorial still lifes, and graphic compositions with clean lines.',
    preferredTags: ['Interiors', 'Popular', 'Quiet'],
    stats: {
      photosViewed: 86,
      savedPhotos: 19,
      favoriteCategory: 'Interiors',
    },
  },
  {
    id: 'leo',
    name: 'Leo',
    avatarColor: '#0ea5e9',
    accentColor: '#38bdf8',
    description: 'Browses energetic urban stories, skyline shots, and bold photos with movement.',
    preferredTags: ['Urban', 'Popular', 'Nature'],
    stats: {
      photosViewed: 104,
      savedPhotos: 27,
      favoriteCategory: 'Urban',
    },
  },
]

export function getProfileById(id: string): UserProfile | undefined {
  return profiles.find((profile) => profile.id === id)
}
