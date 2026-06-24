import Link from "next/link";
import {
  deleteTodoAction,
  toggleTodoAction,
} from "../actions";
import { Todo } from "../lib/todos";

type TodoListProps = {
  todos: Todo[];
};

export default function TodoList({ todos }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <p className="empty-state">
        선택한 조건에 맞는 할 일이 없습니다.
        <br />
        새로운 할 일을 추가해 보세요.
      </p>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li
          className={`todo-item${todo.IsCompleted ? " completed" : ""}`}
          key={todo.id}
        >
          <div className="todo-content">
            <span className="todo-text">{todo.title}</span>
            {todo.date ? <span className="todo-date">{todo.date}</span> : null}
          </div>

          <div className="todo-actions">
            <form action={toggleTodoAction.bind(null, todo)}>
              <button className="action-button complete-button" type="submit">
                {todo.IsCompleted ? "완료 취소" : "완료"}
              </button>
            </form>
            <Link className="action-button edit-button" href={`/todos/${todo.id}`}>
              수정
            </Link>
            <form action={deleteTodoAction.bind(null, todo.id)}>
              <button className="action-button delete-button" type="submit">
                삭제
              </button>
            </form>
          </div>
        </li>
      ))}
    </ul>
  );
}

