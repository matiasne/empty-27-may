import type { TaskRepository } from "../../domain/repositories/TaskRepository";
import { TaskId } from "../../domain/value-objects/TaskId";
import type { TaskIdInputDTO } from "../dtos/TaskDTO";

export class DeleteTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  public async execute(dto: TaskIdInputDTO): Promise<void> {
    const id = new TaskId(dto.id);
    await this.taskRepository.delete(id);
  }
}
