import { Component, signal } from '@angular/core';
import { IGX_TABS_DIRECTIVES } from 'igniteui-angular/tabs';
import { IgxChipComponent, IgxChipsAreaComponent } from 'igniteui-angular/chips';
import { IgxAvatarComponent } from 'igniteui-angular/avatar';
import { IgxBadgeComponent } from 'igniteui-angular/badge';
import { IgxAccordionComponent } from 'igniteui-angular/accordion';
import { IGX_EXPANSION_PANEL_DIRECTIVES } from 'igniteui-angular/expansion-panel';
import { IgxButtonDirective, IgxIconButtonDirective, IgxRippleDirective } from 'igniteui-angular/directives';
import { IgxIconComponent } from 'igniteui-angular/icon';

interface TeamMember {
  id: number;
  initials: string;
  name: string;
  role: string;
}

@Component({
  selector: 'app-showcase',
  imports: [
    IGX_TABS_DIRECTIVES,
    IgxChipComponent,
    IgxChipsAreaComponent,
    IgxAvatarComponent,
    IgxBadgeComponent,
    IgxAccordionComponent,
    IGX_EXPANSION_PANEL_DIRECTIVES,
    IgxButtonDirective,
    IgxIconButtonDirective,
    IgxRippleDirective,
    IgxIconComponent,
  ],
  templateUrl: './showcase.html',
  styleUrl: './showcase.scss',
})
export class ShowcaseComponent {
  protected tags = signal<string[]>(['Angular', 'TypeScript', 'Ignite UI', 'Material', 'SCSS', 'RxJS', 'Signals']);

  protected team = signal<TeamMember[]>([
    { id: 1, initials: 'AM', name: 'Alice Martin', role: 'Lead Engineer' },
    { id: 2, initials: 'BC', name: 'Bob Chen', role: 'UI Designer' },
    { id: 3, initials: 'CS', name: 'Carol Singh', role: 'Product Manager' },
    { id: 4, initials: 'DK', name: 'David Kim', role: 'QA Engineer' },
  ]);

  protected removeTag(tag: string) {
    this.tags.update((tags) => tags.filter((t) => t !== tag));
  }
}
