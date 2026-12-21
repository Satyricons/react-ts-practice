import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { EXPORT_DATA } from "./constants/const";

const activeMockTasks = EXPORT_DATA.filter((task) => !task.completed);

function mockFetch(data: unknown, status = 200) {
  vi.spyOn(globalThis, "fetch").mockImplementation(() =>
    Promise.resolve(
      new Response(JSON.stringify(data), {
        status,
        headers: { "Content-Type": "application/json" },
      }),
    ),
  );
}

describe("App routing, filtering, pagination and details", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders active tasks, paginates and filters by search and priority", async () => {
    const user = userEvent.setup();
    mockFetch(activeMockTasks);

    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Загрузка задач/i)).toBeInTheDocument();
    expect(await screen.findByText(activeMockTasks[0].title)).toBeInTheDocument();
    expect(screen.queryByText(activeMockTasks[4].title)).not.toBeInTheDocument();

    // Переход на 2-ю страницу пагинации
    await user.click(screen.getByRole("button", { name: /Вперед/i }));
    expect(await screen.findByText(activeMockTasks[4].title)).toBeInTheDocument();

    // Поиск по названию сбрасывает на 1-ю страницу и фильтрует список
    const searchInput = screen.getByPlaceholderText(/Поиск по задачам/i);
    await user.type(searchInput, "Escape");
    expect(
      await screen.findByText(/Закрытие панели деталей по нажатию клавиши Escape/i),
    ).toBeInTheDocument();

    // Фильтр по приоритету
    await user.clear(searchInput);
    await user.selectOptions(screen.getByLabelText(/Приоритет/i), "low");
    expect(await screen.findByText(/Страница О проекте/i)).toBeInTheDocument();
  });

  it("opens task details in Master-Detail, edits fields and closes on Escape", async () => {
    const user = userEvent.setup();
    mockFetch(activeMockTasks);

    render(
      <MemoryRouter initialEntries={["/?page=1"]}>
        <App />
      </MemoryRouter>,
    );

    await screen.findByText(activeMockTasks[0].title);
    await user.click(
      screen.getByRole("button", { name: `Редактировать задачу ${activeMockTasks[0].id}` }),
    );

    expect(await screen.findByText(/Редактирование задачи/i)).toBeInTheDocument();

    const titleInput = screen.getByLabelText(/Название/i);
    await user.clear(titleInput);
    await user.type(titleInput, "Обновлённый заголовок");
    expect(titleInput).toHaveValue("Обновлённый заголовок");

    const descInput = screen.getByLabelText(/Описание/i);
    await user.clear(descInput);
    await user.type(descInput, "Новое описание");
    expect(descInput).toHaveValue("Новое описание");

    const prioritySelects = screen.getAllByLabelText(/Приоритет/i);
    await user.selectOptions(prioritySelects[1], "low");

    // Закрытие по Escape
    await user.keyboard("{Escape}");
    expect(screen.queryByText(/Редактирование задачи/i)).not.toBeInTheDocument();
  });

  it("adds a new task, toggles completion to archive, searches archive and navigates to About", async () => {
    const user = userEvent.setup();
    mockFetch(activeMockTasks);

    render(
      <MemoryRouter initialEntries={["/?page=1"]}>
        <App />
      </MemoryRouter>,
    );

    await screen.findByText(activeMockTasks[0].title);

    // Открытие формы и добавление новой задачи
    await user.click(screen.getByRole("button", { name: "➕" }));
    await user.type(
      screen.getByPlaceholderText(/Введите название задачи/i),
      "Новая тестовая задача",
    );
    await user.click(screen.getByRole("button", { name: /Добавить/i }));
    expect(
      await screen.findByText(`Всего задач: ${activeMockTasks.length + 1}`),
    ).toBeInTheDocument();

    // Выполнение задачи и переход в Архив
    const statusButtons = screen.getAllByRole("button", { name: /Не выполнено/i });
    await user.click(statusButtons[0]);
    expect(await screen.findByRole("button", { name: /Выполнено/i })).toBeInTheDocument();

    // Проверка поиска и очистки в Архиве
    const archiveSearch = screen.getByPlaceholderText(/Поиск в архиве/i);
    await user.type(archiveSearch, "Несуществующая задача");
    expect(screen.queryByRole("button", { name: /Выполнено/i })).not.toBeInTheDocument();
    await user.clear(archiveSearch);
    expect(await screen.findByRole("button", { name: /Выполнено/i })).toBeInTheDocument();

    // Переход на страницу О проекте
    await user.click(screen.getByRole("link", { name: /О проекте/i }));
    expect(await screen.findByRole("heading", { name: /О проекте/i })).toBeInTheDocument();
  });

  it("renders 404 page on unknown route and handles ?page=999", async () => {
    mockFetch(activeMockTasks);

    const { unmount } = render(
      <MemoryRouter initialEntries={["/non-existent-page"]}>
        <App />
      </MemoryRouter>,
    );

    expect(await screen.findByText(/404/i)).toBeInTheDocument();
    unmount();

    mockFetch(activeMockTasks);
    render(
      <MemoryRouter initialEntries={["/?page=999"]}>
        <App />
      </MemoryRouter>,
    );

    expect(await screen.findByText(/Страница не найдена/i)).toBeInTheDocument();
  });

  it("renders error message when API request fails", async () => {
    mockFetch(null, 500);

    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>,
    );

    expect(await screen.findByText(/Ошибка загрузки: 500/i)).toBeInTheDocument();
  });
});
