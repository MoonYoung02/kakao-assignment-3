"use client";

export default function TodosError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="todo-app">
      <header className="app-header">
        <p className="eyebrow">ERROR</p>
        <h1>문제가 발생했습니다</h1>
        <p className="app-description">{error.message}</p>
      </header>

      <button className="add-button" type="button" onClick={reset}>
        다시 시도
      </button>
    </main>
  );
}

