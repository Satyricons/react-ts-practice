import { useEffect, type Dispatch, type SetStateAction } from "react";
import type { Task } from "../types/task";
import { Input } from "./Input";
import { Tasks } from "./Tasks";
import { PRIORITIES } from "../constants/const";
import { Outlet, useSearchParams } from "react-router-dom";

export function ActivePage({ activeTasks, setTasks }: { activeTasks: Task[]; setTasks: Dispatch<SetStateAction<Task[]>> }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawPage = searchParams.get('page');
  const isValidPage = rawPage !== null && /^\d+$/.test(rawPage) && Number(rawPage) >= 1;
  const searchQuery = searchParams.get('search') ?? ''

  const currentPriority = searchParams.get("priority") ?? "all";
  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filteredTasks = activeTasks.filter((element) => {
    const matchesPriority = currentPriority === 'all' || element.priority === currentPriority;
    const matchesSearch = element.title.toLowerCase().includes(normalizedSearch);
    return matchesPriority && matchesSearch;
  });

  const PAGE_SIZE = 4;
  const currentPage = isValidPage ? Number(rawPage) : 1;
  const totalPages = Math.max(1, Math.ceil(filteredTasks.length / PAGE_SIZE));
  const paginatedTasks = filteredTasks.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);


  useEffect(() => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', '1');
    if (!isValidPage) { setSearchParams(nextParams, { replace: true }) }
  }, [isValidPage, searchParams, setSearchParams])



  return (
    <div className="master_detail">
      <div className="master_pane">
        <div className="filter_bar">
          <input type="search" placeholder="Поиск по задачам..." value={searchQuery} onChange={(e) => {
            const nextParams = new URLSearchParams(searchParams)
            e.target.value.trim() === '' ? nextParams.delete('search') : nextParams.set('search', e.target.value)
            setSearchParams(nextParams)
          }} />
          <label htmlFor="priority-filter">Приоритет:</label>
          <select
            id="priority-filter"
            className="filter_select"
            value={currentPriority}
            onChange={(e) => {
              const nextParams = new URLSearchParams(searchParams);
              e.target.value === 'all' ? nextParams.delete('priority') : nextParams.set('priority', e.target.value);
              nextParams.set('page', '1')
              setSearchParams(nextParams)
            }
            }
          >
            <option value="all">Все (All)</option>
            {PRIORITIES.map((element) => (
              <option value={element} key={element}>
                {element}
              </option>
            ))}
          </select>
        </div>

        {filteredTasks.length === 0 ? (
          <p className="empty_message">Активных задач нет</p>
        ) : (
          <Tasks tasks={filteredTasks} setTasks={setTasks} paginatedTasks ={paginatedTasks } />
        )}
        <Input setTasks={setTasks} />
      </div>
      <Outlet />
    </div>
  )
}
