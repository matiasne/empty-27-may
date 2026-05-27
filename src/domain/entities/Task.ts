import { InvalidArgumentError } from "../errors/DomainError";
import { TaskId } from "../value-objects/TaskId";

export interface TaskProps {
  id: TaskId;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Task — Aggregate root entity.
 *
 * Encapsulates the business rules for a "task":
 *  - A title is required and must be non-empty (<= 200 chars).
 *  - Description may be empty but must be a string (<= 2000 chars).
 *  - State transitions (complete/reopen) protect their own invariants.
 */
export class Task {
  public readonly id: TaskId;
  private _title: string;
  private _description: string;
  private _completed: boolean;
  public readonly createdAt: Date;
  private _updatedAt: Date;

  private constructor(props: TaskProps) {
    this.id = props.id;
    this._title = props.title;
    this._description = props.description;
    this._completed = props.completed;
    this.createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  // --- Factory methods --------------------------------------------------

  public static create(params: { id: TaskId; title: string; description?: string }): Task {
    Task.assertValidTitle(params.title);
    const description = params.description ?? "";
    Task.assertValidDescription(description);

    const now = new Date();
    return new Task({
      id: params.id,
      title: params.title.trim(),
      description: description.trim(),
      completed: false,
      createdAt: now,
      updatedAt: now,
    });
  }

  /** Rehydrate a Task from persistent storage. Skips creation defaults. */
  public static rehydrate(props: TaskProps): Task {
    Task.assertValidTitle(props.title);
    Task.assertValidDescription(props.description);
    return new Task(props);
  }

  // --- Behaviors --------------------------------------------------------

  public rename(newTitle: string): void {
    Task.assertValidTitle(newTitle);
    this._title = newTitle.trim();
    this.touch();
  }

  public updateDescription(newDescription: string): void {
    Task.assertValidDescription(newDescription);
    this._description = newDescription.trim();
    this.touch();
  }

  public complete(): void {
    if (this._completed) return;
    this._completed = true;
    this.touch();
  }

  public reopen(): void {
    if (!this._completed) return;
    this._completed = false;
    this.touch();
  }

  // --- Getters ----------------------------------------------------------

  public get title(): string {
    return this._title;
  }
  public get description(): string {
    return this._description;
  }
  public get completed(): boolean {
    return this._completed;
  }
  public get updatedAt(): Date {
    return this._updatedAt;
  }

  // --- Invariants -------------------------------------------------------

  private touch(): void {
    this._updatedAt = new Date();
  }

  private static assertValidTitle(title: string): void {
    if (typeof title !== "string" || title.trim().length === 0) {
      throw new InvalidArgumentError("Task title must be a non-empty string.");
    }
    if (title.trim().length > 200) {
      throw new InvalidArgumentError("Task title must be 200 characters or fewer.");
    }
  }

  private static assertValidDescription(description: string): void {
    if (typeof description !== "string") {
      throw new InvalidArgumentError("Task description must be a string.");
    }
    if (description.length > 2000) {
      throw new InvalidArgumentError("Task description must be 2000 characters or fewer.");
    }
  }
}
