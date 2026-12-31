import { ChangeDetectionStrategy, Component, TemplateRef, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RunInput } from '../asynctask.model';
import { Divider } from 'primeng/divider';

@Component({
  selector: 'lib-asynctask-details',
  imports: [NgTemplateOutlet, Divider],
  templateUrl: './asynctask-details.component.html',
  styleUrl: './asynctask-details.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AsyncTaskDetailsComponent {
  // TODO [BW 2025/5/21] This will be replaced in another ticket that adds error handling
  error = '';
  /** Optional template rendered inside the expanded row body; receives the task as its context. */
  bodyTemplate = input<TemplateRef<null>>();
  /** The task whose details are rendered in the expanded row. */
  task = input.required<RunInput>();
}
