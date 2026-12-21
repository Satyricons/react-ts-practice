import "./App.css";
import { useEffect, useState } from "react";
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

  useEffect(() => {
    if (!isKnownRoute) {
      setIsLoading(false);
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
  }, []);

  const activeTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  if (isKnownRoute && isLoading) return <p className="empty_message">Загрузка задач...</p>;
  if (isKnownRoute && error) return <p className="empty_message">Ошибка: {error}</p>;

  return (
    <Routes>
      <Route element={<Layout completedTasks={completedTasks} tasks={tasks} setTasks={setTasks} />}>
        <Route path="/" element={<ActivePage activeTasks={activeTasks} setTasks={setTasks} />}>
          <Route path="task/:id" element={<TaskDetailsPage tasks={tasks} setTasks={setTasks} />} />
        </Route>
        <Route
          path="/archive"
          element={<ArchivePage completedTasks={completedTasks} setTasks={setTasks} />}
        />
        <Route path="/about" element={<AboutPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
