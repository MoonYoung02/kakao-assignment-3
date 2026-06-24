import TodoForm from "../../components/TodoForm";
import { createTodoAction } from "../../actions";

function getTodayString() {
  return new Date().toISOString().slice(0, 10);
}

export default function NewTodoPage() {
  return (
    <main className="todo-app">
      <header className="app-header">
        <p className="eyebrow">NEW TODO</p>
        <h1>할 일 추가</h1>
        <p className="app-description">오늘 할 일을 서버 DB에 저장합니다.</p>
      </header>

      <TodoForm
        action={createTodoAction}
        buttonLabel="추가"
        defaultDate={getTodayString()}
      />
    </main>
  );
}

