import { test, expect } from "@playwright/test";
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
 for (let i=0; i<10 && await page.locator("#nextQuestion").textContent() !== "See session result"; i++) {
  await page.locator("#nextQuestion").click();
  await page.locator("#answerOptions input").first().check();
  await page.getByRole("button",{name:"Check answer"}).click();
 }
 await expect(page.locator("#nextQuestion")).toHaveText("See session result");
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

test("question bank has unique identifiers and valid answer indexes",async({page})=>{
 await page.goto("http://127.0.0.1:4173/academic.html");
 const result=await page.evaluate(async()=>{
  const {questionBank}=await import("/assets/js/question-bank.js");
  return {count:questionBank.length,ids:questionBank.map(q=>q.id),valid:questionBank.every(q=>q.answer>=0&&q.answer<q.options.length&&q.options.length>=2&&q.explanation.length>0)};
 });
 expect(result.count).toBe(44);
 expect(new Set(result.ids).size).toBe(result.count);
 expect(result.valid).toBeTruthy();
});

test("academic centre resource cards adapt to a narrow viewport",async({page})=>{
 await page.setViewportSize({width:320,height:780});
 await page.goto("http://127.0.0.1:4173/academic.html");
 await expect(page.locator("#resourceGrid .academic-resource").first()).toBeVisible();
 const widths=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,body:document.body.scrollWidth}));
 expect(widths.body).toBeLessThanOrEqual(widths.viewport+1);
});
