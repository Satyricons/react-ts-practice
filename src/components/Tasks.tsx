import { useState, type Dispatch, type SetStateAction } from "react";
import type { Task } from "../types/task";
import { useNavigate } from "react-router-dom";

export function Tasks({ tasks, setTasks, paginatedTasks }: { tasks: Task[]; setTasks: Dispatch<SetStateAction<Task[]>>, paginatedTasks: Task[] }) {

  const navigate = useNavigate();
  const [expandedId, setExpandedId] = useState<number | null>(null)

  function toggleTask(id: number, completed: boolean) {
    setTasks((prevTasks) => {
      return prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      );
    });

    /* Переход после выполнения задачи в Архив: */
    if (!completed) {
      navigate('/archive');
    }
  }

  function handleToggleExpand(id: number) {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <>
      {tasks.map(({ id, title, description, completed, priority }) => (
        <div className="tasks" key={id}>


          <div className="task_content" onClick={() => handleToggleExpand(id)}>
            <div className="task_id">{id}</div>
            <div className="task_title">{title}</div>
          </div>

          <div className="task_option">
            <div className="task_completed" onClick={() => toggleTask(id, completed)}>
              {completed ? "Выполнено" : "Не выполнено"}
            </div>
            <div className={`task_priority priority_${priority}`}>
              {priority}
            </div>
            <div className="task_edit" onClick={() => navigate(`/task/${id}`)}>
              ✏️
            </div>
          </div>

          {expandedId === id && description && <div className="task_description">{description}</div>}

        </div>
      ))}
      <p>Назад{'<- ->'}Вперед</p>
    </>
  );
}
