export function AboutPage() {
  return (
    <>
      <h2>О проекте</h2>
      <section className="about_page">
        Учебное одностраничное приложение (SPA) для управления задачами и отслеживания прогресса
        разработки. Приложение спроектировано по принципу URL as the Single Source of Truth: номер
        страницы, поисковый запрос, фильтры и открытая карточка задачи хранятся в адресной строке
        браузера, что позволяет делиться прямыми ссылками и корректно использовать историю
        навигации. Основные возможности:
      </section>
      <ul>
        <li>
          Master-Detail интерфейс: просмотр и редактирование деталей задачи рядом со списком без
          потери контекста.
        </li>
        <li>
          Синхронизация с URL: пагинация (?page=1), поиск и фильтрация по приоритету через
          query-параметры.
        </li>
        <li>
          Облачное хранение: загрузка и синхронизация данных через собственный REST API на базе
          Google Sheets и Google Apps Script.
        </li>
      </ul>
      <h3>Технологический стек:</h3>
      <ul>
        <li>Frontend: React 19, TypeScript (Strict Mode), Vite.</li>
        <li>
          Маршрутизация: React Router (вложенные маршруты, Outlet, useSearchParams, useParams).
        </li>
        <li>Backend / API: Google Apps Script + Google Sheets (GET / POST JSON API).</li>
        <li>
          Тестирование и качество кода: Vitest, React Testing Library, Playwright, Oxlint, Oxfmt,
          Husky.
        </li>
      </ul>
    </>
  );
}
