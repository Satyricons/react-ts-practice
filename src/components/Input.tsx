import type { Task } from "../types/task"
import { useState, type Dispatch, type SetStateAction } from 'react';

export function Input({ tasks, setTasks }: {tasks: Task[], setTasks: Dispatch<SetStateAction<Task[]>>}) {

    const [title, setTitle] = useState<string>('')

    function addTestTask() {
        if (!title.trim()) { setTitle(''); return }
        const newTask: Task = {
            id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
            title: title,
            completed: false,
            priority: 'high'
        }

        setTasks((prevTasks) => [...prevTasks, newTask]);
        setTitle('')
    }

    return <>
        <input
            type="text"
            placeholder="Введите название задачи..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
        /><button onClick={addTestTask}>Добавить тестовую задачу</button>
    </>
}