import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const pagePath of ["/index.html", "/learn.html", "/workspace.html", "/academic.html", "/engineering-lab.html", "/research-centre.html", "/project-studio.html"]) {
  test(`WCAG scan: ${pagePath}`, async ({ page }) => {
    await page.goto(`http://127.0.0.1:4173${pagePath}`);
    const results = await new AxeBuilder({ page }).withTags([
      "wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"
    ]).analyze();
    expect(results.violations).toEqual([]);
  });
}

test("learning lab can be completed using keyboard controls", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/learn.html");
  await expect(page.getByRole("heading", { name: /learning lab/i })).toBeVisible();
  await page.getByLabel("Queue").check();
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.getByRole("status")).toContainText("Correct");
  await expect(page.getByRole("button", { name: /next question/i })).toBeFocused();
});

test("workspace SGPA calculator validates and calculates an average", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/workspace.html");
  await page.getByRole("button", { name: /calculators/i }).click();
  await page.locator("#gpaValues").fill("8, 9, 7");
  await page.getByRole("button", { name: "Calculate", exact: true }).click();
  await expect(page.locator("#gpaResult")).toContainText("8.00 / 10");
});

test("workspace planner saves and displays a study task", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/workspace.html");
  await page.getByRole("button", { name: /academic planner/i }).click();
  await page.locator("#taskTitle").fill("Revise matrices");
  await page.locator("#taskSubject").fill("Engineering Mathematics");
  await page.getByRole("button", { name: "Add to planner" }).click();
  await expect(page.getByText("Revise matrices")).toBeVisible();
});

test("workspace examination centre provides immediate quiz feedback", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/workspace.html");
  await page.getByRole("button", { name: /examination centre/i }).click();
  await page.getByRole("button", { name: "Start practice" }).click();
  await page.locator(".ws-option input").first().check();
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.locator("#quizFeedback")).toBeVisible();
});

test("workspace quadratic solver returns both real roots", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/workspace.html");
  await page.getByRole("button", { name: /calculators/i }).click();
  await page.locator("#quadA").fill("1");
  await page.locator("#quadB").fill("-5");
  await page.locator("#quadC").fill("6");
  await page.getByRole("button", { name: "Solve equation" }).click();
  await expect(page.locator("#quadResult")).toContainText("x₁ = 3");
  await expect(page.locator("#quadResult")).toContainText("x₂ = 2");
});

test("project studio creates an editable Mermaid architecture starter", async ({ page }) => {
  await page.goto("http://127.0.0.1:4173/workspace.html");
  await page.getByRole("button", { name: /project studio/i }).click();
  await page.getByRole("button", { name: "Generate Mermaid diagram" }).click();
  await expect(page.locator("#diagramOutput")).toHaveValue(/flowchart TD/);
});
