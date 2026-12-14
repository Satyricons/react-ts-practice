import type { Dispatch, SetStateAction } from "react";
import type { Task } from "../types/task";
import { Input } from "./Input";
import { Tasks } from "./Tasks";

export function ActivePage({ activeTasks, setTasks }: { activeTasks: Task[], setTasks: Dispatch<SetStateAction<Task[]>> }) {
    
    if (activeTasks.length <= 0) {
        return <p>Активных задач нет</p>;
    }

    return <><Tasks tasks={activeTasks} setTasks={setTasks} /><Input setTasks={setTasks} /></>
}