import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AsyncTaskService, WorkflowExecutionStatus } from '@jax-data-science/api-clients';
import { Subject, of } from 'rxjs';
import { FacetSearchFacade } from '../facet-search/facet-search.facade';
import { AsyncTaskComponent } from './asynctask.component';

const { RUNNING, COMPLETED, FAILED } = WorkflowExecutionStatus;

describe('AsyncTaskComponent', () => {
  let fixture: ComponentFixture<AsyncTaskComponent>;
  let runs: Subject<unknown>;
  let events: Subject<unknown>;
  let getRunEvents: jest.Mock;

  const run = (id: number, status: WorkflowExecutionStatus) => ({ id, input_id: id, status });
  const text = () => fixture.nativeElement.textContent as string;
  const load = async (...loaded: unknown[]) => {
    runs.next({ data: loaded });
    await fixture.whenStable();
  };

  beforeEach(async () => {
    runs = new Subject();
    events = new Subject();
    getRunEvents = jest.fn(() => events);
    const service = {
      getRuns: () => runs,
      getRunEvents,
      getInput: (id: number) => of({ object: { name: `Task ${id}`, description: `Description ${id}` } }),
    };
    TestBed.configureTestingModule({
      imports: [AsyncTaskComponent],
      providers: [provideZonelessChangeDetection(), { provide: AsyncTaskService, useValue: service }],
    });
    fixture = TestBed.createComponent(AsyncTaskComponent);
    fixture.componentRef.setInput('accessToken', 'token');
    await fixture.whenStable();
  });

  it('shows tasks that load after the first render', async () => {
    await load(run(1, RUNNING), run(2, COMPLETED));

    expect(text()).toContain('Task 1');
    expect(text()).toContain('Task 2');
  });

  it('opens the event stream with the access token', () => {
    expect(getRunEvents).toHaveBeenCalledWith('token');
  });

  it('shows a task that starts while the table is open', async () => {
    await load(run(1, RUNNING));

    events.next(run(2, RUNNING));
    await fixture.whenStable();

    expect(text()).toContain('Task 2');
  });

  it('updates the status of a task and keeps its name', async () => {
    await load(run(1, RUNNING));

    events.next(run(1, COMPLETED));
    await fixture.whenStable();

    expect(text()).toContain('COMPLETED');
    expect(text()).toContain('Task 1');
  });

  it('shows only tasks with an applied status', async () => {
    await load(run(1, COMPLETED), run(2, FAILED));

    TestBed.inject(FacetSearchFacade).setAppliedSearches({ status: [`${FAILED}`] });
    await fixture.whenStable();

    expect(text()).not.toContain('Task 1');
    expect(text()).toContain('Task 2');
  });

  it('shows why loading failed', async () => {
    runs.error({ status: 404 });
    await fixture.whenStable();

    expect(text()).toContain('the requested resource was not found');
  });

  it('removes a deleted task from the table', async () => {
    jest.spyOn(console, 'log').mockImplementation();
    await load(run(1, COMPLETED), run(2, COMPLETED));

    fixture.nativeElement.querySelector('[title="Delete Task"] button').click();
    await fixture.whenStable();

    expect(text()).not.toContain('Task 1');
    expect(text()).toContain('Task 2');
  });

  it('shows the details of an expanded task', async () => {
    await load(run(1, COMPLETED));
    expect(text()).not.toContain('Trace ID');

    fixture.nativeElement.querySelector('td p-button').click();
    await fixture.whenStable();

    expect(text()).toContain('Trace ID: 1');
  });

  it('closes the event stream when destroyed', () => {
    expect(events.observed).toBe(true);

    fixture.destroy();

    expect(events.observed).toBe(false);
  });
});
