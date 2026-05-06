import { Injectable, signal } from '@angular/core'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{
    outcome: 'accepted' | 'dismissed'
    platform: string
  }>
}

@Injectable({ providedIn: 'root' })
export class PwaInstallService {
  private readonly installPrompt = signal<BeforeInstallPromptEvent | null>(null)
  readonly isInstalled = signal(false)
  readonly canInstall = signal(false)

  constructor() {
    this.isInstalled.set(window.matchMedia('(display-mode: standalone)').matches)
    this.updateCanInstall()

    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault()
      this.installPrompt.set(event as BeforeInstallPromptEvent)
      this.updateCanInstall()
    })

    window.addEventListener('appinstalled', () => {
      this.installPrompt.set(null)
      this.isInstalled.set(true)
      this.updateCanInstall()
    })
  }

  async installApp() {
    const promptEvent = this.installPrompt()

    if (!promptEvent) {
      return
    }

    await promptEvent.prompt()
    const choice = await promptEvent.userChoice

    if (choice.outcome === 'accepted') {
      this.installPrompt.set(null)
      this.isInstalled.set(true)
      this.updateCanInstall()
    }
  }

  private updateCanInstall() {
    this.canInstall.set(Boolean(this.installPrompt()) && !this.isInstalled())
  }
}
