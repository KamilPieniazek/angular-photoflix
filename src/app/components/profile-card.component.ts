import { Component, Input } from '@angular/core'
import { RouterLink } from '@angular/router'

import { ActiveProfileService } from '../services/active-profile.service'
import { UserProfile } from '../types/profile'
import { ProfileAvatarComponent } from './profile-avatar.component'

@Component({
  selector: 'app-profile-card',
  standalone: true,
  imports: [RouterLink, ProfileAvatarComponent],
  template: `
    <article class="profile-card" [class.active]="isActive">
      <a class="preview-link" [routerLink]="['/profiles', profile.id]">
        <app-profile-avatar [profile]="profile" size="large" />
        <div>
          <h2>{{ profile.name }}</h2>
          <p>{{ profile.description }}</p>
          <span>{{ profile.stats.favoriteCategory }}</span>
        </div>
      </a>
      <div class="card-actions">
        <a class="view-link" [routerLink]="['/profiles', profile.id]">View Profile</a>
        <button type="button" [disabled]="isActive" (click)="selectProfile()">
          {{ isActive ? 'Current Profile' : 'Use Profile' }}
        </button>
      </div>
    </article>
  `,
  styles: `
    .profile-card {
      display: grid;
      gap: 16px;
      min-height: 224px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      padding: clamp(18px, 3vw, 28px);
      background: rgba(255, 255, 255, 0.055);
      transition: transform 160ms ease, background 160ms ease, border-color 160ms ease;
    }

    .profile-card:hover,
    .profile-card:focus-within {
      transform: translateY(-4px);
      border-color: rgba(255, 255, 255, 0.28);
      background: rgba(255, 255, 255, 0.095);
    }

    .profile-card.active {
      border-color: rgba(70, 211, 105, 0.7);
    }

    .preview-link {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: center;
      gap: 22px;
      color: #fff;
      text-decoration: none;
    }

    h2 {
      margin: 0;
      font-size: clamp(26px, 3vw, 42px);
      line-height: 1;
      letter-spacing: 0;
    }

    p {
      margin: 12px 0 14px;
      color: rgba(255, 255, 255, 0.68);
      line-height: 1.45;
    }

    span {
      color: #46d369;
      font-size: 13px;
      font-weight: 900;
    }

    .card-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .view-link,
    button {
      display: inline-grid;
      place-items: center;
      justify-self: start;
      min-height: 40px;
      border: 0;
      border-radius: 4px;
      padding: 0 14px;
      text-decoration: none;
      font: inherit;
      font-weight: 900;
    }

    .view-link {
      color: #fff;
      background: rgba(255, 255, 255, 0.12);
    }

    .view-link:hover {
      background: rgba(255, 255, 255, 0.2);
    }

    button {
      color: #050505;
      background: #fff;
      cursor: pointer;
    }

    button:disabled {
      color: rgba(255, 255, 255, 0.68);
      background: rgba(255, 255, 255, 0.12);
      cursor: default;
    }

    @media (max-width: 560px) {
      .preview-link {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ProfileCardComponent {
  @Input({ required: true }) profile!: UserProfile

  constructor(private readonly activeProfileService: ActiveProfileService) {}

  get isActive() {
    return this.profile.id === this.activeProfileService.activeProfileId()
  }

  selectProfile() {
    this.activeProfileService.setActiveProfile(this.profile.id)
  }
}
