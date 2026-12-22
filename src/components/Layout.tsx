import { NavLink, Outlet } from "react-router-dom";
import type { Task } from "../types/task";
import { Count } from "./Count";
import { API_URL, EXPORT_DATA } from "../constants/const";
import { useState, type Dispatch, type SetStateAction } from "react";

export function Layout({
  completedTasks,
  tasks,
  setTasks,
}: {
  completedTasks: Task[];
  tasks: Task[];
  setTasks: Dispatch<SetStateAction<Task[]>>;
}) {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function exportTasksToSheet(data: Task[]) {
    setIsLoading(true);
    try {
      const response = await fetch(API_URL, { method: "POST", body: JSON.stringify(data) });
      if (!response.ok) {
        throw new Error(`Ошибка загрузки: ${response.status}`);
      }
      setTasks(data);
    } catch (err) {
      if (err instanceof Error) {
        return;
      }
      setError(err instanceof Error ? err.message : "Неизвестная ошибка");
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) return <p className="empty_message">Загрузка данных шаблона на сервер</p>;
  if (error) return <p className="empty_message">Ошибка: {error}</p>;

  return (
    <>
      <header>
        <nav>
          <NavLink to="/about">О проекте</NavLink>
          <NavLink to="/" end>
            Активные задачи
          </NavLink>
          {completedTasks.length > 0 && <NavLink to="/archive">Архив</NavLink>}
        </nav>
        <Count tasks={tasks} />
        <button
          type="button"
          className="loadData"
          onClick={() => exportTasksToSheet(EXPORT_DATA)}
          title="Сохранить шаблон в таблицу"
        >
          💾
        </button>
      </header>

      <Outlet />
    </>
  );
}
