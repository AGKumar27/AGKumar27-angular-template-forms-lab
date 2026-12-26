import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ChapterOne } from './chapter-one';

describe('ChapterOne', () => {
  let component: ChapterOne;
  let fixture: ComponentFixture<ChapterOne>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChapterOne],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(ChapterOne);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the chapter title', () => {
    expect(component.title()).toBe(
      'Introduction and Project Setup'
    );
  });

  it('should display learning objectives', () => {
    expect(component.learningObjectives().length).toBeGreaterThan(0);
  });

  it('should render CRUD operations', () => {
    const content = fixture.nativeElement.textContent as string;

    expect(content).toContain('Create');
    expect(content).toContain('Read');
    expect(content).toContain('Update');
    expect(content).toContain('Delete');
  });

  it('should display Angular version comparison', () => {
    const content = fixture.nativeElement.textContent as string;

    expect(content).toContain('Angular 5');
    expect(content).toContain('Angular 21');
  });
});