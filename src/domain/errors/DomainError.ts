/**
 * Base class for all domain-level exceptions.
 *
 * Domain errors represent violations of business rules and are
 * intentionally framework-agnostic — they carry no HTTP, DB, or
 * UI knowledge.
 */
export abstract class DomainError extends Error {
  public abstract readonly code: string;

  protected constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class InvalidArgumentError extends DomainError {
  public readonly code = "INVALID_ARGUMENT";

  constructor(message: string) {
    super(message);
  }
}

export class TaskNotFoundError extends DomainError {
  public readonly code = "TASK_NOT_FOUND";

  constructor(id: string) {
    super(`Task with id "${id}" was not found.`);
  }
}
