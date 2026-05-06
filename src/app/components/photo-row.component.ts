import { Component, ElementRef, HostListener, Input, ViewChild, afterNextRender } from '@angular/core'

import { PhotoRow } from '../types/photo'
import { PhotoTileComponent } from './photo-tile.component'

@Component({
  selector: 'app-photo-row',
  standalone: true,
  imports: [PhotoTileComponent],
  template: `
    <section class="row" [attr.aria-labelledby]="row.id + '-heading'">
      <div class="heading">
        <h2 [id]="row.id + '-heading'">{{ row.title }}</h2>
        <div class="controls" aria-label="Slider controls">
          <button type="button" aria-label="Previous photos" [disabled]="!canScrollPrev" (click)="scrollRail('prev')">
            <
          </button>
          <button type="button" aria-label="Next photos" [disabled]="!canScrollNext" (click)="scrollRail('next')">
            >
          </button>
        </div>
      </div>
      <div class="rail-wrap">
        <button
          type="button"
          class="edge-control previous"
          aria-label="Previous photos"
          [disabled]="!canScrollPrev"
          (click)="scrollRail('prev')"
        >
          <
        </button>
        <div #rail class="rail" tabindex="0" (scroll)="updateScrollState()">
          @for (item of row.items; track item.id) {
            <app-photo-tile [item]="item" />
          }
        </div>
        <button
          type="button"
          class="edge-control next"
          aria-label="Next photos"
          [disabled]="!canScrollNext"
          (click)="scrollRail('next')"
        >
          >
        </button>
      </div>
    </section>
  `,
  styles: `
    .row {
      margin-bottom: 34px;
    }

    .heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-right: clamp(20px, 4vw, 58px);
    }

    h2 {
      margin: 0 0 10px;
      font-size: clamp(19px, 2vw, 27px);
      line-height: 1.15;
      letter-spacing: 0;
    }

    .controls {
      display: flex;
      gap: 6px;
    }

    button {
      display: grid;
      place-items: center;
      border: 0;
      color: rgba(255, 255, 255, 0.86);
      background: transparent;
      cursor: pointer;
      font: inherit;
      font-weight: 900;
    }

    button:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.16);
    }

    button:disabled {
      cursor: default;
      opacity: 0.22;
    }

    .controls button {
      width: 34px;
      height: 34px;
      border-radius: 50%;
    }

    .rail-wrap {
      position: relative;
    }

    .rail {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: minmax(210px, 19vw);
      gap: 8px;
      padding: 3px clamp(20px, 4vw, 58px) 44px 0;
      overflow-x: auto;
      overscroll-behavior-inline: contain;
      scroll-behavior: smooth;
      scrollbar-width: none;
      scroll-snap-type: x mandatory;
    }

    .rail:focus-visible {
      outline: 2px solid rgba(255, 255, 255, 0.74);
      outline-offset: 6px;
    }

    .rail::-webkit-scrollbar {
      display: none;
    }

    .edge-control {
      position: absolute;
      top: 3px;
      bottom: 44px;
      z-index: 12;
      width: clamp(42px, 4vw, 64px);
      min-height: 0;
      border-radius: 0;
      font-size: 34px;
      background: rgba(0, 0, 0, 0.46);
      backdrop-filter: blur(3px);
      opacity: 0;
      transition: opacity 160ms ease, background 160ms ease;
    }

    .rail-wrap:hover .edge-control:not(:disabled),
    .edge-control:focus-visible:not(:disabled) {
      opacity: 1;
    }

    .edge-control:hover:not(:disabled) {
      background: rgba(0, 0, 0, 0.68);
    }

    .previous {
      left: calc(clamp(20px, 4vw, 58px) * -1);
    }

    .next {
      right: 0;
    }

    @media (max-width: 860px) {
      .rail {
        grid-auto-columns: minmax(168px, 58vw);
        scroll-snap-type: x proximity;
      }

      .edge-control {
        display: none;
      }
    }
  `,
})
export class PhotoRowComponent {
  @Input({ required: true }) row!: PhotoRow
  @ViewChild('rail') rail?: ElementRef<HTMLElement>

  canScrollPrev = false
  canScrollNext = false

  constructor() {
    afterNextRender(() => this.refreshAfterRender())
  }

  @HostListener('window:resize')
  updateScrollState() {
    const element = this.rail?.nativeElement

    if (!element) {
      this.canScrollPrev = false
      this.canScrollNext = false
      return
    }

    const maxScrollLeft = element.scrollWidth - element.clientWidth

    this.canScrollPrev = element.scrollLeft > 4
    this.canScrollNext = maxScrollLeft > 4 && element.scrollLeft < maxScrollLeft - 4
  }

  scrollRail(direction: 'prev' | 'next') {
    const element = this.rail?.nativeElement

    if (!element) {
      return
    }

    const distance = Math.max(element.clientWidth * 0.86, 320)

    element.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    })

    window.setTimeout(() => this.updateScrollState(), 260)
  }

  private refreshAfterRender() {
    window.requestAnimationFrame(() => this.updateScrollState())
  }
}
