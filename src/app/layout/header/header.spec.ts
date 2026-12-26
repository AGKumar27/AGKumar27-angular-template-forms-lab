import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Header } from './header';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display application name', () => {
    const heading = fixture.nativeElement as HTMLElement;

    expect(heading.textContent).toContain(
      'Angular Template Forms Lab'
    );
  });

  it('should display Angular version', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain('Angular 21');
  });

  it('should contain GitHub repository link', () => {
    const link = fixture.nativeElement.querySelector(
      '.github-link'
    ) as HTMLAnchorElement;

    expect(link.href).toContain(
      'AGKumar27-angular-template-forms-lab'
    );
  });
});