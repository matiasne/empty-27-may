import type { TaskDTO } from "../../../application/dtos/TaskDTO";

interface TaskListProps {
  tasks: TaskDTO[];
}

/**
 * Server-rendered task list. Purely presentational — receives DTOs
 * (never domain entities) and renders them.
 */
export function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <p className="text-sm text-gray-500">No tasks yet. Create one with the form above.</p>
    );
  }

  return (
    <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white">
      {tasks.map((task) => (
        <li key={task.id} className="flex items-center justify-between gap-4 p-4">
          <div>
            <p
              className={`font-medium ${
                task.completed ? "text-gray-400 line-through" : "text-gray-900"
              }`}
            >
              {task.title}
            </p>
            {task.description && (
              <p className="text-sm text-gray-500">{task.description}</p>
            )}
          </div>
          <span
            className={`rounded-full px-2 py-1 text-xs font-medium ${
              task.completed
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {task.completed ? "Done" : "Open"}
          </span>
        </li>
      ))}
    </ul>
  );
}
