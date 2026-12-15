import type { Task, Priority } from "../types/task";

export const INITIAL_TASKS: Task[] = [
    { id: 1, title: "Уборка", completed: false, priority: 'medium' },
    { id: 2, title: "Покупки", completed: false, priority: 'low' },
    { id: 3, title: "Просмотр новостей", completed: true, priority: 'high' },
    { id: 4, title: "Чтение", completed: true, priority: 'low' }
];
export const MAX_TASKS_COUNT = 99;

export const PRIORITIES: Priority[]=['low', 'medium', 'high']