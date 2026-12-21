import "./App.css";
import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { API_URL } from "./constants/const";
import type { Task } from "./types/task";
import { Route, Routes, useLocation } from "react-router-dom";
import { ArchivePage } from "./components/ArchivePage";
import { ActivePage } from "./components/ActivePage";
import { TaskDetailsPage } from "./components/TaskDetailsPage";
import { Layout } from "./components/Layout";
import { AboutPage } from "./components/AboutPage";
import NotFoundPage from "./components/NotFoundPage";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const location = useLocation();
  const isKnownRoute =
    location.pathname === "/" ||
    location.pathname === "/archive" ||
    location.pathname === "/about" ||
    /^\/task\/\d+$/.test(location.pathname);

  //Сохраняем изменения (централизованная синхронизация через функцию-обёртку с debounce для ввода текста

  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function syncTasksWithSheet(nextTasks: Task[]) {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(async () => {
      try {
        const response = await fetch(API_URL, {
          method: "POST",
          body: JSON.stringify(nextTasks),
        });
        if (!response.ok) {
          throw new Error(`Ошибка сохранения: ${response.status}`);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Ошибка сохранения в таблицу");
      }
    }, 600);
  }

  const handleSetTasks: Dispatch<SetStateAction<Task[]>> = (action) => {
    setTasks((prevTasks) => {
      const nextTasks = typeof action === "function" ? action(prevTasks) : action;
      syncTasksWithSheet(nextTasks);
      return nextTasks;
    });
  };

  useEffect(() => {
    if (!isKnownRoute) {
      return;
    }
    const controller = new AbortController();

    async function fetchTasks() {
      try {
        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Ошибка загрузки: ${response.status}`);
        }
        const data: Task[] = await response.json();
        setTasks(data);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
        setError(err instanceof Error ? err.message : "Неизвестная ошибка");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchTasks();

    return () => controller.abort();
  }, [isKnownRoute]);

  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, []);

  const activeTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  if (isKnownRoute && isLoading) return <p className="empty_message">Загрузка задач...</p>;
  if (isKnownRoute && error) return <p className="empty_message">Ошибка: {error}</p>;

  return (
    <Routes>
      <Route
        element={<Layout completedTasks={completedTasks} tasks={tasks} setTasks={handleSetTasks} />}
      >
        <Route
          path="/"
          element={<ActivePage activeTasks={activeTasks} setTasks={handleSetTasks} />}
        >
          <Route
            path="task/:id"
            element={<TaskDetailsPage tasks={tasks} setTasks={handleSetTasks} />}
          />
        </Route>
        <Route
          path="/archive"
          element={<ArchivePage completedTasks={completedTasks} setTasks={handleSetTasks} />}
        />
        <Route path="/about" element={<AboutPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
