import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { vi } from 'vitest';

import { routes } from './app.routes';

describe('App routes', () => {
  const originalScrollTo = Object.getOwnPropertyDescriptor(
    HTMLElement.prototype,
    'scrollTo'
  );

  beforeAll(() => {
    Object.defineProperty(HTMLElement.prototype, 'scrollTo', {
      configurable: true,
      writable: true,
      value: vi.fn(),
    });
  });

  afterAll(() => {
    if (originalScrollTo) {
      Object.defineProperty(
        HTMLElement.prototype,
        'scrollTo',
        originalScrollTo
      );
    } else {
      Reflect.deleteProperty(
        HTMLElement.prototype,
        'scrollTo'
      );
    }
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  const navigationCases = [
    {
      url: '/',
      selector: 'app-home-page',
    },
    {
      url: '/proyectos',
      selector: 'app-projects-page',
    },
    {
      url: '/proyectos/nucleo-del-sujeto',
      selector: 'app-project-detail-page',
    },
    {
      url: '/proyectos/proyecto-inexistente',
      selector: 'app-project-detail-page',
    },
    {
      url: '/categorias',
      selector: 'app-categories-page',
    },
    {
      url: '/como-pedir',
      selector: 'app-how-to-order-page',
    },
    {
      url: '/terminos-y-condiciones',
      selector: 'app-terms-and-conditions-page',
    },
    {
      url: '/politica-de-privacidad',
      selector: 'app-privacy-policy-page',
    },
    {
      url: '/pagina-inexistente',
      selector: 'app-not-found-page',
    },
  ];

  for (const { url, selector } of navigationCases) {
    it(`should navigate to ${url}`, async () => {
      const harness = await RouterTestingHarness.create();

      await harness.navigateByUrl(url);

      const router = TestBed.inject(Router);
      const element = harness.routeNativeElement;

      expect(router.url).toBe(url);
      expect(element?.querySelector(selector)).toBeTruthy();
    });
  }
});
