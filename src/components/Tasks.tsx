import type { Dispatch, SetStateAction } from "react";
import type { Task } from "../types/task";
import { useNavigate } from "react-router-dom";

export function Tasks({ tasks, setTasks }: { tasks: Task[]; setTasks: Dispatch<SetStateAction<Task[]>> }) {
  const navigate = useNavigate();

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

  return (
    <>
      {tasks.map(({ id, title, completed, priority }) => (
        <div className="tasks" key={id}>
          <div className="task_content">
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
        </div>
      ))}
    </>
  );
}
