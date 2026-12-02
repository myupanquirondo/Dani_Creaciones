import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ORDER_STEPS } from '../../data/order-steps.data';
import { OrderStepData } from '../../models/order-step.model';
import { OrderStep } from '../../components/order-step/order-step';

import { CustomOrderCta } from '../../../../shared/ui/custom-order-cta/custom-order-cta';
import { SectionTitle } from '../../../../shared/ui/section-title/section-title';

@Component({
  selector: 'app-how-to-order-page',
  imports: [OrderStep, RouterLink, CustomOrderCta, SectionTitle],
  templateUrl: './how-to-order-page.html',
  styleUrl: './how-to-order-page.scss',
})
export class HowToOrderPage {
  readonly orderSteps = signal<readonly OrderStepData[]>(ORDER_STEPS);
}
