import { NextResponse } from "next/server";

import { serializeError } from "../../../../../interfaces/http/errorHandler";
import { buildTaskController } from "../../../../../interfaces/http/taskControllerFactory";

/**
 * POST /api/tasks/:id/complete — mark a task as completed
 */
export async function POST(_request: Request, { params }: { params: { id: string } }) {
  try {
    const controller = buildTaskController();
    const task = await controller.complete(params.id);
    return NextResponse.json({ data: task });
  } catch (err) {
    const { status, body } = serializeError(err);
    return NextResponse.json(body, { status });
  }
}
