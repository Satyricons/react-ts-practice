import type { Task } from "../types/task"
import { useState, type Dispatch, type SetStateAction } from 'react';
import { MAX_TASKS_COUNT } from "../constants/const";

export function Input({ setTasks }: { setTasks: Dispatch<SetStateAction<Task[]>> }) {

    const [title, setTitle] = useState<string>('')

    function addTask() {

        if (!title.trim()) { setTitle(''); return }

        setTasks((prevTasks) => {
            
            if (prevTasks.length >= MAX_TASKS_COUNT) return prevTasks;

            const newTask: Task = {
                id: prevTasks.length > 0 ? Math.max(...prevTasks.map((t) => t.id)) + 1 : 1,
                title: title,
                completed: false,
                priority: 'high'
            }

            return [...prevTasks, newTask]
        });

        setTitle('')
    }


   

    return <>
        {/* <input
            type="text"
            placeholder="Введите название задачи..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
        /> */}
        
        <button className="addTaskButton" onClick={addTask}>➕</button>
        
    </>
}