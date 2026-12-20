import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Project } from '../../models/project.model';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
})
export class ProjectCard {
  readonly project = input.required<Project>();

  protected readonly coverSrcset = computed(() => {
    const image = this.project().coverImage;

    if (!image || !image.includes('w_600/')) {
      return null;
    }

    return [240, 360, 480, 600, 800]
      .map(
        (width) =>
          `${image.replace('w_600/', `w_${width}/`)} ${width}w`
      )
      .join(', ');
  });
}
