/**
 * CLI entry point — seeds the in-memory store with example tasks.
 *
 * Run with: `npx tsx src/interfaces/cli/seed.ts` (after installing tsx)
 *
 * Like all interface entry points, it only talks to use cases.
 */
import { container } from "../container-access";

async function main(): Promise<void> {
  const created = await Promise.all([
    container.createTask.execute({ title: "Read CLAUDE.md", description: "Understand the layer rules." }),
    container.createTask.execute({ title: "Write a use case", description: "Try adding a new one." }),
    container.createTask.execute({ title: "Swap the repository", description: "Replace the in-memory impl." }),
  ]);

  // eslint-disable-next-line no-console
  console.log(`Seeded ${created.length} tasks:`);
  for (const t of created) {
    // eslint-disable-next-line no-console
    console.log(` - [${t.id}] ${t.title}`);
  }
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
