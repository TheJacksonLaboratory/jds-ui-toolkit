import { Injectable, signal } from '@angular/core';

// models
import { RunInput } from './asynctask.model';

/**
 * State management service for async tasks
 *
 * Maintains the current state of async tasks and provides methods
 * to update and retrieve task statuses.
 */
@Injectable({
  providedIn: 'root'
})
export class AsyncTaskState {
  private readonly tasksSignal = signal<RunInput[]>([]);
  /** The currently available tasks. */
  readonly tasks = this.tasksSignal.asReadonly();

  // TO-DO: [GIK 6/10/2025] this could be replaced with a specified error structure
  // because there could be more than one error (i.e. when multiple tasks have failed)
  private readonly responseErrorSignal = signal<string | null>(null);
  /** Message of the latest error, or null when there is none. */
  readonly responseError = this.responseErrorSignal.asReadonly();

  /**
   * Replaces all tasks.
   *
   * @param tasks the new tasks
   */
  setTasks(tasks: RunInput[]): void {
    this.tasksSignal.set(tasks);
  }

  /**
   * Updates the task with the same id. Properties missing from `task` keep their current value.
   *
   * @param task the new values
   * @returns true if the task was updated, false if there is no task with its id
   */
  updateTask(task: RunInput): boolean {
    if(!this.hasTask(task.id)) {
      return false;
    }
    this.tasksSignal.update(tasks => tasks.map(t => (t.id === task.id ? { ...t, ...task } : t)));
    return true;
  }

  /**
   * Adds a task to the end of the list.
   *
   * @param task the task to add
   * @returns true if the task was added, false if there already is a task with its id
   */
  addTask(task: RunInput): boolean {
    if(this.hasTask(task.id)) {
      return false;
    }
    this.tasksSignal.update(tasks => [...tasks, task]);
    return true;
  }

  /**
   * Removes the task with the given id, if there is one.
   *
   * @param id the task's id
   */
  removeTask(id: number): void {
    this.tasksSignal.update(tasks => tasks.filter(task => task.id !== id));
  }

  /**
   * Sets the current error.
   *
   * @param error the message, or null to clear it
   */
  setResponseError(error: string | null): void {
    this.responseErrorSignal.set(error);
  }

  private hasTask(id: number): boolean {
    return this.tasksSignal().some(task => task.id === id);
  }
}
