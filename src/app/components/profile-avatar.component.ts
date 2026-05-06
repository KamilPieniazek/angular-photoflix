import { Component, Input } from '@angular/core'

import { UserProfile } from '../types/profile'

@Component({
  selector: 'app-profile-avatar',
  standalone: true,
  template: `
    <div
      class="avatar"
      [class.large]="size === 'large'"
      [style.--avatar-color]="profile.avatarColor"
      [style.--accent-color]="profile.accentColor"
      [attr.aria-label]="profile.name + ' profile avatar'"
    >
      <span>{{ profile.name.charAt(0) }}</span>
    </div>
  `,
  styles: `
    .avatar {
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
      border-radius: 4px;
      color: #fff;
      background:
        linear-gradient(135deg, transparent 0 42%, rgba(255, 255, 255, 0.18) 42% 58%, transparent 58%),
        var(--avatar-color);
      box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.08);
    }

    .avatar.large {
      width: clamp(82px, 10vw, 132px);
      height: clamp(82px, 10vw, 132px);
      border-radius: 8px;
      box-shadow:
        inset 0 0 0 3px rgba(255, 255, 255, 0.1),
        0 20px 50px color-mix(in srgb, var(--accent-color), transparent 65%);
    }

    span {
      font-size: 15px;
      font-weight: 950;
    }

    .large span {
      font-size: clamp(38px, 5vw, 62px);
    }
  `,
})
export class ProfileAvatarComponent {
  @Input({ required: true }) profile!: UserProfile
  @Input() size: 'small' | 'large' = 'small'
}
