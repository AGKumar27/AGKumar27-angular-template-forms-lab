import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { App } from './app';

describe('App', () => {
  let component: App;
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;

    await fixture.whenStable();
  });

  it('should create the application', () => {
    expect(component).toBeTruthy();
  });

  it('should render application header', () => {
    const header = fixture.nativeElement.querySelector(
      'app-header'
    );

    expect(header).toBeTruthy();
  });

  it('should render sidebar', () => {
    const sidebar = fixture.nativeElement.querySelector(
      'app-sidebar'
    );

    expect(sidebar).toBeTruthy();
  });

  it('should render router outlet', () => {
    const routerOutlet = fixture.nativeElement.querySelector(
      'router-outlet'
    );

    expect(routerOutlet).toBeTruthy();
  });

  it('should render application name', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.textContent).toContain(
      'Angular Template Forms Lab'
    );
  });
});