import type { Task } from "../entities/Task";
import type { TaskId } from "../value-objects/TaskId";

/**
 * TaskRepository — abstraction over the persistence of Task aggregates.
 *
 * This interface describes WHAT must be possible, not HOW.
 * Implementations live in `src/infrastructure/`.
 */
export interface TaskRepository {
  /** Persist a new or updated Task. Idempotent on id. */
  save(task: Task): Promise<void>;

  /** Return the Task with the given id, or `null` if not found. */
  findById(id: TaskId): Promise<Task | null>;

  /** Return all Tasks, ordered by creation date (newest first). */
  findAll(): Promise<Task[]>;

  /** Remove a Task by id. No-op if it does not exist. */
  delete(id: TaskId): Promise<void>;

  /** Generate the next unique TaskId. */
  nextId(): TaskId;
}
