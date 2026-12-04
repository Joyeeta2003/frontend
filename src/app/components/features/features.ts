import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  OnDestroy,
  PLATFORM_ID,
  QueryList,
  ViewChildren,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

export interface StudioWorkflowCard {
  readonly code: string;
  readonly category: string;
  readonly icon: 'bookings' | 'packages' | 'crew' | 'storage' | 'admin';
  readonly title: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly metricLabel: string;
  readonly metricValue: string;
}

@Component({
  selector: 'app-features',
  imports: [RevealOnScrollDirective],
  templateUrl: './features.html',
  styleUrl: './features.scss',
})
export class Features implements AfterViewInit, OnDestroy {
  @ViewChildren('stackCard') stackCards?: QueryList<ElementRef<HTMLElement>>;

  cardScales = signal<number[]>([1, 1, 1, 1, 1]);
  cardOpacities = signal<number[]>([1, 1, 1, 1, 1]);

  private rafId: number | null = null;
  private scrollHandler?: () => void;

  readonly cards: readonly StudioWorkflowCard[] = [
    {
      code: '01',
      category: 'BOOKINGS & CLIENTS',
      icon: 'bookings',
      title: 'Booking Management & Client Database',
      description:
        'Create and track every wedding by Booking ID, client, event date, venue, package, amount, and paid balance across color-coded stages—backed by a searchable client ledger.',
      highlights: [
        'Color-coded workflow stages (Confirmed, Advance, Full Paid)',
        'Search & filter by Booking ID, name, phone, venue, date range & stage',
        'Detailed booking view via Manage + Excel import/export & templates',
      ],
      metricLabel: 'LEDGER COVERAGE',
      metricValue: 'Inquiry → Delivery',
    },
    {
      code: '02',
      category: 'PACKAGES & AUTOMATION',
      icon: 'packages',
      title: 'Reusable Packages & Automated Emails',
      description:
        'Save reusable wedding packages with duration, day-wise crew roles, deliverables, post-production plans, percentage payment schedules, and an availability toggle.',
      highlights: [
        'Dynamic crew requirements per event day & editor post-production plan',
        'Percentage-based payment schedules with due conditions',
        'Automated client reminders & pre-event "crew details mail"',
      ],
      metricLabel: 'FOLLOW-UPS',
      metricValue: 'Zero Manual Chasing',
    },
    {
      code: '03',
      category: 'CREW & MARKETPLACE',
      icon: 'crew',
      title: 'Crew Assignment Board & Freelance Marketplace',
      description:
        'Stay ahead of multi-day weddings with pending role queues, % filled bars, and overdue or days-left badges—or browse vetted freelance crew when dates overlap.',
      highlights: [
        'Per-event, per-stage role assignment (e.g. Mehendi → Drone Operator)',
        'Progress tracking per booking with % filled & days-left badges',
        'Browse Marketplace by service, individual/team, city & work requests',
      ],
      metricLabel: 'CREW FILL RATE',
      metricValue: 'Per-Stage Tracking',
    },
    {
      code: '04',
      category: 'ROLES, OTP & STORAGE',
      icon: 'storage',
      title: 'Team Roles, Passwordless OTP & Storage Delivery',
      description:
        'Organize Admin, HR Manager, shooters, and editors with passwordless email OTP login, while tracking studio storage allocation and Raw/Edited uploads per booking.',
      highlights: [
        '8 studio roles grouped cleanly with active headcount visibility',
        'Passwordless login via email OTP for studio staff & freelancers',
        'Raw/Edited Photo & Video uploads, Deep Archive restore & downloads',
      ],
      metricLabel: 'MEDIA SAFETY',
      metricValue: 'Raw → Deep Archive',
    },
    {
      code: '05',
      category: 'STUDIO OVERSIGHT',
      icon: 'admin',
      title: 'Super Admin & Multi-Studio Control',
      description:
        'Give studio founders and Super Admins platform-level oversight across studios, active rosters, and seasonal operations from a single calm command surface.',
      highlights: [
        'Platform-level control across multiple studio branches',
        'Unified visibility across bookings, crew readiness & storage capacity',
        'Replaces scattered WhatsApp threads and manual Excel trackers',
      ],
      metricLabel: 'PLATFORM CONTROL',
      metricValue: 'Multi-Studio Ready',
    },
  ];

  constructor(@Inject(PLATFORM_ID) private readonly platformId: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const updateStackDepth = () => {
      this.rafId = null;
      const elements = this.stackCards?.toArray().map((ref) => ref.nativeElement) ?? [];
      if (elements.length === 0) {
        return;
      }

      const nextScales = [...this.cardScales()];
      const nextOpacities = [...this.cardOpacities()];

      for (let i = 0; i < elements.length; i++) {
        if (i === elements.length - 1) {
          nextScales[i] = 1;
          nextOpacities[i] = 1;
          continue;
        }

        const currentRect = elements[i].getBoundingClientRect();
        const nextRect = elements[i + 1].getBoundingClientRect();
        const overlapRange = Math.max(currentRect.height * 0.65, 180);
        const distance = nextRect.top - currentRect.top;
        const progress = Math.min(Math.max(1 - distance / overlapRange, 0), 1);

        nextScales[i] = Number((1 - progress * 0.04).toFixed(4));
        nextOpacities[i] = Number((1 - progress * 0.12).toFixed(4));
      }

      this.cardScales.set(nextScales);
      this.cardOpacities.set(nextOpacities);
    };

    this.scrollHandler = () => {
      if (this.rafId === null) {
        this.rafId = window.requestAnimationFrame(updateStackDepth);
      }
    };

    window.addEventListener('scroll', this.scrollHandler, { passive: true });
    window.addEventListener('resize', this.scrollHandler, { passive: true });
    updateStackDepth();
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (this.scrollHandler) {
      window.removeEventListener('scroll', this.scrollHandler);
      window.removeEventListener('resize', this.scrollHandler);
    }

    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
    }
  }
}
