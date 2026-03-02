import { Component, signal } from '@angular/core';
import {
  IgxCardComponent,
  IgxCardHeaderComponent,
  IgxCardContentDirective,
  IgxCardHeaderTitleDirective,
  IgxCardHeaderSubtitleDirective,
} from 'igniteui-angular/card';
import { IGX_LIST_DIRECTIVES } from 'igniteui-angular/list';
import { IgxAvatarComponent } from 'igniteui-angular/avatar';
import { IgxBadgeComponent } from 'igniteui-angular/badge';
import { IgxLinearProgressBarComponent } from 'igniteui-angular/progressbar';
import { IgxIconComponent } from 'igniteui-angular/icon';

interface StatCard {
  label: string;
  value: string;
  delta: string;
  icon: string;
  positive: boolean;
}

interface Activity {
  id: number;
  name: string;
  action: string;
  initials: string;
  time: string;
  status: 'success' | 'info' | 'warning' | 'error';
}

interface Quota {
  label: string;
  value: number;
  type: 'default' | 'info' | 'success' | 'warning' | 'danger';
}

@Component({
  selector: 'app-dashboard',
  imports: [
    IgxCardComponent,
    IgxCardHeaderComponent,
    IgxCardContentDirective,
    IgxCardHeaderTitleDirective,
    IgxCardHeaderSubtitleDirective,
    IGX_LIST_DIRECTIVES,
    IgxAvatarComponent,
    IgxBadgeComponent,
    IgxLinearProgressBarComponent,
    IgxIconComponent,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardComponent {
  protected stats = signal<StatCard[]>([
    { label: 'Total Users', value: '24,521', delta: '+12%', icon: 'group', positive: true },
    { label: 'Monthly Revenue', value: '$84,320', delta: '+8.3%', icon: 'payments', positive: true },
    { label: 'Open Orders', value: '1,892', delta: '-3.1%', icon: 'shopping_cart', positive: false },
    { label: 'Growth Rate', value: '18.4%', delta: '+2.6%', icon: 'trending_up', positive: true },
  ]);

  protected activities = signal<Activity[]>([
    { id: 1, name: 'Alice Martin', action: 'placed a new order', initials: 'AM', time: '2m ago', status: 'success' },
    { id: 2, name: 'Bob Chen', action: 'updated their profile', initials: 'BC', time: '15m ago', status: 'info' },
    { id: 3, name: 'Carol Singh', action: 'flagged an issue', initials: 'CS', time: '1h ago', status: 'warning' },
    { id: 4, name: 'David Kim', action: 'cancelled a subscription', initials: 'DK', time: '3h ago', status: 'error' },
    { id: 5, name: 'Eva Lopez', action: 'completed onboarding', initials: 'EL', time: '5h ago', status: 'success' },
  ]);

  protected quotas = signal<Quota[]>([
    { label: 'Sales Quota', value: 73, type: 'success' },
    { label: 'Support Tickets Resolved', value: 58, type: 'info' },
  ]);
}
