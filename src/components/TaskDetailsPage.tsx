import { useEffect, type Dispatch, type SetStateAction } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import type { Priority, Task } from "../types/task";
import { PRIORITIES } from "../constants/const";

function isPriority(value: string): value is Priority {
  return PRIORITIES.some((item) => item === value);
}

export function TaskDetailsPage({
  tasks,
  setTasks,
}: {
  tasks: Task[];
  setTasks: Dispatch<SetStateAction<Task[]>>;
}) {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const numericId = Number(id);
  const task = tasks.find((element) => element.id === numericId);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        navigate({ pathname: "/", search: location.search });
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate, location.search]);

  if (!task) {
    return (
      <div className="editTask">
        <p>Задача не найдена</p>
        <Link className="back_link" to={{ pathname: "/", search: location.search }}>
          ← На главную
        </Link>
      </div>
    );
  }

  return (
    <div className="editTask">
      <div className="editTask_header">
        <span className="task_id">{task.id}</span>
        <h3>Редактирование задачи</h3>
      </div>

      <label className="editTask_field">
        <span>Название</span>
        <input
          type="text"
          value={task.title}
          onChange={(e) =>
            setTasks((prevTasks) =>
              prevTasks.map((element) =>
                element.id === numericId ? { ...element, title: e.target.value } : element,
              ),
            )
          }
        />
      </label>

      <label className="editTask_field">
        <span>Описание</span>
        <textarea
          rows={4}
          placeholder="Добавьте описание..."
          value={task.description}
          onChange={(e) =>
            setTasks((prevTasks) =>
              prevTasks.map((element) =>
                element.id === numericId ? { ...element, description: e.target.value } : element,
              ),
            )
          }
        />
      </label>

      <label className="editTask_field">
        <span>Приоритет</span>
        <select
          value={task.priority}
          onChange={(e) => {
            const nextPriority = e.target.value;
            if (!isPriority(nextPriority)) {
              return;
            }
            setTasks((prevTasks) =>
              prevTasks.map((element) =>
                element.id === numericId ? { ...element, priority: nextPriority } : element,
              ),
            );
          }}
        >
          {PRIORITIES.map((element) => (
            <option key={element} value={element}>
              {element}
            </option>
          ))}
        </select>
      </label>

      <div className="editTask_footer">
        <Link className="back_link" to={{ pathname: "/", search: location.search }}>
          ← Закрыть
        </Link>
      </div>
    </div>
  );
}
