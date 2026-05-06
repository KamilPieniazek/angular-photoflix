import { Component } from '@angular/core'

import { AppFooterComponent } from '../components/app-footer.component'
import { AppTopBarComponent } from '../components/app-top-bar.component'
import { HeroFeatureComponent } from '../components/hero-feature.component'
import { PhotoRowComponent } from '../components/photo-row.component'
import { allPhotos, featuredPhoto, photoRows } from '../data/photo-catalog'
import { PhotoItem, PhotoRow } from '../types/photo'

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [AppTopBarComponent, HeroFeatureComponent, PhotoRowComponent, AppFooterComponent],
  template: `
    <main class="page-shell">
      <app-top-bar />
      <app-hero-feature [feature]="featuredPhoto" />
      <section class="content" aria-label="Photo rows">
        @for (row of expandedPhotoRows; track row.id) {
          <app-photo-row [row]="row" />
        }
      </section>
      <app-footer />
    </main>
  `,
  styles: `
    .page-shell {
      min-height: 100vh;
      background:
        linear-gradient(180deg, rgba(5, 5, 5, 0) 58vh, #050505 74vh),
        #050505;
    }

    .content {
      position: relative;
      z-index: 5;
      margin-top: -8vh;
      padding: 0 0 24px clamp(20px, 4vw, 58px);
    }

    @media (max-width: 860px) {
      .content {
        margin-top: -4vh;
      }
    }
  `,
})
export class HomePageComponent {
  readonly featuredPhoto = featuredPhoto
  readonly expandedPhotoRows = photoRows.map((row) => ({
    ...row,
    items: this.buildSliderItems(row),
  }))

  private buildSliderItems(row: PhotoRow): readonly PhotoItem[] {
    const existingPhotoIds = new Set(row.items.map((item) => item.id))
    const extraPhotos = allPhotos.filter((photo) => !existingPhotoIds.has(photo.id)).slice(0, 12)

    return [...row.items, ...extraPhotos]
  }
}
