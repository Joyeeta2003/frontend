import { Component, output, signal } from '@angular/core';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

export interface PricingTier {
  readonly id: string;
  readonly tag: string;
  readonly name: string;
  readonly summary: string;
  readonly monthlyPrice: number;
  readonly annualPrice: number;
  readonly popular?: boolean;
  readonly ctaLabel: string;
  readonly features: readonly string[];
}

@Component({
  selector: 'app-pricing',
  imports: [RevealOnScrollDirective],
  templateUrl: './pricing.html',
  styleUrl: './pricing.scss',
})
export class Pricing {
  isAnnual = signal(true);
  planSelected = output<string>();

  readonly tiers: readonly PricingTier[] = [
    {
      id: 'essential',
      tag: 'ESSENTIAL',
      name: 'Essential',
      summary: 'For solo photographers and boutique duos replacing spreadsheets.',
      monthlyPrice: 29,
      annualPrice: 23,
      ctaLabel: 'Start Free Trial',
      features: [
        'Up to 5 studio members & email OTP login',
        'Booking & client ledger with Excel import/export',
        'Reusable packages & payment schedules',
        'Automated client event reminders',
      ],
    },
    {
      id: 'studio-pro',
      tag: 'STUDIO PRO',
      name: 'Studio Pro',
      summary: 'For multi-crew wedding photography & cinematography teams.',
      monthlyPrice: 64,
      annualPrice: 51,
      popular: true,
      ctaLabel: 'Start Free Trial',
      features: [
        'Up to 15 team members & unlimited bookings',
        'Crew Assignment Board with % filled & stage badges',
        'Freelance Marketplace & work requests',
        'Automated client & pre-event crew details mails',
        'Raw / Edited booking storage tracking',
      ],
    },
    {
      id: 'enterprise',
      tag: 'ENTERPRISE',
      name: 'Enterprise',
      summary: 'For multi-city studios needing Super Admin & archive control.',
      monthlyPrice: 119,
      annualPrice: 95,
      ctaLabel: 'Contact Sales',
      features: [
        'Unlimited team members & studio branches',
        'Everything in Studio Pro',
        'Super Admin platform-level oversight',
        'Deep Archive storage & restore management',
        'Dedicated onboarding & Excel migration',
      ],
    },
  ];

  toggleBilling(): void {
    this.isAnnual.update((annual) => !annual);
  }

  onSelectPlan(planId: string): void {
    this.planSelected.emit(planId);
  }
}
