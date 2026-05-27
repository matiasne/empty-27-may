import { randomUUID } from "node:crypto";

import { Task } from "../../../domain/entities/Task";
import type { TaskRepository } from "../../../domain/repositories/TaskRepository";
import { TaskId } from "../../../domain/value-objects/TaskId";

/**
 * In-memory implementation of TaskRepository.
 *
 * Suitable for development, tests, and demos. Swap with a real DB-backed
 * implementation by registering a different class in the composition root.
 */
export class InMemoryTaskRepository implements TaskRepository {
  private readonly store = new Map<string, Task>();

  public nextId(): TaskId {
    return new TaskId(randomUUID());
  }

  public async save(task: Task): Promise<void> {
    this.store.set(task.id.toString(), task);
  }

  public async findById(id: TaskId): Promise<Task | null> {
    return this.store.get(id.toString()) ?? null;
  }

  public async findAll(): Promise<Task[]> {
    return Array.from(this.store.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );
  }

  public async delete(id: TaskId): Promise<void> {
    this.store.delete(id.toString());
  }
}
