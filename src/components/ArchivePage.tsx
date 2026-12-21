import { type Dispatch, type SetStateAction } from "react";
import { Tasks } from "./Tasks";
import type { Task } from "../types/task";
import { Navigate, useSearchParams } from "react-router-dom";

export function ArchivePage({
  completedTasks,
  setTasks,
}: {
  completedTasks: Task[];
  setTasks: Dispatch<SetStateAction<Task[]>>;
}) {
  const [searchParams, setSearchParams] = useSearchParams();

  if (completedTasks.length <= 0) {
    return <Navigate to="/?page=1" replace />;
  }

  const filteredTasks: Task[] = completedTasks.filter((element) =>
    element.title
      .trim()
      .toLowerCase()
      .includes(
        String(searchParams.get("search") ?? "")
          .trim()
          .toLowerCase(),
      ),
  );

  return (
    <>
      <input
        placeholder="Поиск в архиве..."

        value={searchParams.get("search") !== null ? String(searchParams.get("search")) : ""}
        onChange={(e) => {
          const nextParams = new URLSearchParams(searchParams);
          if (e.target.value.trim() === "") {
            nextParams.delete("search");
          } else {
            nextParams.set("search", e.target.value);
          }
          setSearchParams(nextParams);
        }}
      ></input>
      <Tasks tasks={filteredTasks} setTasks={setTasks} canEdit={false} />
    </>
  );
}
