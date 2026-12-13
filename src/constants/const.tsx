import type { Task } from "../types/task";
export const INITIAL_TASKS: Task[] = [{ id: 1, title: "Уборка", completed: false, priority: 'medium' }, { id: 2, title: "Покупки", completed: false, priority: 'low' }];
export const MAX_TASKS_COUNT = 99;