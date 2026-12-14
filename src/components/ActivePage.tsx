import type { Dispatch, SetStateAction } from "react";
import type { Task } from "../types/task";
import { Input } from "./Input";
import { Tasks } from "./Tasks";

export function ActivePage({ activeTasks, setTasks }: { activeTasks: Task[], setTasks: Dispatch<SetStateAction<Task[]>> }) {

    return <>
        {activeTasks.length === 0 ? <p>Активных задач нет</p> : <Tasks tasks={activeTasks} setTasks={setTasks} />}
        <Input setTasks={setTasks} />
    </>

}

