import { Link, useParams } from "react-router-dom";
import type { Priority, Task } from "../types/task";
import { type Dispatch, type SetStateAction } from "react";
import { PRIORITIES } from "../constants/const";

export function TaskDetailsPage({ tasks, setTasks }: { tasks: Task[], setTasks: Dispatch<SetStateAction<Task[]>> }) {

    const { id } = useParams<{ id: string }>();
    const task = tasks.find((element) => element.id === Number(id))

    if (!task) return <>
        <p>Задача не найдена</p>
        <Link to="/">На главную</Link>
    </>

    return <div className="editTask">
        <input
            type="text"
            value={task.title}
            onChange={(e) => setTasks((prevTasks) => {
                return prevTasks.map(element => { return element.id === Number(id) ? { ...element, title: e.target.value } : element })
            })

            }
        />

        <select value={task.priority} onChange={(e) => setTasks((prevTasks) => {
            return prevTasks.map(element => { return element.id === Number(id) ? { ...element, priority: e.target.value as Priority } : element })
        })

        }>
            {PRIORITIES.map(element => <option key={element} value={element}>{element}</option>)}

        </select>
        
        <Link to="/">← Назад</Link>
    
    </div>
}