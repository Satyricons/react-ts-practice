import { Link, useParams } from "react-router-dom";
import type { Task } from "../types/task";
import { Tasks } from "./Tasks";
import type { Dispatch, SetStateAction } from "react";

export function TaskDetailsPage({ tasks, setTasks }: { tasks: Task[], setTasks: Dispatch<SetStateAction<Task[]>> }) {

    const { id } = useParams<{ id: string }>();

    const task = tasks.find((element) => element.id === Number(id))

    if (!task) return <>
        <p>Задача не найдена</p>
        <Link to="/">На главную</Link>
    </>

    return <>
        <Tasks tasks={[task]} setTasks={setTasks} />
    </>
}