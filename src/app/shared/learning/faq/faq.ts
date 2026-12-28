import { Component, input, signal } from '@angular/core';

// ============================================================
// FAQ Model
// ============================================================

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

// ============================================================
// Reusable FAQ Component
// ============================================================

@Component({
  selector: 'app-faq',
  templateUrl: './faq.html',
  styleUrl: './faq.scss'
})
export class Faq {

  // FAQs supplied by the parent chapter.
  readonly faqs = input.required<FaqItem[]>();

  // Optional heading for reuse.
  readonly heading = input('Frequently Asked Questions');

  // Currently expanded FAQ.
  readonly expandedFaqId = signal<string | null>(null);

  // ==========================================================
  // Toggle FAQ
  // ==========================================================

  toggleFaq(id: string): void {
    this.expandedFaqId.update(current =>
      current === id ? null : id
    );
  }

  // ==========================================================
  // Collapse All
  // ==========================================================

  collapseAll(): void {
    this.expandedFaqId.set(null);
  }
}