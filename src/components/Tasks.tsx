import type { Task } from "../types/task"

export function Tasks({ tasks }: { tasks: Task[] }) {
  return (
    <ul>
      {tasks.map(({ id, title, completed, priority }) =>
        <li key={id}>{id} {title} {completed ? "Выполнено" : "Не выполнено"} {priority}</li>
      )}
    </ul>
  )
}