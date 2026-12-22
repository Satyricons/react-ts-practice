import { expect, test } from "@playwright/test";

const MOCK_TASKS = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  title: `Задача для E2E №${index + 1}`,
  description: `Описание задачи №${index + 1}`,
  completed: false,
  priority: index % 2 === 0 ? "high" : "low",
}));

test.describe("Task Tracker E2E", () => {
  test.beforeEach(async ({ page }) => {
    await page.route(/script\.google\.com/, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(MOCK_TASKS),
      });
    });
  });

  test("paginates forward and supports browser Back button", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\?page=1/);
    await expect(page.getByText("Задача для E2E №1")).toBeVisible();

    await page.getByRole("button", { name: /Вперед/i }).click();
    await expect(page).toHaveURL(/\?page=2/);
    await expect(page.getByText("Задача для E2E №5")).toBeVisible();

    await page.goBack();
    await expect(page).toHaveURL(/\?page=1/);
    await expect(page.getByText("Задача для E2E №1")).toBeVisible();
  });

  test("opens and closes task details while preserving query params", async ({ page }) => {
    await page.goto("/?page=2");
    await page.getByRole("button", { name: "Редактировать задачу 5" }).click();

    await expect(page).toHaveURL(/\/task\/5\?page=2/);
    await expect(page.getByRole("heading", { name: /Редактирование задачи/i })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page).toHaveURL(/\/\?page=2/);
    await expect(page.getByRole("heading", { name: /Редактирование задачи/i })).toBeHidden();
  });

  test("searches tasks and resets page to 1", async ({ page }) => {
    await page.goto("/?page=2");
    const searchInput = page.getByPlaceholder(/Поиск по задачам/i);

    await searchInput.fill("№6");
    await expect(page).toHaveURL(/\?page=1&search=%E2%84%966|\?search=%E2%84%966&page=1/);
    await expect(page.getByText("Задача для E2E №6")).toBeVisible();
  });

  test("renders 404 page on unknown route", async ({ page }) => {
    await page.goto("/unknown-route");
    await expect(page.getByText(/404/i)).toBeVisible();
  });
});
