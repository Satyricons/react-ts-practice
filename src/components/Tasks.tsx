import { useState, type Dispatch, type SetStateAction } from "react";
import type { Task } from "../types/task";
import { useLocation, useNavigate } from "react-router-dom";

export function Tasks({
  tasks,
  setTasks,
  canEdit = true,
}: {
  tasks: Task[];
  setTasks: Dispatch<SetStateAction<Task[]>>;
  canEdit?: boolean;
}) {
  const navigate = useNavigate();
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const location = useLocation();

  function toggleTask(id: number, completed: boolean) {
    setTasks((prevTasks) => {
      return prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      );
    });

    /* Переход после выполнения задачи в Архив: */
    if (!completed) {
      navigate("/archive");
    }
  }

  function handleToggleExpand(id: number) {
    setExpandedId(expandedId === id ? null : id);
  }

  return (
    <>
      {tasks.map(({ id, title, description, completed, priority }) => (
        <div className="tasks" key={id}>
          <button type="button" className="task_content" onClick={() => handleToggleExpand(id)}>
            <div className="task_id">{id}</div>
            <div className="task_title">{title}</div>
          </button>

          <div className="task_option">
            <button
              type="button"
              className="task_completed"
              onClick={() => toggleTask(id, completed)}
            >
              {completed ? "Выполнено" : "Не выполнено"}
            </button>
            <div className={`task_priority priority_${priority}`}>{priority}</div>
            <button
              disabled={!canEdit}
              type="button"
              className="task_edit"
              aria-label={`Редактировать задачу ${id}`}
              onClick={() => navigate({ pathname: `/task/${id}`, search: location.search })}
            >
              ✏️
            </button>
          </div>

          {expandedId === id && description && (
            <div className="task_description">{description}</div>
          )}
        </div>
      ))}
    </>
  );
}
