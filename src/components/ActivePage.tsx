import type { Dispatch, SetStateAction } from "react";
import type { Task } from "../types/task";
import { Input } from "./Input";
import { Tasks } from "./Tasks";
import { PRIORITIES } from "../constants/const";
import { useSearchParams } from "react-router-dom";

export function ActivePage({ activeTasks, setTasks }: { activeTasks: Task[], setTasks: Dispatch<SetStateAction<Task[]>> }) {

    const [searchParams, setSearchParams] = useSearchParams();
    const currentPriority = searchParams.get('priority') ?? 'all'
    const filteredTasks = currentPriority==='all'? activeTasks: activeTasks.filter(element=>element.priority===currentPriority)

    return <>
        <select value={currentPriority} onChange={(e) => setSearchParams({ priority: e.target.value })}>

            <option value={'all'} key={'all'}>all</option>

            {PRIORITIES.map((element) => {
                return <option value={element} key={element}>{element}</option>
            })}
            
        </select>

        {filteredTasks.length === 0 ? <p>Активных задач нет</p> : <Tasks tasks={filteredTasks} setTasks={setTasks} />}
        <Input setTasks={setTasks} />
    </>

}