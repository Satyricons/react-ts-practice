// import { useState } from 'react'
import './App.css'
import type { Task } from './types/task'

function Profile() {
  return (
    <img
      src="https://i.imgur.com/MK3eW3Am.jpg"
      alt="Кэтрин Джонсон"
    />
  )
}

function App() {
  // const [count, setCount] = useState(0)
  const tasks: Task[] = [{ id: 1, title: "test", completed: false, priority: 'low' }]
  return (
    <>
      <ul>
        {tasks.map(({ id, title, completed, priority }) => 
           <li key={id}>{id} {title} {completed ? "Выполнено" : "Не выполнено"} {priority}</li>
        )}
      </ul>
      <Profile/>
    </>
  )
}

export default App