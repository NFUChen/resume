import { TestBed } from '@angular/core/testing';
import { RESUME } from '../data/resume.data';
import { LanguageService } from '../i18n/language.service';
import { expectCompleteTranslation, provideTestLanguage } from '../i18n/testing';
import { ProjectsComponent } from './projects.component';
import { PROJECTS_MESSAGES } from './projects.i18n';

describe('ProjectsComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideTestLanguage()] });
  });

  function render() {
    const fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
    return fixture;
  }

  it('shows the first project of the active language', () => {
    const fixture = render();
    expect(fixture.componentInstance.activeProject().title).toBe(RESUME.en.projects[0].title);
  });

  it('keeps the active project index and follows the language', () => {
    const fixture = render();
    fixture.componentInstance.showNextProject();
    TestBed.inject(LanguageService).setLanguage('zh-TW');
    fixture.detectChanges();
    expect(fixture.componentInstance.activeProject().title).toBe(RESUME['zh-TW'].projects[1].title);
    expect(fixture.componentInstance.activeProject().id).toBe(RESUME.en.projects[1].id);
  });

  it('labels the collapsed feature list with the count function', () => {
    const fixture = render();
    const extra = RESUME.en.projects[0].features!.length - 3;
    const button = (fixture.nativeElement as HTMLElement).querySelector('.feature-item ~ li button');
    expect(button?.textContent?.trim()).toBe(PROJECTS_MESSAGES.en.showMore(extra));
  });

  it('has a complete translation table', () => {
    expectCompleteTranslation(PROJECTS_MESSAGES);
  });
});
