import type { Task } from "../types/task";

export function Count({ tasks }: { tasks: Task[] }) {
  return (
    <>
      <p>Всего задач: {tasks.length}</p>
    </>
  );
}
