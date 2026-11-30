import { Component, ElementRef, inject, signal, viewChild } from '@angular/core'
import { Router, RouterLink } from '@angular/router'

import { IconComponent } from '../../shared/icon/icon.component'

interface MegaMenuLink {
  label: string
  queryParams?: Record<string, string>
  fragment?: string
}

interface MegaMenuItem {
  label: string
  links: MegaMenuLink[]
}

const ACTIVITES: MegaMenuLink[] = [
  { label: 'Alpinisme', queryParams: { activite: 'Alpinisme' } },
  { label: 'Cascade de glace', queryParams: { activite: 'Cascade de glace' } },
  { label: 'Escalade', queryParams: { activite: 'Escalade' } },
  { label: 'Ski de randonnée', queryParams: { activite: 'Ski de randonnée' } },
  { label: 'Via Ferrata', queryParams: { activite: 'Via Ferrata' } },
  { label: 'Sécurité/Autonomie', queryParams: { activite: 'Sécurité/Autonomie' } },
]

const FORMATS: MegaMenuLink[] = [
  { label: 'Aventure', queryParams: { format: 'Aventure' } },
  { label: 'Stage', queryParams: { format: 'Stage' } },
  { label: 'Séjour', queryParams: { format: 'Séjour' } },
  { label: 'Nouveautés', queryParams: { nouveaute: 'true' } },
]

const REGIONS: MegaMenuLink[] = [
  { label: 'Alpes Valaisannes', queryParams: { region: 'Alpes Valaisannes' } },
  { label: 'Beaufortain', queryParams: { region: 'Beaufortain' } },
  { label: 'Belledonne', queryParams: { region: 'Belledonne' } },
  { label: 'Bauges', queryParams: { region: 'Bauges' } },
  { label: 'Cerces-Thabor', queryParams: { region: 'Cerces-Thabor' } },
  { label: 'Écrins', queryParams: { region: 'Écrins' } },
  { label: 'Haute-Maurienne', queryParams: { region: 'Haute-Maurienne' } },
  { label: 'Massif du Mont Blanc', queryParams: { region: 'Massif du Mont Blanc' } },
  { label: 'Queyras-Ubaye', queryParams: { region: 'Queyras-Ubaye' } },
  { label: 'Vanoise', queryParams: { region: 'Vanoise' } },
  { label: 'Autres', queryParams: { region: 'Autres' } },
]

const EQUIPEMENT: MegaMenuLink[] = [
  { label: 'Crampons & piolets', fragment: 'crampons-piolets' },
  { label: 'Baudriers & casques', fragment: 'baudriers-casques' },
  { label: 'Chaussures techniques', fragment: 'chaussures-techniques' },
  { label: 'Vêtements & couches', fragment: 'vetements-couches' },
  { label: 'Sacs à dos', fragment: 'sacs-a-dos' },
  { label: 'Guide des tailles', fragment: 'guide-des-tailles' },
]

const CONSEILS: MegaMenuLink[] = [
  { label: 'Bien choisir son niveau', fragment: 'bien-choisir-son-niveau' },
  { label: 'Check-list matériel', fragment: 'check-list-materiel' },
  { label: 'Sécurité en montagne', fragment: 'securite-en-montagne' },
]

const MEGA_MENU: MegaMenuItem[] = [
  { label: 'Activités', links: ACTIVITES },
  { label: 'Formats', links: FORMATS },
  { label: 'Régions', links: REGIONS },
  { label: 'Équipement', links: EQUIPEMENT },
  { label: 'Conseils', links: CONSEILS },
]

/**
 * Heavy header with logo, main navigation mega-menu, inline search toggle
 * and the "Mon compte"/"Mes favoris" links (generate-demo.prompt.md
 * section 5). The mega-menu follows the disclosure navigation pattern: each
 * trigger toggles its panel (`aria-expanded`/`aria-controls`), hovering also
 * opens it (hoverable and dismissable, WCAG 1.4.13), Escape closes it and
 * returns focus to the trigger. Well above 25 Tab stops before page
 * content on every route, which is the starting point for live fix 2 (skip
 * link).
 */
@Component({
  selector: 'app-site-header',
  imports: [RouterLink, IconComponent],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.css',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'onEscape()',
  },
})
export class SiteHeaderComponent {
  private readonly router = inject(Router)
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef)

  protected readonly megaMenu = MEGA_MENU

  protected readonly searchOpen = signal(false)
  protected readonly searchQuery = signal('')

  private readonly searchToggle = viewChild<ElementRef<HTMLButtonElement>>('searchToggle')
  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput')

  protected readonly openItem = signal<string | null>(null)
  private openedByHover = false

  toggleMenu(label: string): void {
    // A click on a menu opened by hover pins it open instead of closing it
    if (this.openItem() === label && this.openedByHover) {
      this.openedByHover = false
      return
    }
    this.openedByHover = false
    this.openItem.update((current) => (current === label ? null : label))
  }

  closeMenu(): void {
    this.openedByHover = false
    this.openItem.set(null)
  }

  onMenuEnter(label: string): void {
    if (this.openItem() !== label) {
      this.openItem.set(label)
      this.openedByHover = true
    }
  }

  onMenuLeave(event: MouseEvent): void {
    const item = event.currentTarget as HTMLElement
    if (this.openedByHover && !item.contains(document.activeElement)) {
      this.closeMenu()
    }
  }

  onEscape(): void {
    const item = this.host.nativeElement.querySelector<HTMLElement>('.nav-item.open')
    if (!item) {
      return
    }
    this.closeMenu()
    if (item.contains(document.activeElement)) {
      item.querySelector<HTMLElement>('.nav-trigger')?.focus()
    }
  }

  onMenuFocusOut(event: FocusEvent): void {
    const item = event.currentTarget as HTMLElement
    const next = event.relatedTarget as Node | null
    if (next && !item.contains(next)) {
      this.closeMenu()
    }
  }

  onDocumentClick(event: MouseEvent): void {
    if (!(event.target as Element).closest('.mega-menu')) {
      this.closeMenu()
    }
  }

  toggleSearch(): void {
    this.searchOpen.update((open) => !open)
    if (this.searchOpen()) {
      queueMicrotask(() => this.searchInput()?.nativeElement.focus())
    }
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value)
    this.router.navigate(['/sejours'], {
      queryParams: { q: value || null },
      queryParamsHandling: 'merge',
    })
  }

  closeSearch(): void {
    this.searchOpen.set(false)
    this.searchToggle()?.nativeElement.focus()
  }

  onSearchKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault()
      this.closeSearch()
    }
  }
}
