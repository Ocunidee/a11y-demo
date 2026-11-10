import { Component, input } from '@angular/core';

export type IconName =
  | 'search'
  | 'person'
  | 'heart'
  | 'heart-filled'
  | 'chevron-down'
  | 'close'
  | 'warning'
  | 'check-circle'
  | 'star'
  | 'star-outline'
  | 'envelope';

/**
 * Hand-authored inline SVG icons (single-colour, `currentColor`, stroke-based,
 * shared size scale) per generate-demo.prompt.md section 5: no icon font or
 * npm icon library, so the app stays fully offline with no new runtime
 * dependency. Icon-only usages must get an `aria-label` from the caller;
 * icons paired with visible text must set `decorative` so this component
 * applies `aria-hidden="true"` itself.
 */
@Component({
  selector: 'app-icon',
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.css',
  host: {
    '[attr.aria-hidden]': 'decorative() ? "true" : null',
  },
})
export class IconComponent {
  readonly name = input.required<IconName>();
  readonly decorative = input(true);
}
