import { buildTaskController } from "../interfaces/http/taskControllerFactory";
import { CreateTaskForm } from "../interfaces/web/components/CreateTaskForm";
import { TaskList } from "../interfaces/web/components/TaskList";

/**
 * Home page — Server Component.
 *
 * This file is a Next.js convention entry point. It contains NO business
 * logic. It only:
 *   1. Asks the interfaces layer for a controller.
 *   2. Calls a use case via the controller.
 *   3. Renders the result through presentational components.
 */
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const controller = buildTaskController();
  const tasks = await controller.list();

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">boiler plate test</h1>
        <p className="mt-2 text-gray-600">
          Next.js + TypeScript + Tailwind, scaffolded with Clean Architecture.
        </p>
      </header>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">Create a task</h2>
        <CreateTaskForm />
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Tasks</h2>
        <TaskList tasks={tasks} />
      </section>
    </main>
  );
}
