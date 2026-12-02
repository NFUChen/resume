import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { CursorSpotlightDirective } from '../components/cursor-spotlight.directive';
import { ResumeTextComponent } from '../components/resume-text.component';
import { RESUME } from '../data/resume.data';
import { ExperienceItem } from '../data/resume.types';
import { injectLocalized } from '../i18n/inject-localized';
import { EXPERIENCE_MESSAGES } from './experience.i18n';

export type SortOrder = 'newest' | 'oldest';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, CursorSpotlightDirective, ResumeTextComponent],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {
  protected readonly t = injectLocalized(EXPERIENCE_MESSAGES);
  protected readonly resume = injectLocalized(RESUME);

  readonly sortOptions = computed<{ value: SortOrder; label: string }[]>(() => [
    { value: 'newest', label: this.t().sortNewest },
    { value: 'oldest', label: this.t().sortOldest }
  ]);

  readonly sortOrder = signal<SortOrder>('newest');

  // resume().experience (and each item's teams) is stored newest first,
  // so "oldest" reverses both the jobs and the teams inside each job.
  readonly timeline = computed<ExperienceItem[]>(() =>
    this.sortOrder() === 'newest'
      ? this.resume().experience
      : [...this.resume().experience].reverse().map(item =>
          item.teams ? { ...item, teams: [...item.teams].reverse() } : item
        )
  );

  setSortOrder(order: SortOrder): void {
    this.sortOrder.set(order);
  }
}
