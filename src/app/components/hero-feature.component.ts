import { Component, Input } from '@angular/core'
import { RouterLink } from '@angular/router'

import { FavoritesService } from '../services/favorites.service'
import { FeaturedPhoto } from '../types/photo'

@Component({
  selector: 'app-hero-feature',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero" [style.background-image]="'url(' + feature.imageUrl + ')'">
      <div class="copy">
        <p class="series-label">{{ feature.label }}</p>
        <h1>{{ feature.title }}</h1>
        <div class="meta">
          <span>{{ feature.match }}</span>
          <span>{{ feature.year }}</span>
          <span>{{ feature.quality }}</span>
        </div>
        <p>{{ feature.description }}</p>
        <div class="cta-row">
          <a class="play" [routerLink]="['/photos', feature.id]">Play</a>
          <button
            type="button"
            class="more"
            [class.active]="favoritesService.isFavorite(feature.id)"
            (click)="favoritesService.toggleFavorite(feature.id)"
          >
            Add to my list
          </button>
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero {
      position: relative;
      min-height: 78vh;
      padding: 24vh clamp(20px, 4vw, 58px) 15vh;
      background-position: center;
      background-size: cover;
    }

    .hero::before {
      position: absolute;
      inset: 0;
      content: "";
      background:
        linear-gradient(90deg, rgba(0, 0, 0, 0.84), rgba(0, 0, 0, 0.42) 40%, rgba(0, 0, 0, 0.08) 72%),
        linear-gradient(0deg, #050505 0%, rgba(5, 5, 5, 0) 32%);
    }

    .copy {
      position: relative;
      z-index: 1;
      width: min(650px, 90vw);
    }

    .series-label {
      margin: 0 0 12px;
      color: #d6d6d6;
      font-size: 15px;
      font-weight: 800;
      letter-spacing: 0;
    }

    h1 {
      margin: 0;
      max-width: 11ch;
      font-size: clamp(58px, 8vw, 112px);
      line-height: 0.88;
      letter-spacing: 0;
      text-shadow: 0 5px 25px rgba(0, 0, 0, 0.52);
    }

    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      margin: 24px 0 14px;
      color: rgba(255, 255, 255, 0.9);
      font-size: 16px;
      font-weight: 700;
    }

    .meta span:first-child {
      color: #46d369;
    }

    .copy > p:last-of-type {
      max-width: 580px;
      margin: 0;
      color: rgba(255, 255, 255, 0.92);
      font-size: clamp(16px, 1.45vw, 21px);
      line-height: 1.38;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.7);
    }

    .cta-row {
      display: flex;
      gap: 12px;
      margin-top: 28px;
    }

    .cta-row a,
    .cta-row button {
      display: inline-grid;
      place-items: center;
      min-width: 132px;
      min-height: 48px;
      border: 0;
      border-radius: 4px;
      padding: 0 24px;
      font: inherit;
      font-size: 18px;
      font-weight: 800;
      cursor: pointer;
      text-decoration: none;
    }

    .play {
      color: #050505;
      background: #fff;
    }

    .play:hover {
      background: rgba(255, 255, 255, 0.78);
    }

    .more {
      color: #fff;
      background: rgba(109, 109, 110, 0.7);
    }

    .more:hover {
      background: rgba(109, 109, 110, 0.46);
    }

    .more.active {
      background: #e50914;
    }

    @media (max-width: 860px) {
      .hero {
        min-height: 70vh;
        padding-top: 19vh;
      }

      h1 {
        font-size: clamp(44px, 15vw, 74px);
      }

      .copy > p:last-of-type {
        max-width: 92vw;
      }

      .cta-row a,
      .cta-row button {
        min-width: 112px;
        min-height: 44px;
        font-size: 16px;
      }
    }

    @media (max-width: 520px) {
      .hero {
        min-height: 66vh;
      }

      .series-label,
      .meta {
        font-size: 13px;
      }

      .copy > p:last-of-type {
        font-size: 15px;
      }
    }
  `,
})
export class HeroFeatureComponent {
  @Input({ required: true }) feature!: FeaturedPhoto

  constructor(readonly favoritesService: FavoritesService) {}
}
