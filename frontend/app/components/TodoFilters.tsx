import Link from "next/link";
import { TodoFilter } from "../lib/todos";

const filters: Array<{ value: TodoFilter; label: string }> = [
  { value: "all", label: "전체" },
  { value: "active", label: "진행 중" },
  { value: "completed", label: "완료" },
];

type TodoFiltersProps = {
  currentFilter: TodoFilter;
  search?: string;
};

export default function TodoFilters({ currentFilter, search }: TodoFiltersProps) {
  return (
    <nav className="filter-buttons" aria-label="할 일 상태 필터">
      {filters.map((filter) => {
        const params = new URLSearchParams();

        if (filter.value !== "all") {
          params.set("filter", filter.value);
        }

        if (search) {
          params.set("search", search);
        }

        const href = params.size > 0 ? `/todos?${params.toString()}` : "/todos";

        return (
          <Link
            key={filter.value}
            className={`filter-button${
              currentFilter === filter.value ? " active" : ""
            }`}
            href={href}
          >
            {filter.label}
          </Link>
        );
      })}
    </nav>
  );
}

