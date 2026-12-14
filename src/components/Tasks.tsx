import type { Dispatch, SetStateAction } from "react"
import type { Task } from "../types/task"
import { useNavigate } from "react-router-dom";

export function Tasks({ tasks, setTasks }: { tasks: Task[], setTasks: Dispatch<SetStateAction<Task[]>> }) {
  const navigate = useNavigate();

  function toggleTask(id: number, completed: boolean) {
    
    setTasks((prevTasks) => {
      return prevTasks.map(task => { return task.id === id ? { ...task, completed: !task.completed } : task })
    })

    !completed && navigate('/archive')

  }

  return (
    <ul>
      {tasks.map(({ id, title, completed, priority }) =>
        <li key={id}>
          <span>{id}</span>
          <span>{title}</span>
          <span onClick={() => { toggleTask(id, completed) }}>{completed ? "Выполнено" : "Не выполнено"}</span>
          <span onClick={() => {}}>{priority}</span>          
        </li>
      )}
    </ul>
  )
}