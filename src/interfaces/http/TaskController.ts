import type {
  CreateTaskInputDTO,
  TaskDTO,
  TaskIdInputDTO,
} from "../../application/dtos/TaskDTO";
import type { CompleteTaskUseCase } from "../../application/use-cases/CompleteTaskUseCase";
import type { CreateTaskUseCase } from "../../application/use-cases/CreateTaskUseCase";
import type { DeleteTaskUseCase } from "../../application/use-cases/DeleteTaskUseCase";
import type { ListTasksUseCase } from "../../application/use-cases/ListTasksUseCase";

/**
 * TaskController — thin HTTP adapter for the Task use cases.
 *
 * Responsibilities:
 *  - Validate that incoming payloads have the right *shape* (type validation).
 *  - Delegate all business decisions to the use case.
 *  - Map use case output to the response shape.
 *
 * It does NOT:
 *  - Apply business rules.
 *  - Touch the database or any infrastructure directly.
 *  - Construct domain entities.
 */
export class TaskController {
  constructor(
    private readonly createTask: CreateTaskUseCase,
    private readonly listTasks: ListTasksUseCase,
    private readonly completeTask: CompleteTaskUseCase,
    private readonly deleteTask: DeleteTaskUseCase,
  ) {}

  public async list(): Promise<TaskDTO[]> {
    return this.listTasks.execute();
  }

  public async create(body: unknown): Promise<TaskDTO> {
    const dto = this.parseCreateInput(body);
    return this.createTask.execute(dto);
  }

  public async complete(id: string): Promise<TaskDTO> {
    const dto: TaskIdInputDTO = { id };
    return this.completeTask.execute(dto);
  }

  public async remove(id: string): Promise<void> {
    const dto: TaskIdInputDTO = { id };
    return this.deleteTask.execute(dto);
  }

  // --- input shape validation (NOT business rules) ---------------------

  private parseCreateInput(body: unknown): CreateTaskInputDTO {
    if (typeof body !== "object" || body === null) {
      throw new InvalidRequestError("Request body must be a JSON object.");
    }
    const record = body as Record<string, unknown>;
    if (typeof record.title !== "string") {
      throw new InvalidRequestError("`title` is required and must be a string.");
    }
    if (record.description !== undefined && typeof record.description !== "string") {
      throw new InvalidRequestError("`description`, if provided, must be a string.");
    }
    return {
      title: record.title,
      description: typeof record.description === "string" ? record.description : undefined,
    };
  }
}

/** Thrown when the request payload does not match the expected shape. */
export class InvalidRequestError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidRequestError";
  }
}
