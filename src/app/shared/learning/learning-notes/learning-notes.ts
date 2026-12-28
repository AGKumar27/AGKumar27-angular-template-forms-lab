import { Component, computed, input, signal } from '@angular/core';

export interface LearningNote {
  id: string;
  title: string;
  description: string;
  keyPoints: string[];
}

@Component({
  selector: 'app-learning-notes',
  templateUrl: './learning-notes.html',
  styleUrl: './learning-notes.scss'
})
export class LearningNotes {

  // Notes supplied by the parent chapter.
  readonly notes = input.required<LearningNote[]>();

  // Currently selected learning topic.
  readonly selectedNoteId = signal<string | null>(null);

  // Resolve the selected note.
  readonly selectedNote = computed(() => {
    const notes = this.notes();

    if (notes.length === 0) {
      return null;
    }

    return notes.find(
      note => note.id === this.selectedNoteId()
    ) ?? notes[0];
  });

  selectNote(id: string): void {
    this.selectedNoteId.set(id);
  }
}