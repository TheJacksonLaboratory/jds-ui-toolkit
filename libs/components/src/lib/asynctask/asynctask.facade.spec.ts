import { TestBed } from '@angular/core/testing';
import { AsyncTaskService } from '@jax-data-science/api-clients';
import { throwError } from 'rxjs';
import { AsyncTaskFacade } from './asynctask.facade';

describe('AsyncTaskFacade', () => {
  afterEach(() => jest.useRealTimers());

  it('reports why the event stream failed once its retries run out', () => {
    jest.useFakeTimers();
    const getRunEvents = () => throwError(() => new Error('connection lost'));
    TestBed.configureTestingModule({ providers: [{ provide: AsyncTaskService, useValue: { getRunEvents } }] });
    const facade = TestBed.inject(AsyncTaskFacade);

    facade.openAsyncTasksEventStreaming('token');
    jest.advanceTimersByTime(7000);

    expect(facade.responseError()).toBe('Error in event stream: connection lost');
  });
});
