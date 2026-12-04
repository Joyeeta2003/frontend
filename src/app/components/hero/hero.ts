import { Component, output } from '@angular/core';
import { RouterModule } from '@angular/router';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-hero',
  imports: [RouterModule, RevealOnScrollDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  openEnquiryRequested = output<void>();
  watchDemoRequested = output<void>();

  onStartTrial(): void {
    this.openEnquiryRequested.emit();
  }

  onWatchDemo(): void {
    this.watchDemoRequested.emit();
  }
}
