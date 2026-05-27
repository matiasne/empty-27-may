import type { Task } from "../entities/Task";

/**
 * TaskCompletionPolicy — Domain Service.
 *
 * Encapsulates rules that span multiple tasks (i.e. cannot live on a
 * single entity). Example: "all tasks complete" predicate used by
 * higher-level project/board concepts.
 */
export class TaskCompletionPolicy {
  public allCompleted(tasks: readonly Task[]): boolean {
    if (tasks.length === 0) return false;
    return tasks.every((t) => t.completed);
  }

  public completionRatio(tasks: readonly Task[]): number {
    if (tasks.length === 0) return 0;
    const done = tasks.filter((t) => t.completed).length;
    return done / tasks.length;
  }
}
