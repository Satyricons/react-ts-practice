import './App.css'
import { useState } from 'react'
import { INITIAL_TASKS} from './constants/const'
import type { Task } from './types/task'
import { Tasks } from './components/Tasks'
import { Input } from './components/Input'
import { Count } from './components/Count'


function App() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  return (
    <>
      <Count tasks={tasks} />
      <Tasks tasks={tasks} />
      <Input tasks={tasks} setTasks={setTasks}
      />
    </>
  )
}

export default App