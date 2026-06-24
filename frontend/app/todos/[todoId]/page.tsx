import { notFound } from "next/navigation";
import TodoForm from "../../components/TodoForm";
import { updateTodoAction } from "../../actions";
import { getTodo } from "../../lib/todos";

type EditTodoPageProps = {
  params: Promise<{
    todoId: string;
  }>;
};

export default async function EditTodoPage({ params }: EditTodoPageProps) {
  const { todoId } = await params;
  const todo = await getTodo(todoId).catch(() => null);

  if (!todo) {
    notFound();
  }

  return (
    <main className="todo-app">
      <header className="app-header">
        <p className="eyebrow">EDIT TODO</p>
        <h1>할 일 수정</h1>
        <p className="app-description">내용과 완료 상태를 수정합니다.</p>
      </header>

      <TodoForm
        action={updateTodoAction.bind(null, todo.id)}
        buttonLabel="저장"
        defaultTitle={todo.title}
        defaultDate={todo.date}
        defaultCompleted={todo.IsCompleted}
      />
    </main>
  );
}

