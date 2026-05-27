import { NextResponse } from "next/server";

import { serializeError } from "../../../interfaces/http/errorHandler";
import { buildTaskController } from "../../../interfaces/http/taskControllerFactory";

/**
 * GET /api/tasks  — list all tasks
 * POST /api/tasks — create a task
 *
 * This file is the Next.js convention entry point for the route.
 * All real work happens inside the controller / use cases.
 */
export async function GET() {
  try {
    const controller = buildTaskController();
    const tasks = await controller.list();
    return NextResponse.json({ data: tasks });
  } catch (err) {
    const { status, body } = serializeError(err);
    return NextResponse.json(body, { status });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as unknown;
    const controller = buildTaskController();
    const task = await controller.create(body);
    return NextResponse.json({ data: task }, { status: 201 });
  } catch (err) {
    const { status, body } = serializeError(err);
    return NextResponse.json(body, { status });
  }
}
