import { Injectable, computed, effect, signal } from '@angular/core'

import { getProfileById, profiles } from '../data/profiles'

const storageKey = 'photoflix-active-profile'

@Injectable({ providedIn: 'root' })
export class ActiveProfileService {
  readonly activeProfileId = signal(profiles[0].id)
  readonly activeProfile = computed(() => getProfileById(this.activeProfileId()) ?? profiles[0])

  constructor() {
    const storedProfileId = window.localStorage.getItem(storageKey)

    if (storedProfileId && getProfileById(storedProfileId)) {
      this.activeProfileId.set(storedProfileId)
    }

    effect(() => {
      window.localStorage.setItem(storageKey, this.activeProfileId())
    })
  }

  setActiveProfile(profileId: string) {
    const profile = getProfileById(profileId)

    if (profile) {
      this.activeProfileId.set(profile.id)
    }
  }
}
