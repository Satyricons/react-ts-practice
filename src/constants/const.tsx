import type { Task, Priority } from "../types/task";

export const API_URL =
  "https://script.google.com/macros/s/AKfycbyZsn5EnA_GIU3HFNn5VxwE38IgmoCAWfbwNzrh92xMZSrBVAQw4vtHyURrUioL4ugM/exec";

export const EXPORT_DATA: Task[] = [
  {
    id: 1,
    title: "Инициализация проекта на Vite + React + TypeScript",
    description:
      "Развёрнута базовая структура SPA-приложения на Vite с шаблоном react-ts, настроены строгие правила компилятора в tsconfig.json и проверена локальная сборка.",
    completed: true,
    priority: "high",
  },
  {
    id: 2,
    title: "Проектирование контракта данных Task и Priority",
    description:
      "В src/types/task.ts описаны строгие типы Priority ('low' | 'medium' | 'high') и интерфейс Task (id, title, description, completed, priority) без использования any.",
    completed: true,
    priority: "high",
  },
  {
    id: 3,
    title: "Двойные фигурные скобки и деструктуризация в параметрах",
    description:
      "В src/App.tsx и src/components/Tasks.tsx разобрали разницу между .map((elem) => elem.id) и деструктуризацией .map(({ id }) => id), а также синтаксис пропсов ({ tasks }: { tasks: Task[] }).",
    completed: true,
    priority: "medium",
  },
  {
    id: 4,
    title: "Иммутабельное обновление useState<Task[]> без лишних пропсов",
    description:
      "В src/components/Input.tsx применили функциональное обновление setTasks((prevTasks) => [...prevTasks, newTask]), убрав избыточные состояния count и id из родителя.",
    completed: true,
    priority: "high",
  },
  {
    id: 5,
    title: "Контролируемая форма добавления задач и отправка по Enter",
    description:
      "В src/components/Input.tsx реализована раскрывающаяся форма с автофокусом, обработчиком onSubmit с FormEvent и очисткой полей после добавления.",
    completed: true,
    priority: "medium",
  },
  {
    id: 6,
    title: "Навигация через NavLink с атрибутом end против обычного Link",
    description:
      "В src/components/Layout.tsx заменили Link на NavLink для автоматической подсветки активной вкладки классом .active, добавив атрибут end на корневой маршрут /.",
    completed: true,
    priority: "medium",
  },
  {
    id: 7,
    title: "Программная навигация useNavigate и редирект <Navigate replace />",
    description:
      "Разобрали различия между императивным вызовом useNavigate() внутри обработчиков событий и декларативным <Navigate replace />, перезаписывающим History API.",
    completed: true,
    priority: "high",
  },
  {
    id: 8,
    title: "Вложенные маршруты и общий каркас Layout с <Outlet />",
    description:
      "Вынесли верхнюю навигацию <nav>, счётчик задач и кнопку экспорта в компонент Layout.tsx с тегом <Outlet /> для рендера дочерних страниц.",
    completed: true,
    priority: "high",
  },
  {
    id: 9,
    title: "Архитектура Master-Detail через вложенный <Outlet /> в ActivePage",
    description:
      "Сделали маршрут task/:id дочерним внутри /, разместив левую панель списка (.master_pane) и правую карточку редактирования (.editTask) рядом друг с другом.",
    completed: false,
    priority: "high",
  },
  {
    id: 10,
    title: "Синхронизация номера страницы (?page=1) с URL через useSearchParams",
    description:
      "Реализовали нормализацию URL через useEffect с опцией { replace: true }, чтобы параметр ?page=1 всегда присутствовал при открытии главной страницы.",
    completed: false,
    priority: "high",
  },
  {
    id: 11,
    title: "Валидация невалидных параметров страницы (?page=abc, ?page=0, ?page=-3)",
    description:
      "Добавили проверку регулярным выражением /^\\d+$/ и Number(rawPage) >= 1, автоматически заменяя некорректные значения в URL на ?page=1 без засорения истории браузера.",
    completed: false,
    priority: "high",
  },
  {
    id: 12,
    title: "Обработка несуществующей страницы пагинации (?page=999)",
    description:
      "Реализовали проверку currentPage > totalPages при непустом списке задач с выводом сообщения об отсутствии страницы и ссылкой возврата на ?page=1.",
    completed: false,
    priority: "medium",
  },
  {
    id: 13,
    title: "Поисковая строка с хранением запроса в URL (?search=...)",
    description:
      "Убрали дублирование поискового запроса в useState, связав <input type='search'> напрямую с useSearchParams и сбрасывая страницу на page=1 при каждом изменении.",
    completed: false,
    priority: "high",
  },
  {
    id: 14,
    title: "Комбинированная фильтрация по приоритету (?priority=...) и поиску",
    description:
      "Объединили фильтрацию по селекту приоритета и регистронезависимому поиску по заголовку задачи с сохранением всех активных query-параметров через new URLSearchParams().",
    completed: false,
    priority: "medium",
  },
  {
    id: 15,
    title: "Клиентская пагинация списка задач и управление кнопками Назад/Вперёд",
    description:
      "Разбили отфильтрованный список на страницы по 4 элемента через .slice(), добавили блокировку кнопок на граничных страницах и отображение номера текущей страницы.",
    completed: false,
    priority: "medium",
  },
  {
    id: 16,
    title: "Сохранение query-параметров при открытии и закрытии деталей задачи",
    description:
      "Передали location.search при переходе в /task/:id и возврате на главную, чтобы выбранная страница (?page=2), поиск и фильтр не сбрасывались при работе с карточкой.",
    completed: false,
    priority: "high",
  },
  {
    id: 17,
    title: "Закрытие панели деталей по нажатию клавиши Escape",
    description:
      "Добавили в TaskDetailsPage подписку на событие keydown через useEffect с очисткой слушателя и программным переходом navigate({ pathname: '/', search: location.search }).",
    completed: false,
    priority: "medium",
  },
  {
    id: 18,
    title: "Замена небезопасного приведения типа as Priority на Type Guard",
    description:
      "Написали функцию-предикат isPriority(value: string): value is Priority для строгой проверки значений из <select> без использования оператора as.",
    completed: false,
    priority: "medium",
  },
  {
    id: 19,
    title: "Полноценная страница 404 (NotFoundPage) для неизвестных маршрутов",
    description:
      "Заменили редирект на главную в маршруте path='*' на компонент NotFoundPage с понятным сообщением и ссылкой возврата на /?page=1.",
    completed: false,
    priority: "high",
  },
  {
    id: 20,
    title: "Страница О проекте (AboutPage) с описанием архитектуры и стека",
    description:
      "Создали семантическую страницу /about внутри общего Layout с описанием принципа URL as Single Source of Truth и списка используемых технологий.",
    completed: false,
    priority: "low",
  },
  {
    id: 21,
    title: "Разработка REST API на Google Apps Script (doGet и doPost)",
    description:
      "Настроили серверный скрипт в Google Sheets для отдачи массива задач в JSON по GET-запросу и перезаписи строк таблицы по POST-запросу без preflight CORS ошибок.",
    completed: true,
    priority: "high",
  },
  {
    id: 22,
    title: "Загрузка данных из Google Sheets с защитой через AbortController",
    description:
      "Реализовали fetch-запрос в useEffect с обработкой isLoading, error, отменой устаревшего запроса в cleanup и проверкой !controller.signal.aborted в блоке finally.",
    completed: true,
    priority: "high",
  },
  {
    id: 23,
    title: "Разбор двойного запуска useEffect в React.StrictMode",
    description:
      "Протестировали жизненный цикл Setup -> Cleanup -> Setup в режиме разработки и убедились, что первый дублирующий запрос корректно отменяется со статусом canceled.",
    completed: true,
    priority: "low",
  },
  {
    id: 24,
    title: "Экспорт шаблонных данных в Google Таблицу из компонента Layout",
    description:
      "Реализовали асинхронную отправку массива EXPORT_DATA методом POST на эндпоинт Google Apps Script с обновлением состояния приложения без перезагрузки страницы.",
    completed: true,
    priority: "medium",
  },
  {
    id: 25,
    title: "Автоматическая синхронизация изменений задач с Google Таблицей",
    description:
      "Настроить отправку обновлённого массива tasks на сервер при добавлении, редактировании или смене статуса задачи, чтобы изменения сохранялись после F5.",
    completed: false,
    priority: "high",
  },
  {
    id: 26,
    title: "Добавление возможности удаления задачи из списка и таблицы",
    description:
      "Реализовать кнопку удаления карточки через иммутабельный метод .filter() с подтверждением и синхронизацией нового списка с бэкендом.",
    completed: false,
    priority: "low",
  },
  {
    id: 27,
    title: "Настройка SPA fallback для статического хостинга",
    description:
      "Добавить конфигурацию перенаправления всех вложенных маршрутов (/task/5, /archive, /about) на корневой index.html для корректной работы F5 на проде.",
    completed: false,
    priority: "medium",
  },
  {
    id: 28,
    title: "Настройка линтера Oxlint, форматтера Oxfmt и пре-коммит хуков Husky",
    description:
      "Установить и сконфигурировать Oxlint, Oxfmt и Husky для автоматической проверки стиля кода и отсутствия запрещённых конструкций перед каждым коммитом.",
    completed: false,
    priority: "high",
  },
  {
    id: 29,
    title: "Написание Unit-тестов роутинга и компонентов на Vitest + RTL",
    description:
      "Покрыть тестами с MemoryRouter и моками сети компоненты ActivePage, TaskDetailsPage и NotFoundPage до достижения метрик Statements >= 80%.",
    completed: false,
    priority: "high",
  },
  {
    id: 30,
    title: "Настройка E2E-тестирования на Playwright в папке e2e/",
    description:
      "Написать сквозные тесты для пагинации, поиска, открытия/закрытия деталей и страницы 404 с запуском против собранного билда через webServer.",
    completed: false,
    priority: "high",
  },
  {
    id: 31,
    title: "Ведение журнала архитектурных решений в CHANGELOG.md",
    description:
      "Зафиксировать хронологию выбора React Router, режима Declarative, схемы URL для пагинации и деталей, а также правила использования AI-помощника.",
    completed: false,
    priority: "medium",
  },
  {
    id: 32,
    title: "Подготовка к защите проекта и Live Coding сессии с ментором",
    description:
      "Повторить теорию History API, режимы React Router, стратегию URL as Single Source of Truth и отработать 5 типовых задач лайвкодинга.",
    completed: false,
    priority: "low",
  },
];

export const INITIAL_TASKS: Task[] = [];

export const PRIORITIES: Priority[] = ["low", "medium", "high"];
