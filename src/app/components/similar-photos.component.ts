import { Component, Input } from '@angular/core'

import { PhotoItem } from '../types/photo'
import { PhotoTileComponent } from './photo-tile.component'

@Component({
  selector: 'app-similar-photos',
  standalone: true,
  imports: [PhotoTileComponent],
  template: `
    <section class="similar" aria-labelledby="similar-heading">
      <h2 id="similar-heading">More Like This</h2>
      <div class="grid">
        @for (photo of photos; track photo.id) {
          <app-photo-tile [item]="photo" />
        }
      </div>
    </section>
  `,
  styles: `
    .similar {
      padding: 0 clamp(20px, 4vw, 58px) 72px;
      background: #050505;
    }

    h2 {
      margin: 0 0 14px;
      font-size: clamp(22px, 2.4vw, 32px);
      line-height: 1.1;
      letter-spacing: 0;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
    }

    @media (max-width: 860px) {
      .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 560px) {
      .grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class SimilarPhotosComponent {
  @Input({ required: true }) photos: readonly PhotoItem[] = []
}
