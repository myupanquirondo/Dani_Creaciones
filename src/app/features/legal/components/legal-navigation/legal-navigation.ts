import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-legal-navigation',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './legal-navigation.html',
  styleUrl: './legal-navigation.scss',
})
export class LegalNavigation {
  readonly navigationItems = [
    {
      label: 'Términos y condiciones',
      route: '/terminos-y-condiciones',
    },
    {
      label: 'Política de privacidad',
      route: '/politica-de-privacidad',
    },
    {
      label: 'Libro de Reclamaciones',
      route: '/libro-de-reclamaciones',
    },
  ];
}
