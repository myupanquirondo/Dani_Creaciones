import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { ProjectDetailPage } from './project-detail-page';
import { PROJECTS } from '../../data/projects.data';
import { CONTACT_INFO } from '../../../../core/constants/contact.constants';

describe('ProjectDetailPage', () => {
  let harness: RouterTestingHarness;
  let component: ProjectDetailPage;

  const testProject = PROJECTS.find(
    (project) => project.slug === 'nucleo-del-sujeto'
  )!;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: 'proyectos/:slug',
            component: ProjectDetailPage,
          },
        ]),
      ],
    }).compileComponents();

    harness = await RouterTestingHarness.create();

    component = await harness.navigateByUrl(
      `/proyectos/${testProject.slug}`,
      ProjectDetailPage
    );
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should load the correct project from the URL', () => {
    expect(component.project()).toEqual(testProject);
  });

  it('should render the project title', () => {
    const title = harness.routeNativeElement
      ?.querySelector('h1');

    expect(title?.textContent).toContain(
      testProject.title
    );
  });

  it('should render the project description', () => {
    const description = harness.routeNativeElement
      ?.querySelector('.project-detail__description p');

    expect(description?.textContent).toContain(
      testProject.description
    );
  });

  it('should render the project price', () => {
    const price = harness.routeNativeElement
      ?.querySelector('.project-detail__detail--price strong');

    expect(price?.textContent).toContain(
      testProject.price
    );
  });

  it('should render the estimated time', () => {
    const time = harness.routeNativeElement
      ?.querySelector('.project-detail__detail--time strong');

    expect(time?.textContent).toContain(
      testProject.estimatedTime
    );
  });

  it('should render all project materials', () => {
    const materials = harness.routeNativeElement
      ?.querySelectorAll('.project-detail__materials li');

    expect(materials?.length).toBe(
      testProject.materials.length
    );

    const renderedMaterials = Array.from(
      materials ?? []
    ).map((material) => material.textContent?.trim());

    expect(renderedMaterials).toEqual(
      testProject.materials
    );
  });

  it('should render customization information', () => {
    const customization = harness.routeNativeElement
      ?.querySelector('.project-detail__customization p');

    expect(customization?.textContent).toContain(
      testProject.customization
    );
  });

  it('should start with the first image', () => {
    expect(component.currentImageIndex()).toBe(0);
    expect(component.currentImage()).toBe(
      testProject.images[0]
    );
  });

  it('should navigate to the next image', () => {
    component.nextImage();

    expect(component.currentImageIndex()).toBe(1);
    expect(component.currentImage()).toBe(
      testProject.images[1]
    );
  });

  it('should navigate to the previous image', () => {
    component.selectImage(1);
    component.previousImage();

    expect(component.currentImageIndex()).toBe(0);
  });

  it('should return to the first image after the last image', () => {
    component.selectImage(
      testProject.images.length - 1
    );

    component.nextImage();

    expect(component.currentImageIndex()).toBe(0);
  });

  it('should navigate to the last image from the first image', () => {
    component.previousImage();

    expect(component.currentImageIndex()).toBe(
      testProject.images.length - 1
    );
  });

  it('should select a specific image', () => {
    component.selectImage(1);

    expect(component.currentImageIndex()).toBe(1);
    expect(component.currentImage()).toBe(
      testProject.images[1]
    );
  });

  it('should handle projects with only one image', async () => {
    component = await harness.navigateByUrl(
      '/proyectos/mar-peruano',
      ProjectDetailPage
    );

    component.nextImage();
    component.previousImage();

    expect(component.currentImageIndex()).toBe(0);
    expect(component.currentImage()).toBe(
      component.project()?.images[0]
    );
  });

  it('should generate the correct WhatsApp URL', () => {
    const url = new URL(component.whatsappUrl());

    const expectedMessage =
      `Hola, quisiera cotizar el proyecto "${testProject.title}". ` +
      `¿Podrían brindarme más información?`;

    expect(`${url.origin}${url.pathname}`).toBe(
      CONTACT_INFO.whatsappUrl
    );

    expect(url.searchParams.get('text')).toBe(
      expectedMessage
    );
  });

  it('should render the WhatsApp quotation link', () => {
    const link = harness.routeNativeElement
      ?.querySelector('.project-detail__whatsapp');

    expect(link?.getAttribute('href')).toBe(
      component.whatsappUrl()
    );

    expect(link?.getAttribute('target')).toBe('_blank');

    expect(link?.getAttribute('rel')).toContain(
      'noopener'
    );

    expect(link?.getAttribute('rel')).toContain(
      'noreferrer'
    );
  });

  it('should handle a nonexistent project', async () => {
    component = await harness.navigateByUrl(
      '/proyectos/proyecto-inexistente',
      ProjectDetailPage
    );

    expect(component.project()).toBeUndefined();
    expect(component.currentImage()).toBeUndefined();
    expect(component.whatsappUrl()).toBe('');
  });

  it('should render a message when the project does not exist', async () => {
    await harness.navigateByUrl(
      '/proyectos/proyecto-inexistente',
      ProjectDetailPage
    );

    const message = harness.routeNativeElement
      ?.querySelector('.project-detail__not-found h1');

    expect(message?.textContent).toContain(
      'Proyecto no encontrado'
    );
  });
  it('should reject negative image indexes', () => {
    component.selectImage(-1);

    expect(component.currentImageIndex()).toBe(0);
    expect(component.currentImage()).toBe(
      testProject.images[0]
    );
  });

  it('should reject image indexes outside the available range', () => {
    component.selectImage(testProject.images.length);

    expect(component.currentImageIndex()).toBe(0);
    expect(component.currentImage()).toBe(
      testProject.images[0]
    );
  });

  it('should reject non-integer image indexes', () => {
    component.selectImage(0.5);

    expect(component.currentImageIndex()).toBe(0);
    expect(component.currentImage()).toBe(
      testProject.images[0]
    );
  });

  it('should reset the image index when navigating to another project', async () => {
    component.selectImage(1);

    component = await harness.navigateByUrl(
      '/proyectos/mar-peruano',
      ProjectDetailPage
    );

    expect(component.currentImageIndex()).toBe(0);
    expect(component.currentImage()).toBe(
      component.project()?.images[0]
    );
  });

  it('should reset the image index when navigating to another project with multiple images', async () => {
    component.selectImage(1);

    component = await harness.navigateByUrl(
      '/proyectos/el-antonimo',
      ProjectDetailPage
    );

    expect(component.currentImageIndex()).toBe(0);
    expect(component.currentImage()).toBe(
      component.project()?.images[0]
    );
  });
});
