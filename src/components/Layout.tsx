import { NavLink, Outlet } from "react-router-dom";
import type { Task } from "../types/task";
import { Count } from "./Count";

export function Layout({completedTasks, tasks}:{completedTasks:Task[], tasks:Task[]}){
    return <>
    <header>
        <nav>
          <NavLink to="/" end>Активные задачи</NavLink>
          {completedTasks.length > 0 && <NavLink to="/archive">Архив</NavLink>}
        </nav>
        <Count tasks={tasks} />
      </header>  
            <Outlet />
        </>
      
}