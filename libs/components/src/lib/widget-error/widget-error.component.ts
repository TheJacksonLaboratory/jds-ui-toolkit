import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'lib-widget-error',
  templateUrl: './widget-error.component.html',
  styleUrl: './widget-error.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WidgetErrorComponent {
  /** Message displayed inside the error banner. */
  errorMessage = input('');
}
