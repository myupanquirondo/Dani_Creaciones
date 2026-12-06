import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { ProjectsPage } from './projects-page';
import { PROJECTS } from '../../data/projects.data';
import { CATEGORIES } from '../../../categories/data/categories.data';

describe('ProjectsPage', () => {
  let harness: RouterTestingHarness;
  let component: ProjectsPage;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: 'proyectos',
            component: ProjectsPage,
          },
        ]),
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    harness = await RouterTestingHarness.create();

    component = await harness.navigateByUrl(
      '/proyectos',
      ProjectsPage
    );
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should select Todos by default', () => {
    expect(component.selectedCategory()).toBe('Todos');
  });

  it('should load all projects by default', () => {
    expect(component.filteredProjects()).toEqual(PROJECTS);
  });

  it('should load all available categories', () => {
    expect(component.categories()).toEqual([
      'Todos',
      ...CATEGORIES.map((category) => category.name),
    ]);
  });

  it('should filter projects by category from URL', async () => {
    await harness.navigateByUrl(
      '/proyectos?categoria=maquetas',
      ProjectsPage
    );

    const expectedProjects = PROJECTS.filter(
      (project) => project.category === 'Maquetas'
    );

    expect(component.selectedCategory()).toBe('Maquetas');
    expect(component.filteredProjects()).toEqual(
      expectedProjects
    );
  });

  it('should handle an invalid category', async () => {
    await harness.navigateByUrl(
      '/proyectos?categoria=inexistente',
      ProjectsPage
    );

    expect(component.selectedCategory()).toBe('Todos');
    expect(component.filteredProjects()).toEqual(PROJECTS);
  });

  it('should update the URL when selecting a category', async () => {
    component.selectCategory('Manualidades');

    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(router.url).toBe(
      '/proyectos?categoria=manualidades'
    );

    expect(component.selectedCategory()).toBe(
      'Manualidades'
    );
  });

  it('should restore all projects when selecting Todos', async () => {
    await harness.navigateByUrl(
      '/proyectos?categoria=maquetas',
      ProjectsPage
    );

    component.selectCategory('Todos');

    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(router.url).toBe('/proyectos');
    expect(component.selectedCategory()).toBe('Todos');
    expect(component.filteredProjects()).toEqual(PROJECTS);
  });

  it('should start on the first page', () => {
    expect(component.currentPage()).toBe(1);
  });

  it('should display a maximum of 16 projects per page', () => {
    expect(component.projectsPerPage).toBe(16);

    expect(
      component.paginatedProjects().length
    ).toBeLessThanOrEqual(16);
  });

  it('should calculate the total number of pages', () => {
    const expectedPages = Math.ceil(
      PROJECTS.length / component.projectsPerPage
    );

    expect(component.totalPages()).toBe(expectedPages);
  });

  it('should display the correct projects on the first page', () => {
    expect(component.paginatedProjects()).toEqual(
      PROJECTS.slice(0, 16)
    );
  });

  it('should reject page numbers below one', () => {
    component.goToPage(0);

    expect(component.currentPage()).toBe(1);
  });

  it('should reject page numbers above the total', () => {
    component.goToPage(component.totalPages() + 1);

    expect(component.currentPage()).toBe(1);
  });

  it('should not navigate before the first page', () => {
    component.previousPage();

    expect(component.currentPage()).toBe(1);
  });

  it('should not navigate beyond the last page', () => {
    const lastPage = component.totalPages();

    component.goToPage(lastPage);
    component.nextPage();

    expect(component.currentPage()).toBe(lastPage);
  });

  it('should render the correct number of project cards', () => {
    const element = harness.routeNativeElement;

    const cards = element?.querySelectorAll(
      '.projects-page__grid app-project-card'
    );

    expect(cards?.length).toBe(
      component.paginatedProjects().length
    );
  });
});
