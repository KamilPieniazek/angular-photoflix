import { Component } from '@angular/core'
import { RouterLink, RouterLinkActive } from '@angular/router'

import { tagDefinitions } from '../data/photo-catalog'
import { profiles } from '../data/profiles'
import { ActiveProfileService } from '../services/active-profile.service'
import { PwaInstallService } from '../services/pwa-install.service'
import { ProfileAvatarComponent } from './profile-avatar.component'

@Component({
  selector: 'app-top-bar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, ProfileAvatarComponent],
  template: `
    <header class="topbar">
      <a class="brand" routerLink="/">PHOTOFLIX</a>
      <nav aria-label="Primary navigation">
        <a routerLink="/" routerLinkActive="router-link-active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
        @for (tag of primaryTags; track tag.id) {
          <a [routerLink]="['/tag', tag.id]" routerLinkActive="router-link-active">{{ tag.label }}</a>
        }
      </nav>
      <div class="actions">
        @if (pwaInstallService.canInstall()) {
          <button type="button" class="install-button" (click)="pwaInstallService.installApp()">Install</button>
        }
        <button type="button" aria-label="Search">Q</button>
        <button type="button" aria-label="Notifications">!</button>
        <div class="profile-control">
          <button
            type="button"
            class="avatar-button"
            aria-label="Choose profile"
            [attr.aria-expanded]="isProfileMenuOpen"
            (click)="isProfileMenuOpen = !isProfileMenuOpen"
          >
            <app-profile-avatar [profile]="activeProfileService.activeProfile()" />
          </button>
          @if (isProfileMenuOpen) {
            <div class="profile-menu">
              @for (profile of profiles; track profile.id) {
                <div class="profile-row">
                  <button
                    type="button"
                    class="profile-option"
                    [class.active]="profile.id === activeProfileService.activeProfileId()"
                    (click)="selectProfile(profile.id)"
                  >
                    <app-profile-avatar [profile]="profile" />
                    <span>{{ profile.name }}</span>
                    @if (profile.id === activeProfileService.activeProfileId()) {
                      <strong>Active</strong>
                    }
                  </button>
                  <a
                    class="profile-preview-link"
                    [routerLink]="['/profiles', profile.id]"
                    [attr.aria-label]="'View ' + profile.name + ' profile'"
                    (click)="closeProfileMenu()"
                  >
                    View
                  </a>
                </div>
              }
              <a class="manage-link" routerLink="/profiles" (click)="closeProfileMenu()">Manage Profiles</a>
            </div>
          }
        </div>
      </div>
    </header>
  `,
  styles: `
    .topbar {
      position: fixed;
      inset: 0 0 auto;
      z-index: 20;
      display: flex;
      align-items: center;
      gap: 32px;
      height: 70px;
      padding: 0 clamp(20px, 4vw, 58px);
      background: linear-gradient(180deg, rgba(0, 0, 0, 0.82), rgba(0, 0, 0, 0));
    }

    .brand {
      flex: 0 0 auto;
      color: #e50914;
      font-size: clamp(24px, 2.9vw, 42px);
      font-weight: 950;
      letter-spacing: 0;
      text-decoration: none;
    }

    nav {
      display: flex;
      align-items: center;
      gap: 21px;
      min-width: 0;
    }

    nav a {
      color: rgba(255, 255, 255, 0.86);
      font-size: 14px;
      text-decoration: none;
      white-space: nowrap;
    }

    nav a:hover,
    nav a.router-link-active {
      color: #fff;
    }

    nav a.router-link-active {
      font-weight: 800;
    }

    .actions {
      display: flex;
      align-items: center;
      gap: 14px;
      margin-left: auto;
    }

    .actions > button,
    .avatar-button {
      display: grid;
      place-items: center;
      width: 34px;
      height: 34px;
      border: 0;
      border-radius: 50%;
      color: #fff;
      background: transparent;
      cursor: pointer;
      font: inherit;
    }

    .actions > button:hover,
    .avatar-button:hover {
      background: rgba(255, 255, 255, 0.16);
    }

    .actions > .install-button {
      width: auto;
      min-width: 74px;
      padding: 0 13px;
      border-radius: 4px;
      color: #050505;
      background: #fff;
      font-size: 13px;
      font-weight: 900;
    }

    .actions > .install-button:hover {
      background: rgba(255, 255, 255, 0.78);
    }

    .profile-control {
      position: relative;
    }

    .profile-menu {
      position: absolute;
      top: 44px;
      right: 0;
      display: grid;
      min-width: 250px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 6px;
      padding: 8px;
      background: rgba(12, 12, 12, 0.96);
      box-shadow: 0 18px 44px rgba(0, 0, 0, 0.45);
    }

    .profile-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: stretch;
      gap: 4px;
    }

    .profile-option {
      display: grid;
      grid-template-columns: 32px minmax(0, 1fr) auto;
      align-items: center;
      gap: 10px;
      width: 100%;
      border: 0;
      border-radius: 4px;
      padding: 9px;
      color: #fff;
      text-align: left;
      background: transparent;
      cursor: pointer;
      font: inherit;
    }

    .profile-option:hover,
    .profile-option.active {
      background: rgba(255, 255, 255, 0.1);
    }

    .profile-option span {
      font-size: 14px;
      font-weight: 800;
    }

    .profile-option strong {
      color: #46d369;
      font-size: 11px;
    }

    .profile-preview-link {
      display: grid;
      place-items: center;
      border-radius: 4px;
      padding: 0 9px;
      color: rgba(255, 255, 255, 0.68);
      font-size: 12px;
      font-weight: 800;
      text-decoration: none;
    }

    .profile-preview-link:hover {
      color: #fff;
      background: rgba(255, 255, 255, 0.1);
    }

    .profile-menu .manage-link {
      margin-top: 6px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding: 12px 9px 9px;
      color: rgba(255, 255, 255, 0.68);
      font-size: 13px;
      text-decoration: none;
    }

    .profile-menu .manage-link:hover {
      color: #fff;
      background: rgba(255, 255, 255, 0.1);
    }

    @media (max-width: 980px) {
      .topbar {
        gap: 18px;
        height: auto;
        min-height: 62px;
        flex-wrap: wrap;
        padding-top: 12px;
        padding-bottom: 12px;
      }

      nav {
        order: 3;
        width: 100%;
        gap: 10px;
        overflow-x: auto;
        scrollbar-width: none;
      }

      nav::-webkit-scrollbar {
        display: none;
      }

      nav a {
        flex: 0 0 auto;
        padding: 7px 10px;
        border-radius: 4px;
        background: rgba(255, 255, 255, 0.08);
      }
    }

    @media (max-width: 520px) {
      .actions > button:nth-child(2) {
        display: none;
      }

      .brand {
        font-size: 23px;
      }
    }
  `,
})
export class AppTopBarComponent {
  readonly profiles = profiles
  readonly primaryTags = tagDefinitions.slice(0, 5)
  isProfileMenuOpen = false

  constructor(
    readonly activeProfileService: ActiveProfileService,
    readonly pwaInstallService: PwaInstallService,
  ) {}

  selectProfile(profileId: string) {
    this.activeProfileService.setActiveProfile(profileId)
    this.isProfileMenuOpen = false
  }

  closeProfileMenu() {
    this.isProfileMenuOpen = false
  }
}
