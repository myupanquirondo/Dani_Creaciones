import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { LegalNavigation } from '../../components/legal-navigation/legal-navigation';
import { CONTACT_INFO } from '../../../../core/constants/contact.constants';

@Component({
  selector: 'app-privacy-policy-page',
  imports: [RouterLink, LegalNavigation],
  templateUrl: './privacy-policy-page.html',
  styleUrl: './privacy-policy-page.scss',
})
export class PrivacyPolicyPage {
  readonly contactInfo = CONTACT_INFO;
}
