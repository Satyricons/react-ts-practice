import type { Task, Priority } from "../types/task";

export const API_URL = "https://script.google.com/macros/s/AKfycbwhPZwQWpO_abMuhfwCnm8Hc__vhNv7KDfdwjcea1UfHBlFlHCbz_JvDtSX75Nz2Ly8/exec";

// export const INITIAL_TASKS: Task[] = [
//   {
//     id: 1,
//     title: "Двойные фигурные скобки и деструктуризация в параметрах",
//     description:
//       "В src/App.tsx и src/components/Tasks.tsx разобрали разницу между .map((elem) => elem.id) и деструктуризацией .map(({ id }) => id), а также зачем в пропсах ({ tasks }: { tasks: Task[] }) первые скобки достают свойство (JS), а вторые описывают тип объекта (TS).",
//     completed: true,
//     priority: "medium",
//   },
//   {
//     id: 2,
//     title: "Работа useState<Task[]> и функциональное обновление без лишних пропсов",
//     description:
//       "В src/App.tsx и src/components/Input.tsx разобрали иммутабельное обновление массива через spread ([...prevTasks, newTask]), убрали избыточные состояния count и id, а вычисление нового id перенесли внутрь setTasks((prevTasks) => ...), избавившись от пропса tasks в Input.",
//     completed: true,
//     priority: "high",
//   },
//   {
//     id: 3,
//     title: "NavLink с атрибутом end против обычного Link",
//     description:
//       "В src/App.tsx и src/App.css выяснили, почему Link не умеет подсвечивать текущую вкладку, как NavLink добавляет класс .active и зачем нужен атрибут end на пути /, чтобы главная вкладка не подсвечивалась одновременно с /archive.",
//     completed: true,
//     priority: "medium",
//   },
//   {
//     id: 4,
//     title: "Программный переход useNavigate и редирект <Navigate replace />",
//     description:
//       "В src/App.tsx и src/components/ArchivePage.tsx разобрали, как флаг replace перезаписывает историю браузера и спасает от бесконечной петли при нажатии кнопки «Назад», а в src/components/Tasks.tsx применили useNavigate() для автоперехода в /archive при выполнении задачи.",
//     completed: true,
//     priority: "high",
//   },
//   {
//     id: 5,
//     title: "Фильтрация через useSearchParams и контролируемый <select>",
//     description:
//       "В src/components/ActivePage.tsx связали выпадающий список с URL (?priority=...) через e.target.value и setSearchParams, разобрали, почему у select в DevTools нет HTML-атрибута value и как value={currentPriority} сохраняет выбранный фильтр после F5.",
//     completed: true,
//     priority: "high",
//   },
//   {
//     id: 6,
//     title: "Динамический маршрут /task/:id и хук useParams",
//     description:
//       "В src/components/TaskDetailsPage.tsx выяснили, почему useParams возвращает объект (распаковка через { id }), привели строку к числу через Number(id), заменили поиск по индексу на .find() и убрали дублирующие useState, привязав input и select напрямую к task.title и task.priority.",
//     completed: true,
//     priority: "high",
//   },
//   {
//     id: 7,
//     title: "Раскрывающаяся форма, отправка по Enter и поле description",
//     description:
//       "В src/components/Input.tsx добавили состояние isOpen, автофокус, единый обработчик формы onSubmit с FormEvent (убрав ошибочную проверку e.key и дублирующий onClick), а также расширили интерфейс Task в src/types/task.ts полем description и стилизовали карточки в src/App.css.",
//     completed: true,
//     priority: "medium",
//   },
//   {
//     id: 8,
//     title: "Вложенные маршруты и общий каркас Layout с <Outlet />",
//     description:
//       "Вынести верхнюю навигацию <nav> и счётчик <Count /> из src/App.tsx в отдельный компонент Layout.tsx с тегом <Outlet />, чтобы шапка отображалась только на / и /archive, а страница редактирования /task/:id открывалась без лишнего меню.",
//     completed: false,
//     priority: "low",
//   },
//   {
//     id: 9,
//     title: "Сохранение задач в localStorage через useEffect",
//     description:
//       "Добавить в src/App.tsx ленивую инициализацию useState из localStorage и синхронизацию через хук useEffect, чтобы созданные задачи, смена статусов и правки description не сбрасывались при перезагрузке страницы.",
//     completed: false,
//     priority: "high",
//   },
// ];

export const INITIAL_TASKS: Task[] =[];

export const MAX_TASKS_COUNT = 99;

export const PRIORITIES: Priority[] = ["low", "medium", "high"];
