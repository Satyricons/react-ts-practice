import type { Dispatch, SetStateAction } from "react";
import type { Task } from "../types/task";
import { Input } from "./Input";
import { Tasks } from "./Tasks";
import { PRIORITIES } from "../constants/const";
import { useSearchParams } from "react-router-dom";

export function ActivePage({ activeTasks, setTasks }: { activeTasks: Task[], setTasks: Dispatch<SetStateAction<Task[]>> }) {

    const [searchParams, setSearchParams] = useSearchParams();
    const currentPriority = searchParams.get('priority') ?? 'all'



    return <>
        <select value={currentPriority} onChange={(e) => setSearchParams({ priority: e.target.value })}>

            <option value={'all'} key={'all'}>all</option>
            {PRIORITIES.map((element) => {
                return <option value={element} key={element}>{element}</option>
            })}
        </select>

        {activeTasks.length === 0 ? <p>Активных задач нет</p> : <Tasks tasks={activeTasks} setTasks={setTasks} />}
        <Input setTasks={setTasks} />
    </>

}