import { Component, signal } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { Hero } from '../../components/hero/hero';
import { Features } from '../../components/features/features';
import { Dashboard } from '../../components/dashboard/dashboard';

@Component({
  selector: 'app-landing-page',
  imports: [Navbar, Hero, Features, Dashboard],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.scss',
})
export class LandingPage {
  enquiryRequested = signal(false);

  onOpenEnquiry(): void {
    this.enquiryRequested.set(true);
  }

  onWatchDemo(): void {
    const previewEl = document.getElementById('dashboard-preview');
    previewEl?.scrollIntoView({ behavior: 'smooth' });
  }
}
