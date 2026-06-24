"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createTodo,
  deleteTodo,
  Todo,
  updateTodo,
} from "./lib/todos";

function readTitle(formData: FormData) {
  return String(formData.get("title") ?? "").trim();
}

function readDate(formData: FormData) {
  const date = String(formData.get("date") ?? "").trim();
  return date || null;
}

export async function createTodoAction(formData: FormData) {
  const title = readTitle(formData);

  if (!title) {
    throw new Error("할 일을 입력해 주세요.");
  }

  await createTodo({
    title,
    IsCompleted: false,
    date: readDate(formData),
  });

  revalidatePath("/todos");
  redirect("/todos");
}

export async function updateTodoAction(todoId: number, formData: FormData) {
  const title = readTitle(formData);

  if (!title) {
    throw new Error("수정할 내용을 입력해 주세요.");
  }

  await updateTodo(todoId, {
    title,
    date: readDate(formData),
    IsCompleted: formData.get("IsCompleted") === "on",
  });

  revalidatePath("/todos");
  revalidatePath(`/todos/${todoId}`);
  redirect("/todos");
}

export async function toggleTodoAction(todo: Todo) {
  await updateTodo(todo.id, {
    title: todo.title,
    date: todo.date,
    IsCompleted: !todo.IsCompleted,
  });

  revalidatePath("/todos");
}

export async function deleteTodoAction(todoId: number) {
  await deleteTodo(todoId);
  revalidatePath("/todos");
}

