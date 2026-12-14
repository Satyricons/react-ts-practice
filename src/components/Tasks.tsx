import type { Dispatch, SetStateAction } from "react"
import type { Task } from "../types/task"

export function Tasks({ tasks, setTasks }: { tasks: Task[], setTasks: Dispatch<SetStateAction<Task[]>> }) {

  function toggleTask(id: number) {
    setTasks((prevTasks) => {
      return prevTasks.map(task => { return task.id === id ? { ...task, completed: !task.completed } : task })
    })
  }

  return (
    <ul>
      {tasks.map(({ id, title, completed, priority }) =>
        <li key={id}>
          <span>{id}</span>
          <span>{title}</span>
          <span onClick={() => { toggleTask(id) }}>{completed ? "Выполнено" : "Не выполнено"}</span>
          <span onClick={() => {}}>{priority}</span>          
        </li>
      )}
    </ul>
  )
}