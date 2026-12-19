import { Link, useParams } from "react-router-dom";
import type { Priority, Task } from "../types/task";
import { type Dispatch, type SetStateAction } from "react";
import { PRIORITIES } from "../constants/const";

export function TaskDetailsPage({ tasks, setTasks }: { tasks: Task[]; setTasks: Dispatch<SetStateAction<Task[]>> }) {
  const { id } = useParams<{ id: string }>();
  const task = tasks.find((element) => element.id === Number(id));

  if (!task) {
    return (
      <div className="editTask">
        <p>Задача не найдена</p>
        <Link className="back_link" to="/">← На главную</Link>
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
                element.id === Number(id) ? { ...element, title: e.target.value } : element
              )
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
                element.id === Number(id) ? { ...element, description: e.target.value } : element
              )
            )
          }
        />
      </label>

      <label className="editTask_field">
        <span>Приоритет</span>
        <select
          value={task.priority}
          onChange={(e) =>
            setTasks((prevTasks) =>
              prevTasks.map((element) =>
                element.id === Number(id) ? { ...element, priority: e.target.value as Priority } : element
              )
            )
          }
        >
          {PRIORITIES.map((element) => (
            <option key={element} value={element}>
              {element}
            </option>
          ))}
        </select>
      </label>

      <div className="editTask_footer">
        <Link className="back_link" to="/">
          ← Назад к списку
        </Link>
      </div>
    </div>
  );
}
