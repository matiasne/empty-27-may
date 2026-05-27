import { CompleteTaskUseCase } from "../../application/use-cases/CompleteTaskUseCase";
import { CreateTaskUseCase } from "../../application/use-cases/CreateTaskUseCase";
import { DeleteTaskUseCase } from "../../application/use-cases/DeleteTaskUseCase";
import { ListTasksUseCase } from "../../application/use-cases/ListTasksUseCase";
import { InMemoryTaskRepository } from "../persistence/in-memory/InMemoryTaskRepository";

/**
 * Composition Root.
 *
 * The ONLY place where concrete infrastructure classes are wired to the
 * abstractions consumed by the application layer. The interfaces layer
 * imports use cases from here — it never sees infrastructure types.
 *
 * NOTE: A single module-level repository instance is used so that
 * Next.js API routes share state across requests in development. Replace
 * with a real persistent store for production.
 */
class Container {
  private readonly taskRepository = new InMemoryTaskRepository();

  public readonly createTask = new CreateTaskUseCase(this.taskRepository);
  public readonly listTasks = new ListTasksUseCase(this.taskRepository);
  public readonly completeTask = new CompleteTaskUseCase(this.taskRepository);
  public readonly deleteTask = new DeleteTaskUseCase(this.taskRepository);
}

// Re-use a single container across hot-reloads in dev.
declare global {
  // eslint-disable-next-line no-var
  var __appContainer: Container | undefined;
}

export const container: Container = globalThis.__appContainer ?? new Container();
if (!globalThis.__appContainer) {
  globalThis.__appContainer = container;
}
