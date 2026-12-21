import type { Dispatch, SetStateAction } from "react";
import { Tasks } from "./Tasks";
import type { Task } from "../types/task";
import { Navigate } from "react-router-dom";

export function ArchivePage({
  completedTasks,
  setTasks,
}: {
  completedTasks: Task[];
  setTasks: Dispatch<SetStateAction<Task[]>>;
}) {
  if (completedTasks.length <= 0) {
    return <Navigate to="/" replace />;
  }

  return <Tasks tasks={completedTasks} setTasks={setTasks} canEdit={false} />;
}
