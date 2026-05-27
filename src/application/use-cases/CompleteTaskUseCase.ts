import { TaskNotFoundError } from "../../domain/errors/DomainError";
import type { TaskRepository } from "../../domain/repositories/TaskRepository";
import { TaskId } from "../../domain/value-objects/TaskId";
import type { TaskDTO, TaskIdInputDTO } from "../dtos/TaskDTO";
import { TaskMapper } from "../mappers/TaskMapper";

export class CompleteTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  public async execute(dto: TaskIdInputDTO): Promise<TaskDTO> {
    const id = new TaskId(dto.id);
    const task = await this.taskRepository.findById(id);
    if (!task) {
      throw new TaskNotFoundError(dto.id);
    }

    task.complete();
    await this.taskRepository.save(task);
    return TaskMapper.toDTO(task);
  }
}
