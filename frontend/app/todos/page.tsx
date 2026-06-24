import Link from "next/link";
import TodoFilters from "../components/TodoFilters";
import TodoList from "../components/TodoList";
import { getTodos, TodoFilter } from "../lib/todos";

type TodosPageProps = {
  searchParams: Promise<{
    filter?: string;
    search?: string;
  }>;
};

function normalizeFilter(filter?: string): TodoFilter {
  if (filter === "active" || filter === "completed") {
    return filter;
  }

  return "all";
}

export default async function TodosPage({ searchParams }: TodosPageProps) {
  const params = await searchParams;
  const filter = normalizeFilter(params.filter);
  const search = params.search?.trim() ?? "";
  const todos = await getTodos({ filter, search });

  return (
    <main className="todo-app">
      <header className="app-header">
        <p className="eyebrow">PRODUCTIVITY</p>
        <h1>Todo List</h1>
        <p className="app-description">
          FastAPI에 저장된 할 일을 Next.js App Router에서 관리해 보세요.
        </p>
      </header>

      <form className="search-form" action="/todos">
        {filter !== "all" ? (
          <input name="filter" type="hidden" value={filter} />
        ) : null}
        <label className="sr-only" htmlFor="todo-search">
          할 일 검색
        </label>
        <input
          id="todo-search"
          className="todo-input"
          name="search"
          type="search"
          placeholder="검색어를 입력하세요"
          defaultValue={search}
        />
        <button className="add-button" type="submit">
          검색
        </button>
      </form>

      <section className="todo-list-section" aria-label="할 일 목록">
        <div className="list-header">
          <h2>할 일</h2>
          <div className="header-actions">
            <span className="todo-count">{todos.length}개</span>
            <Link className="new-link" href="/todos/new">
              추가
            </Link>
          </div>
        </div>

        <TodoFilters currentFilter={filter} search={search} />
        <TodoList todos={todos} />
      </section>
    </main>
  );
}

