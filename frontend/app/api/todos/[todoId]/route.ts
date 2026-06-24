const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8000";

type TodoRouteContext = {
  params: Promise<{
    todoId: string;
  }>;
};

export async function GET(_request: Request, context: TodoRouteContext) {
  const { todoId } = await context.params;
  const response = await fetch(new URL(`/todos/${todoId}`, BACKEND_URL), {
    cache: "no-store",
  });
  const data = await response.json();

  return Response.json(data, { status: response.status });
}

export async function PUT(request: Request, context: TodoRouteContext) {
  const { todoId } = await context.params;
  const response = await fetch(new URL(`/todos/${todoId}`, BACKEND_URL), {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(await request.json()),
  });
  const data = await response.json();

  return Response.json(data, { status: response.status });
}

export async function DELETE(_request: Request, context: TodoRouteContext) {
  const { todoId } = await context.params;
  const response = await fetch(new URL(`/todos/${todoId}`, BACKEND_URL), {
    method: "DELETE",
  });

  return new Response(null, { status: response.status });
}

