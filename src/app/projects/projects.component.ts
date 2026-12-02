import { CommonModule, NgComponentOutlet } from '@angular/common';
import { Component, Type, computed, signal } from '@angular/core';
import { CursorSpotlightDirective } from '../components/cursor-spotlight.directive';
import { RESUME } from '../data/resume.data';
import { ResumeProject } from '../data/resume.types';
import { injectLocalized } from '../i18n/inject-localized';
import { PROJECTS_MESSAGES } from './projects.i18n';
import { PySpringArchitectureComponent } from './pyspring-architecture.component';
import { TalosArchitectureComponent } from './talos-architecture.component';
import { WireGuardArchitectureComponent } from './wireguard-architecture.component';

interface Project extends ResumeProject {
  architectureDiagram?: {
    component: Type<unknown>;
    summary: string;
  };
}

const ARCHITECTURE_COMPONENTS: Record<string, Type<unknown>> = {
  pyspring: PySpringArchitectureComponent,
  'talos-aws': TalosArchitectureComponent,
  'wg-control-plane': WireGuardArchitectureComponent
};

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, NgComponentOutlet, CursorSpotlightDirective],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  protected readonly t = injectLocalized(PROJECTS_MESSAGES);
  protected readonly resume = injectLocalized(RESUME);

  expandedProjects: Set<string> = new Set();
  readonly activeProjectIndex = signal(0);
  activeArchitectureId: string | null = null;

  readonly projects = computed<Project[]>(() =>
    this.resume().projects.map(project => ({
      ...project,
      architectureDiagram: project.architectureSummary
        ? {
            component: ARCHITECTURE_COMPONENTS[project.id],
            summary: project.architectureSummary
          }
        : undefined
    }))
  );

  readonly activeProject = computed<Project>(() => this.projects()[this.activeProjectIndex()]);

  toggleProjectExpansion(projectId: string): void {
    if (this.expandedProjects.has(projectId)) {
      this.expandedProjects.delete(projectId);
    } else {
      this.expandedProjects.add(projectId);
    }
  }

  isProjectExpanded(projectId: string): boolean {
    return this.expandedProjects.has(projectId);
  }

  toggleArchitecture(projectId: string): void {
    const isClosing = this.activeArchitectureId === projectId;
    this.activeArchitectureId = isClosing ? null : projectId;

    if (!isClosing) {
      this.scrollToArchitecture();
    }
  }

  showPreviousProject(): void {
    this.changeProject(-1);
  }

  showNextProject(): void {
    this.changeProject(1);
  }

  isArchitectureExpanded(projectId: string): boolean {
    return this.activeArchitectureId === projectId;
  }

  private changeProject(offset: number): void {
    const count = this.projects().length;
    this.activeProjectIndex.set((this.activeProjectIndex() + offset + count) % count);
    this.activeArchitectureId = null;
  }

  private scrollToArchitecture(): void {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById('architecture-carousel')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      });
    });
  }
}
