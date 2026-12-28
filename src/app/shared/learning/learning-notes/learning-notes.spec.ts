import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearningNotes, LearningNote } from './learning-notes';

describe('LearningNotes', () => {
  let fixture: ComponentFixture<LearningNotes>;
  let component: LearningNotes;

  const mockNotes: LearningNote[] = [
    {
      id: 'read',
      title: 'READ Operation',
      description: 'Learn how to retrieve and display data.',
      keyPoints: ['Retrieve records', 'Display records']
    },
    {
      id: 'signals',
      title: 'Angular Signals',
      description: 'Learn reactive state management.',
      keyPoints: ['signal()', 'computed()']
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearningNotes]
    }).compileComponents();

    fixture = TestBed.createComponent(LearningNotes);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('notes', mockNotes);

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the first note by default', () => {
    expect(component.selectedNote()?.id).toBe('read');
  });

  it('should select another note', () => {
    component.selectNote('signals');

    expect(component.selectedNote()?.id).toBe('signals');
  });

  it('should render all topic buttons', () => {
    const buttons = fixture.nativeElement.querySelectorAll(
      '.topic-button'
    );

    expect(buttons.length).toBe(2);
  });

  it('should render selected note details', async () => {
    component.selectNote('signals');

    await fixture.whenStable();

    const details = fixture.nativeElement.querySelector(
      '.note-details'
    ) as HTMLElement;

    expect(details.textContent).toContain('Angular Signals');
  });

  it('should display an empty state when no notes exist', async () => {
    fixture.componentRef.setInput('notes', []);

    await fixture.whenStable();

    const emptyState = fixture.nativeElement.querySelector(
      '.empty-notes'
    ) as HTMLElement;

    expect(emptyState).toBeTruthy();
  });
});