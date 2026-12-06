import { PROJECTS } from './projects.data';
import { CATEGORIES } from '../../categories/data/categories.data';

describe('Projects data', () => {
  it('should contain at least one project', () => {
    expect(PROJECTS.length).toBeGreaterThan(0);
  });

  it('should have unique project IDs', () => {
    const ids = PROJECTS.map((project) => project.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it('should have valid project IDs', () => {
    for (const project of PROJECTS) {
      expect(Number.isInteger(project.id)).toBe(true);
      expect(project.id).toBeGreaterThan(0);
    }
  });

  it('should have unique project slugs', () => {
    const slugs = PROJECTS.map((project) => project.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('should have valid project slugs', () => {
    for (const project of PROJECTS) {
      expect(project.slug).toMatch(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/
      );
    }
  });

  it('should have valid project categories', () => {
    const validCategories = CATEGORIES.map(
      (category) => category.name
    );

    for (const project of PROJECTS) {
      expect(validCategories).toContain(project.category);
    }
  });

  it('should have complete project information', () => {
    for (const project of PROJECTS) {
      expect(project.title.trim().length).toBeGreaterThan(0);
      expect(project.description.trim().length).toBeGreaterThan(0);
      expect(project.price.trim().length).toBeGreaterThan(0);
      expect(project.estimatedTime.trim().length).toBeGreaterThan(0);
      expect(project.customization.trim().length).toBeGreaterThan(0);
      expect(project.materials.length).toBeGreaterThan(0);

      for (const material of project.materials) {
        expect(material.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('should have at least one image per project', () => {
    for (const project of PROJECTS) {
      expect(project.images.length).toBeGreaterThan(0);
    }
  });

  it('should use valid HTTPS image URLs', () => {
    for (const project of PROJECTS) {
      const images = project.coverImage
        ? [project.coverImage, ...project.images]
        : project.images;

      for (const image of images) {
        const url = new URL(image);

        expect(url.protocol).toBe('https:');
      }
    }
  });

  it('should contain at least one featured project', () => {
    const featuredProjects = PROJECTS.filter(
      (project) => project.featured
    );

    expect(featuredProjects.length).toBeGreaterThan(0);
  });
});
