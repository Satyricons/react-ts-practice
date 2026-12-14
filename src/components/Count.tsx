import { MAX_TASKS_COUNT } from "../constants/const";
import type { Task } from "../types/task";

export function Count({ tasks }: { tasks: Task[] }) {
    
    return <>
    <p>Лимит задач: {MAX_TASKS_COUNT - tasks.length}</p>
    </>
}