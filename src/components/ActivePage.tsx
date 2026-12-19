import type { Dispatch, SetStateAction } from "react";
import type { Task } from "../types/task";
import { Input } from "./Input";
import { Tasks } from "./Tasks";
import { PRIORITIES } from "../constants/const";
import { useSearchParams } from "react-router-dom";

export function ActivePage({ activeTasks, setTasks }: { activeTasks: Task[]; setTasks: Dispatch<SetStateAction<Task[]>> }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPriority = searchParams.get("priority") ?? "all";
  const filteredTasks =
    currentPriority === "all"
      ? activeTasks
      : activeTasks.filter((element) => element.priority === currentPriority);

  return (
    <>
      <div className="filter_bar">
        <label htmlFor="priority-filter">Приоритет:</label>
        <select
          id="priority-filter"
          className="filter_select"
          value={currentPriority}
          onChange={(e) =>
            setSearchParams(e.target.value === "all" ? {} : { priority: e.target.value })
          }
        >
          <option value="all">Все (All)</option>
          {PRIORITIES.map((element) => (
            <option value={element} key={element}>
              {element}
            </option>
          ))}
        </select>
      </div>

      {filteredTasks.length === 0 ? (
        <p className="empty_message">Активных задач нет</p>
      ) : (
        <Tasks tasks={filteredTasks} setTasks={setTasks} />
      )}
      <Input setTasks={setTasks} />
    </>
  );
}
