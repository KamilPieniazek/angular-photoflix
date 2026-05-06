import { Component, Input } from '@angular/core'
import { RouterLink } from '@angular/router'

import { getTagLabel } from '../data/photo-catalog'
import { FavoritesService } from '../services/favorites.service'
import { PhotoItem } from '../types/photo'

@Component({
  selector: 'app-photo-tile',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article class="tile">
      <a class="tile-link" [routerLink]="['/photos', item.id]" [attr.aria-label]="'Open ' + item.title">
        <img [src]="item.imageUrl" [alt]="item.title" loading="lazy">
        <div class="overlay">
          <div class="actions" aria-hidden="true">
            <span>></span>
            <span>i</span>
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ tagLabels }}</p>
        </div>
      </a>
      <button
        type="button"
        class="favorite"
        [class.active]="isCurrentFavorite"
        [attr.aria-label]="favoriteLabel"
        (click)="favoritesService.toggleFavorite(item.id)"
      >
        {{ isCurrentFavorite ? '✓' : '+' }}
      </button>
    </article>
  `,
  styles: `
    .tile {
      position: relative;
      aspect-ratio: 16 / 9;
      border-radius: 4px;
      overflow: hidden;
      background: #1c1c1c;
      box-shadow: 0 18px 34px rgba(0, 0, 0, 0);
      scroll-snap-align: start;
      transform-origin: center left;
      transition: transform 180ms ease, box-shadow 180ms ease, z-index 180ms ease;
    }

    .tile:hover,
    .tile:focus-within {
      z-index: 10;
      transform: scale(1.18);
      box-shadow: 0 18px 34px rgba(0, 0, 0, 0.5);
    }

    .tile-link {
      display: block;
      width: 100%;
      height: 100%;
      color: #fff;
      text-decoration: none;
    }

    .tile-link:focus-visible {
      outline: none;
    }

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .overlay {
      position: absolute;
      inset: auto 0 0;
      display: grid;
      gap: 8px;
      min-height: 62%;
      padding: 14px;
      background: linear-gradient(180deg, rgba(20, 20, 20, 0), rgba(20, 20, 20, 0.98) 54%);
      opacity: 0;
      transform: translateY(16px);
      transition: opacity 160ms ease, transform 160ms ease;
    }

    .tile:hover .overlay,
    .tile:focus-visible .overlay {
      opacity: 1;
      transform: translateY(0);
    }

    .actions {
      display: flex;
      gap: 8px;
      align-self: end;
    }

    .actions span {
      display: grid;
      place-items: center;
      width: 30px;
      height: 30px;
      border: 1px solid rgba(255, 255, 255, 0.62);
      border-radius: 50%;
      color: #fff;
      background: rgba(20, 20, 20, 0.76);
      font-weight: 800;
    }

    .favorite {
      position: absolute;
      top: 9px;
      right: 9px;
      z-index: 3;
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
      border: 1px solid rgba(255, 255, 255, 0.68);
      border-radius: 50%;
      color: #fff;
      background: rgba(20, 20, 20, 0.78);
      cursor: pointer;
      font: inherit;
      font-weight: 900;
      opacity: 0;
      transition: opacity 160ms ease, background 160ms ease;
    }

    .tile:hover .favorite,
    .tile:focus-within .favorite,
    .favorite.active {
      opacity: 1;
    }

    .favorite:hover,
    .favorite.active {
      background: #e50914;
    }

    h3 {
      margin: 0;
      font-size: 15px;
      line-height: 1.15;
      letter-spacing: 0;
    }

    p {
      margin: 0;
      color: #b6b6b6;
      font-size: 12px;
      line-height: 1.25;
    }

    @media (max-width: 860px) {
      .tile:hover,
      .tile:focus-within {
        transform: scale(1.04);
      }

      .favorite {
        opacity: 1;
      }
    }
  `,
})
export class PhotoTileComponent {
  @Input({ required: true }) item!: PhotoItem

  constructor(readonly favoritesService: FavoritesService) {}

  get isCurrentFavorite() {
    return this.favoritesService.isFavorite(this.item.id)
  }

  get favoriteLabel() {
    return this.isCurrentFavorite
      ? `Remove ${this.item.title} from favorites`
      : `Add ${this.item.title} to favorites`
  }

  get tagLabels() {
    return this.item.tags.map(getTagLabel).join(' ')
  }
}
