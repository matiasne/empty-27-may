import type { Task } from "../../domain/entities/Task";
import type { TaskDTO } from "../dtos/TaskDTO";

export class TaskMapper {
  public static toDTO(task: Task): TaskDTO {
    return {
      id: task.id.toString(),
      title: task.title,
      description: task.description,
      completed: task.completed,
      createdAt: task.createdAt.toISOString(),
      updatedAt: task.updatedAt.toISOString(),
    };
  }
}
