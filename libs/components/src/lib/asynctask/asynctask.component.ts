import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, computed, inject, input, output } from '@angular/core';

// PrimeNG components
import { ButtonModule } from 'primeng/button';
import { DataTableDesignTokens } from '@primeuix/themes/types/datatable';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TableModule } from 'primeng/table';
// facades
import { AsyncTaskFacade } from './asynctask.facade';
// models
import { WorkflowExecutionStatus } from '@jax-data-science/api-clients';
import { IFacetSearchConfig, IFacetSearchCategory } from '../facet-search/facet-search.model';
import { IAsyncTableConfig, RunInput } from './asynctask.model';

// components
import { AsyncTaskDetailsComponent } from './asynctask-details/asynctask-details.component';
import { FacetSearchComponent } from '../facet-search/facet-search.component';
import { WidgetErrorComponent } from '../widget-error/widget-error.component';
// services
import { FacetSearchFacade } from '../facet-search/facet-search.facade';

/** Every workflow status, in declaration order. */
const STATUSES = Object.values(WorkflowExecutionStatus).filter(
  (value): value is WorkflowExecutionStatus => typeof value === 'number'
);

@Component({
  selector: 'lib-jds-async-tasks',
  imports: [
    ButtonModule,
    FacetSearchComponent,
    IconFieldModule,
    InputTextModule,
    TableModule,
    InputIconModule,
    AsyncTaskDetailsComponent,
    WidgetErrorComponent
  ],
  templateUrl: './asynctask.component.html',
  styleUrl: './asynctask.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AsyncTaskComponent implements OnInit {
  private asyncTaskFacade = inject(AsyncTaskFacade);
  private facetSearchFacade = inject(FacetSearchFacade);
  private destroyRef = inject(DestroyRef);

  /** Auth0 access token used to open the real-time task-status event stream. */
  accessToken = input('');

  /** Table behavior: pagination, filtering, row expansion, and the expandable-row details template. */
  tableConfig = input<IAsyncTableConfig>({
    isExpandable: true,
    rowsPerPage: 10,
    rowsPerPageOptions: [5, 10, 25, 50],
    isPaginated: true,
    isStriped: false,
    showActions: true,
    allowFilters: true,
  });

  /** Emits the selected task when the user chooses to edit it. */
  editEmitter = output<RunInput>();
  /** Emits the selected task when the user chooses to open it. */
  openEmitter = output<RunInput>();

  readonly tasks = this.asyncTaskFacade.tasks;

  // TODO [GIK 2025-06-20]: use an array of errors instead of a single string
  readonly error = this.asyncTaskFacade.responseError; // UI error message

  /** The tasks whose status is among the applied searches, or all tasks when none are applied. */
  readonly visibleTasks = computed(() => {
    const applied = Object.values(this.facetSearchFacade.getAppliedSearches$()()).filter(ids => ids.length > 0);
    return this.tasks().filter(task => applied.every(ids => ids.includes(`${task.status}`)));
  });

  /** The 'Status' search category, with a count per status and every status in use selected. */
  readonly searchCategories = computed<IFacetSearchCategory[]>(() => {
    const options = STATUSES.map(status => {
      const count = this.tasks().filter(task => task.status === status).length;
      return {
        id: `${status}`,
        label: this.formatEnumKeyForDisplay(WorkflowExecutionStatus[status]),
        selected: count > 0,
        count
      };
    });
    return [{ name: 'status', label: 'Status', isOpen: true, showZeroCount: false, options }];
  });

  readonly isFacetSearchEnabled = computed(() => this.tasks().length > 0 && !this.error());

  /** Expansion state the table starts from, keyed by task id. */
  protected readonly expandedRows = computed(() => ({ ...this.tableConfig().defaultExpandedRows }));

  protected readonly WorkflowExecutionStatus = WorkflowExecutionStatus;

  protected readonly searchConfig: IFacetSearchConfig = {
    isToggable: true,
    isVisible: false
  };

  private readonly statusClasses: Record<WorkflowExecutionStatus, string> = {
    [WorkflowExecutionStatus.RUNNING]: 'tw-text-purple-800 tw-bg-purple-100',
    [WorkflowExecutionStatus.COMPLETED]: 'tw-text-green-800 tw-bg-green-100',
    [WorkflowExecutionStatus.FAILED]: 'tw-text-red-800 tw-bg-red-100',
    [WorkflowExecutionStatus.CANCELED]: 'tw-text-gray-800 tw-bg-gray-100',
    [WorkflowExecutionStatus.TERMINATED]: 'tw-text-orange-800 tw-bg-orange-100',
    [WorkflowExecutionStatus.CONTINUED_AS_NEW]: 'tw-text-yellow-800 tw-bg-yellow-100',
    [WorkflowExecutionStatus.TIMED_OUT]: 'tw-text-blue-800 tw-bg-blue-100'
  };

  protected readonly tableDt: DataTableDesignTokens = {
    header: {
      background: '{gray.100}',
    },
    headerCell: {
      background: '{gray.100}',
    },
  };

  /**
   * Fetches all tasks and opens an event stream that adds new tasks and updates
   * existing ones until the component is destroyed.
   */
  ngOnInit() {
    this.asyncTaskFacade.fetchAsyncTasks();

    const events = this.asyncTaskFacade.openAsyncTasksEventStreaming(this.accessToken());
    this.destroyRef.onDestroy(() => events.unsubscribe());
  }

  /**
   * Formats the enum keys to a more user-friendly display format.
   * For example, "RUNNING" becomes "Running", "TIMED_OUT" becomes "Timed Out", etc.
   * @param key - the enum key to format
   * @private
   */
  private formatEnumKeyForDisplay(key: string): string {
    return key
      .toLowerCase()
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  /**
   * Returns the CSS classes that color a status badge.
   * @param status - the status shown in the badge
   */
  protected statusClass(status: WorkflowExecutionStatus): string {
    return this.statusClasses[status];
  }

  /**
   * Signals to open the facet search panel.
   */
  onOpenFacetSearchPanel() {
    this.facetSearchFacade.setIsSearchVisible(true);
  }

  /**
   * Cancels a running task.
   * @param task
   */
  cancelTask(task: RunInput) {
    this.asyncTaskFacade.cancelTask(task);
  }

  /**
   * Removes a task from the list of tasks and deletes it from the backend.
   * @param task
   */
  deleteTask(task: RunInput) {
    this.asyncTaskFacade.deleteTask(task);
  }

  /**
   * Emits the task to be edited.
   * @param task
   */
  editTask(task: RunInput) {
    this.editEmitter.emit(task);
  }

  /**
   * Emits the task to be opened.
   * @param task
   */
  openTask(task: RunInput) {
    this.openEmitter.emit(task);
  }
}
