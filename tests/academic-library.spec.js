import { test, expect } from "@playwright/test";

test("academic library labels practice material accurately and filters it", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/index.html");
  await page.locator("#type").selectOption("Practice Set");
  await expect(page.locator("#studyGrid article")).toHaveCount(4);
  await expect(page.locator("#studyGrid")).toContainText("Practice Set");
  await expect(page.locator("#studyGrid")).not.toContainText("PYQ");
});

test("academic library exposes topics and learning outcomes", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/index.html");
  await page.locator("#studyGrid details").first().locator("summary").click();
  await expect(page.locator("#studyGrid details").first()).toContainText("Learning outcomes");
  await expect(page.locator("#studyGrid details").first()).toContainText("Prerequisites");
});

test("research catalogue has unique identifiers and provisional citation labels", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/index.html");
  const titles = await page.locator("#researchGrid h3").allTextContents();
  expect(new Set(titles).size).toBe(titles.length);
  await expect(page.getByRole("button", { name: "Copy reading note" }).first()).toBeVisible();
  await expect(page.locator("#researchGrid")).toContainText("pending verification");
});

test("all twelve subject guides expose a PDF link", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/study-notes.html");
  await expect(page.locator(".subject .pdf-link")).toHaveCount(12);
});

test("learning lab filters questions by subject and updates the question count", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/learn.html");
  await page.locator("#subjectFilter").selectOption("Engineering Mathematics");
  await expect(page.locator("#counter")).toHaveText("Question 1 of 4");
  await expect(page.locator("#topic")).toHaveText("Engineering Mathematics · Differentiation");
});
