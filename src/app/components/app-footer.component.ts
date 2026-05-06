import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'

import { tagDefinitions } from '../data/photo-catalog'

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="footer-inner">
        <section class="brand-block" aria-label="PhotoFlix">
          <a class="brand" routerLink="/">PHOTOFLIX</a>
          <p>
            Curated cinematic photography for slow browsing, quick discovery, and collecting frames worth coming back
            to.
          </p>
        </section>

        <nav class="link-grid" aria-label="Footer navigation">
          <div>
            <h2>Browse</h2>
            @for (tag of tagDefinitions; track tag.id) {
              <a [routerLink]="['/tag', tag.id]">{{ tag.label }}</a>
            }
          </div>
          <div>
            <h2>PhotoFlix</h2>
            <a routerLink="/">Home</a>
            <a href="#">My List</a>
            <a href="#">New & Popular</a>
            <a href="#">Account</a>
          </div>
          <div>
            <h2>Support</h2>
            <a href="#">Help Center</a>
            <a href="#">Devices</a>
            <a href="#">Terms of Use</a>
            <a href="#">Privacy</a>
          </div>
        </nav>

        <div class="footer-bottom">
          <p>© {{ currentYear }} PhotoFlix Gallery</p>
          <p>Images are curated for demo browsing.</p>
        </div>
      </div>
    </footer>
  `,
  styles: `
    .footer {
      background:
        linear-gradient(180deg, rgba(5, 5, 5, 0), #050505 30%),
        #050505;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }

    .footer-inner {
      display: grid;
      grid-template-columns: minmax(230px, 0.9fr) minmax(0, 1.6fr);
      gap: clamp(34px, 6vw, 92px);
      padding: 46px clamp(20px, 4vw, 58px) 38px;
    }

    .brand {
      display: inline-block;
      color: #e50914;
      font-size: clamp(24px, 2.4vw, 36px);
      font-weight: 950;
      letter-spacing: 0;
      text-decoration: none;
    }

    .brand-block p {
      max-width: 430px;
      margin: 16px 0 0;
      color: rgba(255, 255, 255, 0.64);
      font-size: 14px;
      line-height: 1.55;
    }

    .link-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: clamp(22px, 4vw, 54px);
    }

    .link-grid div {
      display: grid;
      align-content: start;
      gap: 10px;
    }

    h2 {
      margin: 0 0 4px;
      color: rgba(255, 255, 255, 0.86);
      font-size: 14px;
      letter-spacing: 0;
    }

    a {
      color: rgba(255, 255, 255, 0.56);
      font-size: 13px;
      line-height: 1.3;
      text-decoration: none;
    }

    a:hover {
      color: #fff;
      text-decoration: underline;
    }

    .footer-bottom {
      grid-column: 1 / -1;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 12px 24px;
      padding-top: 28px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }

    .footer-bottom p {
      margin: 0;
      color: rgba(255, 255, 255, 0.42);
      font-size: 12px;
    }

    @media (max-width: 820px) {
      .footer-inner {
        grid-template-columns: 1fr;
      }

      .link-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 520px) {
      .link-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class AppFooterComponent {
  readonly currentYear = new Date().getFullYear()
  readonly tagDefinitions = tagDefinitions
}
