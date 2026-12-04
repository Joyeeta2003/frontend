import { Component } from '@angular/core';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

export interface StudioFeature {
  readonly code: string;
  readonly icon:
    | 'bookings'
    | 'packages'
    | 'clients'
    | 'crew'
    | 'roles'
    | 'marketplace'
    | 'storage'
    | 'admin'
    | 'automation';
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'app-features',
  imports: [RevealOnScrollDirective],
  templateUrl: './features.html',
  styleUrl: './features.scss',
})
export class Features {
  readonly features: readonly StudioFeature[] = [
    {
      code: '01',
      icon: 'bookings',
      title: 'Booking Management',
      description:
        'Track bookings by ID, client, venue, amount, and paid balance across color-coded stages, with Excel import/export and templates.',
    },
    {
      code: '02',
      icon: 'packages',
      title: 'Reusable Packages',
      description:
        'Configure wedding packages with duration, day-wise crew roles, deliverables, post-production plans, and percentage payment schedules.',
    },
    {
      code: '03',
      icon: 'clients',
      title: 'Client Management',
      description:
        'Keep a searchable client ledger with customer ID, phone, email, address, date-range filters, and clean Excel import/export.',
    },
    {
      code: '04',
      icon: 'crew',
      title: 'Crew Assignment Board',
      description:
        'Spot pending roles, % filled, and overdue or days-left badges while assigning photographers, editors, and drone operators per stage.',
    },
    {
      code: '05',
      icon: 'roles',
      title: 'User & Role Management',
      description:
        'Organize Admin, HR Manager, shooters, and editors with role-grouped active counts and passwordless email OTP sign-in.',
    },
    {
      code: '06',
      icon: 'marketplace',
      title: 'Freelance Marketplace',
      description:
        'Browse vetted professionals by service, individual or team, and city, and post work requests whenever peak dates overlap.',
    },
    {
      code: '07',
      icon: 'storage',
      title: 'Storage & Delivery',
      description:
        'Monitor storage allocation, upload Raw or Edited photos and videos per booking, and manage Deep Archive restore or downloads.',
    },
    {
      code: '08',
      icon: 'admin',
      title: 'Super Admin',
      description:
        'Oversee multi-studio operations, team utilization, and platform-level controls from one calm executive view.',
    },
    {
      code: '09',
      icon: 'automation',
      title: 'Automated Reminders & Emails',
      description:
        'Send scheduled client event reminders and pre-event crew details emails automatically—no manual WhatsApp follow-ups.',
    },
  ];
}
