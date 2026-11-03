import { Component } from '@angular/core'

import { IconComponent } from '../../shared/icon/icon.component'

/** Realistic French site footer (generate-demo.prompt.md section 5): plain links only. */
@Component({
  selector: 'app-site-footer',
  imports: [IconComponent],
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.css',
})
export class SiteFooterComponent {}
