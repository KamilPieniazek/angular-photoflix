import { Component } from '@angular/core'
import { ActivatedRoute, Router } from '@angular/router'

import { AppFooterComponent } from '../components/app-footer.component'
import { PhotoDetailHeroComponent } from '../components/photo-detail-hero.component'
import { SimilarPhotosComponent } from '../components/similar-photos.component'
import { getPhotoById, getSimilarPhotos } from '../data/photo-catalog'
import { PhotoItem } from '../types/photo'

@Component({
  selector: 'app-photo-detail-page',
  standalone: true,
  imports: [PhotoDetailHeroComponent, SimilarPhotosComponent, AppFooterComponent],
  template: `
    @if (photo) {
      <main>
        <app-photo-detail-hero [photo]="photo" />
        <app-similar-photos [photos]="getSimilarPhotos(photo)" />
        <app-footer />
      </main>
    }
  `,
})
export class PhotoDetailPageComponent {
  readonly photo?: PhotoItem

  constructor(
    route: ActivatedRoute,
    router: Router,
  ) {
    this.photo = getPhotoById(String(route.snapshot.paramMap.get('id')))

    if (!this.photo) {
      router.navigateByUrl('/')
    }
  }

  getSimilarPhotos = getSimilarPhotos
}
