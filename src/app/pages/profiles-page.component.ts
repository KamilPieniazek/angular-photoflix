import { Component } from '@angular/core'

import { AppFooterComponent } from '../components/app-footer.component'
import { AppTopBarComponent } from '../components/app-top-bar.component'
import { ProfileCardComponent } from '../components/profile-card.component'
import { profiles } from '../data/profiles'

@Component({
  selector: 'app-profiles-page',
  standalone: true,
  imports: [AppTopBarComponent, ProfileCardComponent, AppFooterComponent],
  template: `
    <main class="profiles-page">
      <app-top-bar />
      <section class="hero">
        <p>Choose profile</p>
        <h1>Who's browsing?</h1>
      </section>
      <section class="profile-grid" aria-label="Profiles">
        @for (profile of profiles; track profile.id) {
          <app-profile-card [profile]="profile" />
        }
      </section>
      <app-footer />
    </main>
  `,
  styles: `
    .profiles-page {
      min-height: 100vh;
      background: #050505;
    }

    .hero {
      padding: 132px clamp(20px, 4vw, 58px) 34px;
      background:
        linear-gradient(180deg, rgba(0, 0, 0, 0.28), #050505 90%),
        radial-gradient(circle at 22% 0%, rgba(229, 9, 20, 0.22), rgba(5, 5, 5, 0) 36%);
    }

    .hero p {
      margin: 0 0 10px;
      color: #e50914;
      font-size: 14px;
      font-weight: 900;
    }

    h1 {
      margin: 0;
      font-size: clamp(44px, 7vw, 92px);
      line-height: 0.95;
      letter-spacing: 0;
    }

    .profile-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 14px;
      padding: 0 clamp(20px, 4vw, 58px) 58px;
    }

    @media (max-width: 980px) {
      .profile-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ProfilesPageComponent {
  readonly profiles = profiles
}
