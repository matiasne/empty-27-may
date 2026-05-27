/**
 * TaskDTO — output contract returned from use cases to the outer layers.
 * Never expose domain entities directly; always serialize through a DTO.
 */
export interface TaskDTO {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string; // ISO-8601
  updatedAt: string; // ISO-8601
}

export interface CreateTaskInputDTO {
  title: string;
  description?: string;
}

export interface UpdateTaskInputDTO {
  id: string;
  title?: string;
  description?: string;
}

export interface TaskIdInputDTO {
  id: string;
}
