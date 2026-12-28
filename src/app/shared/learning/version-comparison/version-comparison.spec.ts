import { ComponentFixture, TestBed } from '@angular/core/testing';

import {
  VersionComparison,
  VersionComparisonItem
} from './version-comparison';

describe('VersionComparison', () => {
  let fixture: ComponentFixture<VersionComparison>;
  let component: VersionComparison;

  const mockComparisons: VersionComparisonItem[] = [
    {
      id: 'control-flow',
      concept: 'Control Flow',
      angular5: '*ngFor',
      angular21: '@for',
      explanation: 'Modern Angular supports built-in control flow.'
    },
    {
      id: 'architecture',
      concept: 'Architecture',
      angular5: 'NgModule',
      angular21: 'Standalone',
      explanation: 'Standalone components simplify dependencies.'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VersionComparison]
    }).compileComponents();

    fixture = TestBed.createComponent(VersionComparison);
    component = fixture.componentInstance;

    fixture.componentRef.setInput(
      'comparisons',
      mockComparisons
    );

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display all comparisons initially', () => {
    expect(component.filteredComparisons().length).toBe(2);
  });

  it('should filter comparisons by concept', () => {
    component.updateSearchTerm('architecture');

    expect(component.filteredComparisons().length).toBe(1);
  });

  it('should filter comparisons by Angular syntax', () => {
    component.updateSearchTerm('@for');

    expect(component.filteredComparisons()[0].id).toBe('control-flow');
  });

  it('should toggle explanation', () => {
    component.toggleExplanation('control-flow');

    expect(component.expandedItemId()).toBe('control-flow');

    component.toggleExplanation('control-flow');

    expect(component.expandedItemId()).toBeNull();
  });

  it('should reset search', () => {
    component.updateSearchTerm('architecture');
    component.resetSearch();

    expect(component.searchTerm()).toBe('');
  });

  it('should render comparison rows', () => {
    const rows = fixture.nativeElement.querySelectorAll(
      'tbody tr'
    );

    expect(rows.length).toBe(2);
  });

  it('should display empty state when nothing matches', async () => {
    component.updateSearchTerm('unknown');

    await fixture.whenStable();

    const emptyState = fixture.nativeElement.querySelector(
      '.empty-state'
    ) as HTMLElement;

    expect(emptyState).toBeTruthy();
  });
});