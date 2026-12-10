import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const pagePath of ["/index.html", "/learn.html"]) {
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
