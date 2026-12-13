import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const pagePath of ["/index.html", "/learn.html", "/workspace.html", "/academic.html"]) {
  test(`WCAG scan: ${pagePath}`, async ({ page }) => {
    await page.goto(`http://127.0.0.1:4173${pagePath}`);
    const results = await new AxeBuilder({ page }).withTags([
      "wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"
    ]).analyze();
    expect(results.violations).toEqual([]);
  });
}

test("academic centre filters existing resources", async ({page})=>{
 await page.goto("http://127.0.0.1:4173/academic.html");
 await page.locator("#branchFilter").selectOption("ECE");
 await expect(page.locator("#resourceGrid .academic-resource")).toHaveCount(3);
 await page.locator("#resourceSearch").fill("network");
 await expect(page.locator("#resourceGrid .academic-resource")).toHaveCount(1);
 await expect(page.locator("#resourceGrid")).toContainText("Network Theory");
});

test("academic practice provides answer feedback and records a session",async({page})=>{
 await page.goto("http://127.0.0.1:4173/academic.html");
 await page.locator("#quizBranch").selectOption("ECE");
 await page.locator("#quizSubject").selectOption("Network Theory");
 await page.getByRole("button",{name:"Start practice"}).click();
 await expect(page.locator("#questionHeading")).toBeVisible();
 await page.locator("#answerOptions input").nth(1).check();
 await page.getByRole("button",{name:"Check answer"}).click();
 await expect(page.locator("#answerFeedback")).toBeVisible();
 await page.getByRole("button",{name:"Next question"}).click();
 await expect(page.locator("#questionHeading")).toContainText("Two ideal resistors");
 await page.locator("#answerOptions input").nth(2).check();
 await page.getByRole("button",{name:"Check answer"}).click();
 await page.getByRole("button",{name:"See session result"}).click();
 await expect(page.locator("#questionHeading")).toContainText("Practice session complete");
 await expect(page.locator("#practiceHistory")).toContainText("Network Theory");
});

test("academic centre theme toggle updates shared theme preference",async({page})=>{
 await page.goto("http://127.0.0.1:4173/academic.html");
 await page.locator("#themeToggle").click();
 await expect(page.locator("html")).toHaveAttribute("data-theme","light");
 await expect(page.locator("#themeToggle")).toHaveAttribute("aria-label","Switch to dark mode");
});

test("academic centre bookmark uses existing portal bookmark storage",async({page})=>{
 await page.goto("http://127.0.0.1:4173/academic.html");
 await page.locator(".academic-resource .bookmark").first().click();
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("etudiantassist-bookmarks")||"[]"));
 expect(saved).toContain("s1");
});
