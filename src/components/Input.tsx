import type { Priority, Task } from "../types/task"
import { useState, type Dispatch, type FormEvent, type SetStateAction } from 'react';
import { MAX_TASKS_COUNT, PRIORITIES } from "../constants/const";

export function Input({ setTasks }: { setTasks: Dispatch<SetStateAction<Task[]>> }) {

    const [title, setTitle] = useState<string>('')
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [priority, setPriority] = useState<Priority>('low')

    function addTask() { setIsOpen(!isOpen) }



    const handleSubmit = (e:FormEvent<HTMLFormElement>) => {
        e.preventDefault()       
    
        if (!title.trim()) { setTitle(''); return }

        setTasks((prevTasks) => {

            if (prevTasks.length >= MAX_TASKS_COUNT) return prevTasks;

            const newTask: Task = {
                id: prevTasks.length > 0 ? Math.max(...prevTasks.map((t) => t.id)) + 1 : 1,
                title: title,
                completed: false,
                priority: priority
            }

            return [...prevTasks, newTask]
        });

        setTitle('')
        addTask()
        setPriority('low')
    
}

    return <>
        {isOpen ? <>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    autoFocus
                    placeholder="Введите название задачи..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
                    {PRIORITIES.map((element) => {
                        return <option value={element} key={element}>{element}</option>
                    })}
                </select>
                <button type="submit" className="addTaskButton">ok</button>
                <button type="button" onClick={() => setIsOpen(false)}>✕</button>
            </form>
        </>
            :
            <button className="addTaskButton" onClick={addTask}>➕</button>
        }

    </>
}