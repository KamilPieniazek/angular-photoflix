import { Component, ElementRef, Input, OnDestroy, ViewChild } from '@angular/core'
import { RouterLink } from '@angular/router'

import { getTagLabel } from '../data/photo-catalog'
import { FavoritesService } from '../services/favorites.service'
import { PhotoItem, PhotoTag } from '../types/photo'

@Component({
  selector: 'app-photo-detail-hero',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="detail-hero">
      <a class="back-link" routerLink="/" aria-label="Back to home">Back</a>
      <div class="image-wrap">
        <img [src]="photo.imageUrl" [alt]="photo.title">
      </div>
      <div class="copy">
        <p class="eyebrow">PHOTO DETAIL</p>
        <h1>{{ photo.title }}</h1>
        <div class="meta">
          <span>97% match</span>
          <span>{{ photo.year }}</span>
          <span>HD</span>
          <span>{{ photo.location }}</span>
        </div>
        <p class="description">{{ photo.description }}</p>
        <div class="tag-list" aria-label="Photo tags">
          @for (tag of photo.tags; track tag) {
            <a [routerLink]="['/tag', tag]">{{ getTagLabel(tag) }}</a>
          }
        </div>
        <dl>
          <div>
            <dt>Photographer</dt>
            <dd>{{ photo.photographer }}</dd>
          </div>
          <div>
            <dt>Mood</dt>
            <dd>{{ photo.moodTags.join(' / ') }}</dd>
          </div>
        </dl>
        <div class="actions">
          <button type="button" class="play" (click)="openFullscreen()">View Fullscreen</button>
          <button
            type="button"
            class="secondary"
            [class.active]="isCurrentFavorite"
            (click)="favoritesService.toggleFavorite(photo.id)"
          >
            {{ isCurrentFavorite ? 'Remove Favorite' : 'Add to Favorites' }}
          </button>
        </div>
      </div>

      @if (isFullscreenOpen) {
        <div #fullscreenOverlay class="fullscreen-viewer" role="dialog" aria-modal="true">
          <button type="button" class="close-fullscreen" aria-label="Close fullscreen" (click)="closeFullscreen()">
            Close
          </button>
          <img [src]="photo.imageUrl" [alt]="photo.title">
          <div class="fullscreen-caption">
            <h2>{{ photo.title }}</h2>
            <p>{{ photo.location }} · {{ photo.year }}</p>
          </div>
        </div>
      }
    </section>
  `,
  styles: `
    .detail-hero {
      position: relative;
      display: grid;
      grid-template-columns: minmax(0, 1.25fr) minmax(360px, 0.75fr);
      min-height: 100vh;
      background: #050505;
    }

    .back-link {
      position: fixed;
      top: 22px;
      left: clamp(20px, 4vw, 58px);
      z-index: 20;
      display: inline-grid;
      place-items: center;
      min-width: 72px;
      min-height: 38px;
      border-radius: 4px;
      color: #fff;
      text-decoration: none;
      background: rgba(0, 0, 0, 0.54);
      backdrop-filter: blur(12px);
    }

    .image-wrap {
      position: relative;
      min-height: 100vh;
    }

    .image-wrap::after {
      position: absolute;
      inset: 0;
      content: "";
      background:
        linear-gradient(90deg, rgba(5, 5, 5, 0) 58%, #050505 100%),
        linear-gradient(0deg, #050505 0%, rgba(5, 5, 5, 0) 22%);
    }

    .image-wrap img {
      width: 100%;
      height: 100%;
      min-height: 100vh;
      object-fit: cover;
      display: block;
    }

    .copy {
      position: relative;
      z-index: 1;
      align-self: center;
      padding: 108px clamp(24px, 5vw, 72px) 72px 0;
    }

    .eyebrow {
      margin: 0 0 14px;
      color: #e50914;
      font-size: 14px;
      font-weight: 900;
    }

    h1 {
      margin: 0;
      font-size: clamp(46px, 6vw, 84px);
      line-height: 0.93;
      letter-spacing: 0;
    }

    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      margin: 24px 0 18px;
      color: rgba(255, 255, 255, 0.88);
      font-weight: 800;
    }

    .meta span:first-child {
      color: #46d369;
    }

    .description {
      margin: 0;
      max-width: 620px;
      color: rgba(255, 255, 255, 0.9);
      font-size: clamp(17px, 1.45vw, 21px);
      line-height: 1.45;
    }

    .tag-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 22px;
    }

    .tag-list a {
      border-radius: 4px;
      padding: 7px 10px;
      color: #fff;
      text-decoration: none;
      background: rgba(255, 255, 255, 0.12);
    }

    .tag-list a:hover {
      background: rgba(255, 255, 255, 0.2);
    }

    dl {
      display: grid;
      gap: 10px;
      margin: 28px 0 0;
    }

    dl div {
      display: grid;
      grid-template-columns: 132px minmax(0, 1fr);
      gap: 18px;
    }

    dt {
      color: #777;
    }

    dd {
      margin: 0;
      color: rgba(255, 255, 255, 0.88);
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 32px;
    }

    button {
      min-height: 48px;
      border: 0;
      border-radius: 4px;
      padding: 0 22px;
      font: inherit;
      font-weight: 800;
      cursor: pointer;
    }

    .play {
      color: #050505;
      background: #fff;
    }

    .secondary {
      color: #fff;
      background: rgba(109, 109, 110, 0.68);
    }

    .secondary.active {
      background: #e50914;
    }

    .fullscreen-viewer {
      position: fixed;
      inset: 0;
      z-index: 100;
      display: grid;
      place-items: center;
      width: 100vw;
      height: 100vh;
      padding: 64px clamp(14px, 3vw, 36px) 34px;
      background: #000;
    }

    .fullscreen-viewer:fullscreen {
      width: 100vw;
      height: 100vh;
    }

    .fullscreen-viewer img {
      width: 100%;
      height: 100%;
      max-height: calc(100vh - 120px);
      object-fit: contain;
    }

    .close-fullscreen {
      position: absolute;
      top: 18px;
      right: 18px;
      z-index: 2;
      min-height: 42px;
      color: #fff;
      background: rgba(255, 255, 255, 0.14);
    }

    .close-fullscreen:hover {
      background: rgba(255, 255, 255, 0.24);
    }

    .fullscreen-caption {
      position: absolute;
      left: clamp(16px, 3vw, 36px);
      bottom: 22px;
      display: grid;
      gap: 4px;
    }

    .fullscreen-caption h2,
    .fullscreen-caption p {
      margin: 0;
    }

    .fullscreen-caption h2 {
      font-size: clamp(20px, 2.5vw, 34px);
      line-height: 1.05;
    }

    .fullscreen-caption p {
      color: rgba(255, 255, 255, 0.72);
    }

    @media (max-width: 980px) {
      .detail-hero {
        display: block;
        min-height: auto;
      }

      .image-wrap,
      .image-wrap img {
        min-height: 58vh;
      }

      .image-wrap::after {
        background: linear-gradient(0deg, #050505 0%, rgba(5, 5, 5, 0.08) 55%, rgba(5, 5, 5, 0.28) 100%);
      }

      .copy {
        margin-top: -14vh;
        padding: 0 clamp(20px, 4vw, 58px) 56px;
      }
    }

    @media (max-width: 560px) {
      dl div {
        grid-template-columns: 1fr;
        gap: 3px;
      }
    }
  `,
})
export class PhotoDetailHeroComponent implements OnDestroy {
  @Input({ required: true }) photo!: PhotoItem
  @ViewChild('fullscreenOverlay') fullscreenOverlay?: ElementRef<HTMLDivElement>

  isFullscreenOpen = false

  constructor(readonly favoritesService: FavoritesService) {
    document.addEventListener('fullscreenchange', this.syncFullscreenState)
  }

  get isCurrentFavorite() {
    return this.favoritesService.isFavorite(this.photo.id)
  }

  getTagLabel(tag: PhotoTag) {
    return getTagLabel(tag)
  }

  async openFullscreen() {
    this.isFullscreenOpen = true

    window.setTimeout(async () => {
      const target = this.fullscreenOverlay?.nativeElement

      if (!target?.requestFullscreen) {
        return
      }

      try {
        await target.requestFullscreen()
      } catch {
        this.isFullscreenOpen = true
      }
    })
  }

  async closeFullscreen() {
    if (document.fullscreenElement) {
      await document.exitFullscreen()
    }

    this.isFullscreenOpen = false
  }

  ngOnDestroy() {
    document.removeEventListener('fullscreenchange', this.syncFullscreenState)
  }

  private readonly syncFullscreenState = () => {
    if (!document.fullscreenElement) {
      this.isFullscreenOpen = false
    }
  }
}
