import { Component } from '@angular/core'
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router'

import { AppFooterComponent } from '../components/app-footer.component'
import { AppTopBarComponent } from '../components/app-top-bar.component'
import { PhotoTileComponent } from '../components/photo-tile.component'
import { getPhotosByTag, getTagDefinition, tagDefinitions } from '../data/photo-catalog'
import { TagDefinition } from '../types/photo'

@Component({
  selector: 'app-tag-page',
  standalone: true,
  imports: [AppTopBarComponent, RouterLink, RouterLinkActive, PhotoTileComponent, AppFooterComponent],
  template: `
    @if (tagDefinition) {
      <main class="tag-page">
        <app-top-bar />
        <section class="header">
          <p>Browse by tag</p>
          <h1>{{ tagDefinition.label }}</h1>
          <span>{{ filteredPhotos.length }} photos</span>
          <p class="description">{{ tagDefinition.description }}</p>
          <nav class="filters" aria-label="Photo filters">
            @for (tag of tagDefinitions; track tag.id) {
              <a [routerLink]="['/tag', tag.id]" routerLinkActive="router-link-active">{{ tag.label }}</a>
            }
          </nav>
        </section>
        <section class="grid" [attr.aria-label]="tagDefinition.label + ' photos'">
          @for (photo of filteredPhotos; track photo.id) {
            <app-photo-tile [item]="photo" />
          }
        </section>
        <app-footer />
      </main>
    }
  `,
  styles: `
    .tag-page {
      min-height: 100vh;
      background: #050505;
    }

    .header {
      padding: 128px clamp(20px, 4vw, 58px) 28px;
      background:
        linear-gradient(180deg, rgba(0, 0, 0, 0.44), #050505 84%),
        radial-gradient(circle at 20% 0%, rgba(229, 9, 20, 0.24), rgba(5, 5, 5, 0) 34%);
    }

    .header > p:first-child {
      margin: 0 0 10px;
      color: #e50914;
      font-size: 14px;
      font-weight: 900;
    }

    h1 {
      margin: 0;
      font-size: clamp(44px, 7vw, 88px);
      line-height: 0.95;
      letter-spacing: 0;
    }

    .header span {
      display: inline-block;
      margin-top: 16px;
      color: #46d369;
      font-weight: 800;
    }

    .description {
      max-width: 680px;
      margin: 14px 0 0;
      color: rgba(255, 255, 255, 0.82);
      font-size: clamp(16px, 1.5vw, 21px);
      line-height: 1.42;
    }

    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 30px;
    }

    .filters a {
      border-radius: 4px;
      padding: 10px 14px;
      color: #fff;
      font-weight: 800;
      text-decoration: none;
      background: rgba(255, 255, 255, 0.1);
    }

    .filters a:hover,
    .filters a.router-link-active {
      background: #fff;
      color: #050505;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 12px;
      padding: 0 clamp(20px, 4vw, 58px) 56px;
    }

    @media (max-width: 1100px) {
      .grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    @media (max-width: 760px) {
      .header {
        padding-top: 150px;
      }

      .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 520px) {
      .grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class TagPageComponent {
  readonly tagDefinitions = tagDefinitions
  tagDefinition?: TagDefinition
  filteredPhotos = getPhotosByTag('')

  constructor(
    route: ActivatedRoute,
    router: Router,
  ) {
    const selectedTag = String(route.snapshot.paramMap.get('tag')).toLowerCase()
    this.tagDefinition = getTagDefinition(selectedTag)
    this.filteredPhotos = getPhotosByTag(selectedTag)

    if (!this.tagDefinition) {
      router.navigateByUrl('/')
    }
  }
}
