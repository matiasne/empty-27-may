import { Task } from "../../domain/entities/Task";
import type { TaskRepository } from "../../domain/repositories/TaskRepository";
import type { CreateTaskInputDTO, TaskDTO } from "../dtos/TaskDTO";
import { TaskMapper } from "../mappers/TaskMapper";

/**
 * CreateTaskUseCase — orchestrates the creation of a new Task.
 *
 * The use case knows nothing about HTTP, databases, or UI.
 */
export class CreateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  public async execute(dto: CreateTaskInputDTO): Promise<TaskDTO> {
    const task = Task.create({
      id: this.taskRepository.nextId(),
      title: dto.title,
      description: dto.description,
    });

    await this.taskRepository.save(task);
    return TaskMapper.toDTO(task);
  }
}
