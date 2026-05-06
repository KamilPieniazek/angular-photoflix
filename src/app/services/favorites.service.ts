import { Injectable, effect, signal } from '@angular/core'

import { allPhotos } from '../data/photo-catalog'
import { ActiveProfileService } from './active-profile.service'

type FavoriteMap = Record<string, string[]>

const storageKey = 'photoflix-favorites'

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  readonly favoritesByProfile = signal<FavoriteMap>({})

  constructor(private readonly activeProfileService: ActiveProfileService) {
    const storedFavorites = window.localStorage.getItem(storageKey)

    if (storedFavorites) {
      try {
        this.favoritesByProfile.set(JSON.parse(storedFavorites) as FavoriteMap)
      } catch {
        this.favoritesByProfile.set({})
      }
    }

    effect(() => {
      window.localStorage.setItem(storageKey, JSON.stringify(this.favoritesByProfile()))
    })
  }

  getFavoriteIds(profileId = this.activeProfileService.activeProfileId()): readonly string[] {
    return this.favoritesByProfile()[profileId] ?? []
  }

  isFavorite(photoId: string, profileId = this.activeProfileService.activeProfileId()): boolean {
    return this.getFavoriteIds(profileId).includes(photoId)
  }

  toggleFavorite(photoId: string, profileId = this.activeProfileService.activeProfileId()) {
    const currentFavoriteIds = this.getFavoriteIds(profileId)
    const nextFavoriteIds = currentFavoriteIds.includes(photoId)
      ? currentFavoriteIds.filter((id) => id !== photoId)
      : [...currentFavoriteIds, photoId]

    this.favoritesByProfile.set({
      ...this.favoritesByProfile(),
      [profileId]: nextFavoriteIds,
    })
  }

  getFavoritePhotos(profileId = this.activeProfileService.activeProfileId()) {
    const favoriteIds = this.getFavoriteIds(profileId)

    return allPhotos.filter((photo) => favoriteIds.includes(photo.id))
  }
}
