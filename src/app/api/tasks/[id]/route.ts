import { NextResponse } from "next/server";

import { serializeError } from "../../../../interfaces/http/errorHandler";
import { buildTaskController } from "../../../../interfaces/http/taskControllerFactory";

/**
 * DELETE /api/tasks/:id — remove a task
 */
export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  try {
    const controller = buildTaskController();
    await controller.remove(params.id);
    return new NextResponse(null, { status: 204 });
  } catch (err) {
    const { status, body } = serializeError(err);
    return NextResponse.json(body, { status });
  }
}
