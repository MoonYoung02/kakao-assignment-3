export type TodoFilter = "all" | "active" | "completed";

export type Todo = {
  id: number;
  title: string;
  IsCompleted: boolean;
  date: string | null;
};

export type TodoInput = {
  title: string;
  IsCompleted?: boolean;
  date?: string | null;
};

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8000";

type TodoQuery = {
  filter?: TodoFilter;
  search?: string;
};

function buildBackendUrl(path: string, query?: TodoQuery) {
  const url = new URL(path, BACKEND_URL);

  if (query?.filter && query.filter !== "all") {
    url.searchParams.set("filter", query.filter);
  }

  if (query?.search) {
    url.searchParams.set("search", query.search);
  }

  return url;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(new URL(path, BACKEND_URL), {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  if (!response.ok) {
    throw new Error("Todo API 요청에 실패했습니다.");
  }

  return response.json() as Promise<T>;
}

export async function getTodos(query?: TodoQuery) {
  const response = await fetch(buildBackendUrl("/todos", query), {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Todo 목록을 불러오지 못했습니다.");
  }

  return response.json() as Promise<Todo[]>;
}

export async function getTodo(todoId: string) {
  return request<Todo>(`/todos/${todoId}`, {
    cache: "no-store",
  });
}

export async function createTodo(input: TodoInput) {
  return request<Todo>("/todos", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function updateTodo(todoId: string | number, input: Partial<TodoInput>) {
  return request<Todo>(`/todos/${todoId}`, {
    method: "PUT",
    body: JSON.stringify(input),
  });
}

export async function deleteTodo(todoId: string | number) {
  const response = await fetch(new URL(`/todos/${todoId}`, BACKEND_URL), {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Todo 삭제에 실패했습니다.");
  }
}

