import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ChapterTwo } from './chapter-two';

describe('ChapterTwo', () => {
  let component: ChapterTwo;
  let fixture: ComponentFixture<ChapterTwo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChapterTwo],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(ChapterTwo);
    component = fixture.componentInstance;

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});