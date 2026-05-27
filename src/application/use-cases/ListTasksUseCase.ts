import type { TaskRepository } from "../../domain/repositories/TaskRepository";
import type { TaskDTO } from "../dtos/TaskDTO";
import { TaskMapper } from "../mappers/TaskMapper";

export class ListTasksUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  public async execute(): Promise<TaskDTO[]> {
    const tasks = await this.taskRepository.findAll();
    return tasks.map(TaskMapper.toDTO);
  }
}
