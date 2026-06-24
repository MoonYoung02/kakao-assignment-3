import Link from "next/link";

type TodoFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  buttonLabel: string;
  defaultTitle?: string;
  defaultDate?: string | null;
  defaultCompleted?: boolean;
};

export default function TodoForm({
  action,
  buttonLabel,
  defaultTitle = "",
  defaultDate,
  defaultCompleted = false,
}: TodoFormProps) {
  return (
    <form className="todo-edit-form" action={action}>
      <label className="field-label" htmlFor="todo-title">
        할 일
      </label>
      <input
        id="todo-title"
        className="todo-input"
        name="title"
        type="text"
        placeholder="새로운 할 일을 입력하세요"
        defaultValue={defaultTitle}
        required
      />

      <label className="field-label" htmlFor="todo-date">
        날짜
      </label>
      <input
        id="todo-date"
        className="todo-input"
        name="date"
        type="date"
        defaultValue={defaultDate ?? ""}
      />

      <label className="checkbox-field">
        <input
          name="IsCompleted"
          type="checkbox"
          defaultChecked={defaultCompleted}
        />
        완료된 할 일
      </label>

      <div className="form-actions">
        <button className="add-button" type="submit">
          {buttonLabel}
        </button>
        <Link className="secondary-link" href="/todos">
          취소
        </Link>
      </div>
    </form>
  );
}

