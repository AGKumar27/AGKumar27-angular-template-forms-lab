import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Faq, FaqItem } from './faq';

describe('Faq', () => {
  let fixture: ComponentFixture<Faq>;
  let component: Faq;

  const mockFaqs: FaqItem[] = [
    {
      id: 'read',
      question: 'What is READ?',
      answer: 'READ retrieves existing records.'
    },
    {
      id: 'signals',
      question: 'What are Signals?',
      answer: 'Signals provide reactive state.'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Faq]
    }).compileComponents();

    fixture = TestBed.createComponent(Faq);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('faqs', mockFaqs);

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render FAQ questions', () => {
    const buttons = fixture.nativeElement.querySelectorAll(
      '.faq-question'
    );

    expect(buttons.length).toBe(2);
  });

  it('should initially collapse all FAQs', () => {
    expect(component.expandedFaqId()).toBeNull();
  });

  it('should expand a selected FAQ', () => {
    component.toggleFaq('read');

    expect(component.expandedFaqId()).toBe('read');
  });

  it('should collapse an expanded FAQ', () => {
    component.toggleFaq('read');
    component.toggleFaq('read');

    expect(component.expandedFaqId()).toBeNull();
  });

  it('should switch expanded FAQ', () => {
    component.toggleFaq('read');
    component.toggleFaq('signals');

    expect(component.expandedFaqId()).toBe('signals');
  });

  it('should collapse all FAQs', () => {
    component.toggleFaq('read');
    component.collapseAll();

    expect(component.expandedFaqId()).toBeNull();
  });

  it('should render the selected FAQ answer', async () => {
    component.toggleFaq('read');

    await fixture.whenStable();

    const answer = fixture.nativeElement.querySelector(
      '.faq-answer'
    ) as HTMLElement;

    expect(answer.textContent).toContain(
      'READ retrieves existing records.'
    );
  });

  it('should display empty state when no FAQs exist', async () => {
    fixture.componentRef.setInput('faqs', []);

    await fixture.whenStable();

    const emptyState = fixture.nativeElement.querySelector(
      '.empty-state'
    ) as HTMLElement;

    expect(emptyState).toBeTruthy();
  });
});