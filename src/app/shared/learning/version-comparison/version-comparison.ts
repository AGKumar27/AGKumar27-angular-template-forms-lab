import { Component, computed, input, signal } from '@angular/core';

// ============================================================
// Comparison Model
// ============================================================

export interface VersionComparisonItem {
  id: string;
  concept: string;
  angular5: string;
  angular21: string;
  explanation?: string;
}

// ============================================================
// Version Comparison Component
// ============================================================

@Component({
  selector: 'app-version-comparison',
  templateUrl: './version-comparison.html',
  styleUrl: './version-comparison.scss'
})
export class VersionComparison {

  // Comparison data supplied by the parent chapter.
  readonly comparisons = input.required<VersionComparisonItem[]>();

  // Optional heading for reuse across chapters.
  readonly heading = input('Angular 5 vs Angular 21');

  // Search text entered by the user.
  readonly searchTerm = signal('');

  // Currently expanded comparison.
  readonly expandedItemId = signal<string | null>(null);

  // ==========================================================
  // Filter Comparisons
  // ==========================================================

  readonly filteredComparisons = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();

    if (!search) {
      return this.comparisons();
    }

    return this.comparisons().filter(item =>
      item.concept.toLowerCase().includes(search) ||
      item.angular5.toLowerCase().includes(search) ||
      item.angular21.toLowerCase().includes(search)
    );
  });

  // ==========================================================
  // Interaction Methods
  // ==========================================================

  updateSearchTerm(value: string): void {
    this.searchTerm.set(value);
  }

  toggleExplanation(id: string): void {
    this.expandedItemId.update(current =>
      current === id ? null : id
    );
  }

  resetSearch(): void {
    this.searchTerm.set('');
  }
}