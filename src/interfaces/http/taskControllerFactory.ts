import { container } from "../container-access";

import { TaskController } from "./TaskController";

/**
 * Builds the TaskController by pulling pre-wired use cases from the
 * composition root. The Next.js route handlers in `src/app/` call into
 * this factory rather than instantiating anything themselves.
 */
export function buildTaskController(): TaskController {
  return new TaskController(
    container.createTask,
    container.listTasks,
    container.completeTask,
    container.deleteTask,
  );
}
