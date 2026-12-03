import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LegalNavigation } from '../../components/legal-navigation/legal-navigation';
import { CONTACT_INFO } from '../../../../core/constants/contact.constants';

@Component({
  selector: 'app-terms-and-conditions-page',
  imports: [RouterLink, LegalNavigation],
  templateUrl: './terms-and-conditions-page.html',
  styleUrl: './terms-and-conditions-page.scss',
})
export class TermsAndConditionsPage {
  readonly contactInfo = CONTACT_INFO;
}
