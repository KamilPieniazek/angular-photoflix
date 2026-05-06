import { Routes } from '@angular/router'

import { HomePageComponent } from './pages/home-page.component'
import { PhotoDetailPageComponent } from './pages/photo-detail-page.component'
import { ProfileDetailPageComponent } from './pages/profile-detail-page.component'
import { ProfilesPageComponent } from './pages/profiles-page.component'
import { TagPageComponent } from './pages/tag-page.component'

export const routes: Routes = [
  { path: '', component: HomePageComponent, title: 'PhotoFlix' },
  { path: 'photos/:id', component: PhotoDetailPageComponent },
  { path: 'profiles', component: ProfilesPageComponent, title: 'Profiles - PhotoFlix' },
  { path: 'profiles/:id', component: ProfileDetailPageComponent },
  { path: 'tag/:tag', component: TagPageComponent },
  { path: '**', redirectTo: '' },
]
