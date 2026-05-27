import { InvalidArgumentError } from "../errors/DomainError";

/**
 * TaskId — immutable Value Object representing the identity of a Task.
 *
 * Equality is by value (two TaskIds with the same string are equal).
 * Construction enforces the invariant that the id must be a non-empty string.
 */
export class TaskId {
  private readonly value: string;

  constructor(value: string) {
    if (typeof value !== "string" || value.trim().length === 0) {
      throw new InvalidArgumentError("TaskId must be a non-empty string.");
    }
    this.value = value;
  }

  public toString(): string {
    return this.value;
  }

  public equals(other: TaskId): boolean {
    return other instanceof TaskId && other.value === this.value;
  }
}
