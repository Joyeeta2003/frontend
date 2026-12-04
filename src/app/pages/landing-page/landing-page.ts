import { Component, signal } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { Hero } from '../../components/hero/hero';
import { Features } from '../../components/features/features';
import { Dashboard } from '../../components/dashboard/dashboard';
import { Pricing } from '../../components/pricing/pricing';
import { Testimonials } from '../../components/testimonials/testimonials';
import { Faq } from '../../components/faq/faq';
import { Cta } from '../../components/cta/cta';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-landing-page',
  imports: [
    Navbar,
    Hero,
    Features,
    Dashboard,
    Pricing,
    Testimonials,
    Faq,
    Cta,
    Footer,
  ],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.scss',
})
export class LandingPage {
  toastMessage = signal<string | null>(null);
  private toastTimer?: ReturnType<typeof setTimeout>;

  onOpenEnquiry(planId?: string): void {
    const label = planId ? `Selected ${planId} — ` : '';
    this.toastMessage.set(`${label}14-day studio trial request ready.`);
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
    this.toastTimer = setTimeout(() => {
      this.toastMessage.set(null);
    }, 3000);
  }

  onWatchDemo(): void {
    const previewEl = document.getElementById('dashboard-preview');
    previewEl?.scrollIntoView({ behavior: 'smooth' });
  }
}
