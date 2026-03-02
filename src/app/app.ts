import { Component, HostListener, signal, computed } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import {
  IgxNavigationDrawerComponent,
  IgxNavDrawerItemDirective,
  IgxNavDrawerTemplateDirective,
  IgxNavDrawerMiniTemplateDirective,
} from 'igniteui-angular/navigation-drawer';
import { IgxIconComponent } from 'igniteui-angular/icon';
import { IgxIconButtonDirective, IgxRippleDirective } from 'igniteui-angular/directives';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    IgxNavigationDrawerComponent,
    IgxNavDrawerItemDirective,
    IgxNavDrawerTemplateDirective,
    IgxNavDrawerMiniTemplateDirective,
    IgxIconComponent,
    IgxIconButtonDirective,
    IgxRippleDirective,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Data Grid', icon: 'table_view', route: '/grid' },
    { label: 'Components', icon: 'widgets', route: '/showcase' },
  ];

  protected drawerOpen = signal(true);
  protected darkMode = signal(false);
  protected windowWidth = signal(window.innerWidth);

  protected isDesktop = computed(() => this.windowWidth() >= 1024);

  @HostListener('window:resize')
  onResize() {
    this.windowWidth.set(window.innerWidth);
  }

  protected toggleDrawer() {
    this.drawerOpen.set(!this.drawerOpen());
  }

  protected toggleDarkMode() {
    const isDark = !this.darkMode();
    this.darkMode.set(isDark);
    document.body.classList.toggle('dark-theme', isDark);
  }
}
