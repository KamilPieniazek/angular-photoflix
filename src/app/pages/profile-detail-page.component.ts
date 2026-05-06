import { Component } from '@angular/core'
import { ActivatedRoute, Router } from '@angular/router'

import { AppFooterComponent } from '../components/app-footer.component'
import { AppTopBarComponent } from '../components/app-top-bar.component'
import { PhotoTileComponent } from '../components/photo-tile.component'
import { ProfileAvatarComponent } from '../components/profile-avatar.component'
import { allPhotos } from '../data/photo-catalog'
import { getProfileById } from '../data/profiles'
import { ActiveProfileService } from '../services/active-profile.service'
import { FavoritesService } from '../services/favorites.service'
import { PhotoItem } from '../types/photo'
import { UserProfile } from '../types/profile'

@Component({
  selector: 'app-profile-detail-page',
  standalone: true,
  imports: [AppTopBarComponent, ProfileAvatarComponent, PhotoTileComponent, AppFooterComponent],
  template: `
    @if (profile) {
      <main class="profile-page">
        <app-top-bar />
        <section class="profile-hero" [style.--accent]="profile.accentColor">
          <app-profile-avatar [profile]="profile" size="large" />
          <div>
            <p>Profile preview</p>
            <h1>{{ profile.name }}</h1>
            <span>{{ profile.stats.favoriteCategory }} fan</span>
            <button type="button" [disabled]="isActive" (click)="selectProfile()">
              {{ isActive ? 'Current Profile' : 'Use This Profile' }}
            </button>
          </div>
        </section>
        <section class="profile-body">
          <article>
            <h2>About</h2>
            <p>{{ profile.description }}</p>
          </article>
          <article>
            <h2>Preferred tags</h2>
            <div class="chips">
              @for (tag of profile.preferredTags; track tag) {
                <span>{{ tag }}</span>
              }
            </div>
          </article>
          <article class="stats">
            <h2>Activity</h2>
            <dl>
              <div>
                <dt>Viewed</dt>
                <dd>{{ profile.stats.photosViewed }}</dd>
              </div>
              <div>
                <dt>Favorites</dt>
                <dd>{{ favoritePhotos.length }}</dd>
              </div>
              <div>
                <dt>Favorite</dt>
                <dd>{{ profile.stats.favoriteCategory }}</dd>
              </div>
            </dl>
          </article>
        </section>
        <section class="favorites" aria-labelledby="favorites-heading">
          <div class="favorites-heading">
            <h2 id="favorites-heading">Favorites</h2>
            <span>{{ favoritePhotos.length }} photos</span>
          </div>
          @if (favoritePhotos.length) {
            <div class="favorite-grid">
              @for (photo of favoritePhotos; track photo.id) {
                <app-photo-tile [item]="photo" />
              }
            </div>
          } @else {
            <p class="empty-state">
              No favorites yet for {{ profile.name }}. Add photos with the + button on any image.
            </p>
          }
        </section>
        <app-footer />
      </main>
    }
  `,
  styles: `
    .profile-page {
      min-height: 100vh;
      background: #050505;
    }

    .profile-hero {
      display: flex;
      align-items: center;
      gap: clamp(22px, 4vw, 48px);
      padding: 132px clamp(20px, 4vw, 58px) 46px;
      background:
        linear-gradient(180deg, rgba(0, 0, 0, 0.18), #050505 92%),
        radial-gradient(circle at 18% 10%, color-mix(in srgb, var(--accent), transparent 60%), rgba(5, 5, 5, 0) 36%);
    }

    .profile-hero p {
      margin: 0 0 10px;
      color: var(--accent);
      font-size: 14px;
      font-weight: 900;
    }

    h1 {
      margin: 0;
      font-size: clamp(52px, 8vw, 112px);
      line-height: 0.9;
      letter-spacing: 0;
    }

    .profile-hero span {
      display: block;
      margin-top: 16px;
      color: rgba(255, 255, 255, 0.72);
      font-weight: 800;
    }

    .profile-hero button {
      min-height: 46px;
      border: 0;
      border-radius: 4px;
      margin-top: 24px;
      padding: 0 18px;
      color: #050505;
      background: #fff;
      cursor: pointer;
      font: inherit;
      font-weight: 900;
    }

    .profile-hero button:disabled {
      color: rgba(255, 255, 255, 0.68);
      background: rgba(255, 255, 255, 0.12);
      cursor: default;
    }

    .profile-body {
      display: grid;
      grid-template-columns: minmax(0, 1.2fr) minmax(230px, 0.8fr) minmax(260px, 0.8fr);
      gap: 14px;
      padding: 0 clamp(20px, 4vw, 58px) 34px;
    }

    article {
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      padding: 24px;
      background: rgba(255, 255, 255, 0.055);
    }

    h2 {
      margin: 0 0 12px;
      font-size: 18px;
      letter-spacing: 0;
    }

    article p {
      margin: 0;
      color: rgba(255, 255, 255, 0.68);
      line-height: 1.5;
    }

    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .chips span {
      border-radius: 4px;
      padding: 8px 10px;
      color: #fff;
      font-size: 13px;
      font-weight: 800;
      background: rgba(255, 255, 255, 0.1);
    }

    dl {
      display: grid;
      gap: 12px;
      margin: 0;
    }

    dl div {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 18px;
    }

    dt {
      color: rgba(255, 255, 255, 0.56);
    }

    dd {
      margin: 0;
      color: #fff;
      font-weight: 900;
    }

    .favorites {
      padding: 0 clamp(20px, 4vw, 58px) 58px;
    }

    .favorites-heading {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 14px;
    }

    .favorites-heading h2 {
      margin: 0;
      font-size: clamp(22px, 2.4vw, 32px);
    }

    .favorites-heading span {
      color: #46d369;
      font-weight: 900;
    }

    .favorite-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 12px;
    }

    .empty-state {
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      margin: 0;
      padding: 24px;
      color: rgba(255, 255, 255, 0.66);
      background: rgba(255, 255, 255, 0.055);
    }

    @media (max-width: 980px) {
      .profile-hero {
        align-items: flex-start;
        flex-direction: column;
      }

      .profile-body {
        grid-template-columns: 1fr;
      }

      .favorite-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 560px) {
      .favorite-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ProfileDetailPageComponent {
  profile?: UserProfile

  constructor(
    route: ActivatedRoute,
    router: Router,
    private readonly activeProfileService: ActiveProfileService,
    private readonly favoritesService: FavoritesService,
  ) {
    this.profile = getProfileById(String(route.snapshot.paramMap.get('id')))

    if (!this.profile) {
      router.navigateByUrl('/profiles')
    }
  }

  get isActive() {
    return this.profile?.id === this.activeProfileService.activeProfileId()
  }

  get favoritePhotos(): readonly PhotoItem[] {
    if (!this.profile) {
      return []
    }

    const favoriteIds = this.favoritesService.getFavoriteIds(this.profile.id)

    return allPhotos.filter((photo) => favoriteIds.includes(photo.id))
  }

  selectProfile() {
    if (this.profile) {
      this.activeProfileService.setActiveProfile(this.profile.id)
    }
  }
}
