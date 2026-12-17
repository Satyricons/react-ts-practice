import './App.css'
import { useState } from 'react'
import { INITIAL_TASKS } from './constants/const'
import type { Task } from './types/task'
import { Route, Routes, Navigate } from 'react-router-dom'
import { ArchivePage } from './components/ArchivePage'
import { ActivePage } from './components/ActivePage'
import { TaskDetailsPage } from './components/TaskDetailsPage'
import { Layout } from './components/Layout'

function App() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const activeTasks = tasks.filter(task => task.completed === false);
  const completedTasks = tasks.filter(task => task.completed === true);

  return <>
    <Routes>

      <Route element={<Layout completedTasks={completedTasks} tasks={tasks} />}>
        <Route path="/" element={<ActivePage activeTasks={activeTasks} setTasks={setTasks} />} />
        <Route path="/archive" element={<ArchivePage completedTasks={completedTasks} setTasks={setTasks} />} />
      </Route>      

      <Route path="/task/:id" element={<TaskDetailsPage tasks={tasks} setTasks={setTasks} />} />
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  </>
}

export default App