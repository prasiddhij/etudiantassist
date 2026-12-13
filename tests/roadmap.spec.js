import { test, expect } from "@playwright/test";

test("engineering laboratory calculates matrix determinant and inverse",async({page})=>{
 await page.goto("http://127.0.0.1:4173/engineering-lab.html");
 await page.locator(".matrix-cell").nth(0).fill("1");
 await page.locator(".matrix-cell").nth(1).fill("2");
 await page.locator(".matrix-cell").nth(2).fill("3");
 await page.locator(".matrix-cell").nth(3).fill("4");
 await page.getByRole("button",{name:"Calculate determinant"}).click();
 await expect(page.locator("#matrixResult")).toContainText("Determinant = -2");
 await page.getByRole("button",{name:"Calculate inverse"}).click();
 await expect(page.locator("#matrixResult")).toContainText("-2");
});

test("numerical methods and Simpson integration return documented approximations",async({page})=>{
 await page.goto("http://127.0.0.1:4173/engineering-lab.html");
 await page.getByRole("button",{name:"Bisection"}).click();
 await expect(page.locator("#rootResult")).toContainText("1.414214");
 await page.getByRole("button",{name:"Approximate integral"}).click();
 await expect(page.locator("#integralResult")).toContainText("0.333333");
});

test("Regula Falsi and iterative linear-system solvers converge on reference examples",async({page})=>{
 await page.goto("http://127.0.0.1:4173/engineering-lab.html");
 await page.getByRole("button",{name:"Regula Falsi"}).click();
 await expect(page.locator("#rootResult")).toContainText("1.414213");
 await page.getByRole("button",{name:"Solve system"}).click();
 await expect(page.locator("#linearSystemResult")).toContainText("Converged");
 await expect(page.locator("#linearSystemResult")).toContainText("[1.00000003, 1.99999998, -1.00000001]");
 await page.locator("#linearMethod").selectOption("jacobi");
 await page.getByRole("button",{name:"Solve system"}).click();
 await expect(page.locator("#linearSystemResult")).toContainText("Converged");
});

test("circuit, mechanics and optics tools calculate within stated assumptions",async({page})=>{
 await page.goto("http://127.0.0.1:4173/engineering-lab.html");
 await page.getByRole("button",{name:"Calculate network"}).click();
 await expect(page.locator("#resistorResult")).toContainText("650 Ω");
 await page.getByRole("button",{name:"Resolve force"}).click();
 await expect(page.locator("#forceResult")).toContainText("Fₓ = 86.6025");
 await page.getByRole("button",{name:"Calculate acceptance"}).click();
 await expect(page.locator("#opticsResult")).toContainText("Numerical aperture");
});

test("stack and queue simulator preserve their distinct ordering rules",async({page})=>{
 await page.goto("http://127.0.0.1:4173/engineering-lab.html");
 await page.locator("#structureValue").fill("A");
 await page.locator("#insertValue").click();
 await page.locator("#structureValue").fill("B");
 await page.locator("#insertValue").click();
 await page.locator("#removeValue").click();
 await expect(page.locator("#structureResult")).toContainText("Removed: B");
 await page.locator("#structureType").selectOption("queue");
 await page.locator("#structureValue").fill("C");
 await page.locator("#insertValue").click();
 await page.locator("#removeValue").click();
 await expect(page.locator("#structureResult")).toContainText("Removed: A");
});

test("research catalogue distinguishes pending records from discovery entries",async({page})=>{
 await page.goto("http://127.0.0.1:4173/research-centre.html");
 await expect(page.locator("#catalogueStats")).toContainText("17 of 17");
 await expect(page.locator("#researchGrid")).toContainText("METADATA PENDING");
 await expect(page.locator("#researchGrid")).toContainText("DISCOVERY ENTRY");
 await expect(page.locator("#citationOutput")).toHaveValue("");
});

test("research metadata can be locally reviewed before citation drafting",async({page})=>{
 await page.goto("http://127.0.0.1:4173/research-centre.html");
 const first=page.locator(".research-card").first();
 await first.getByRole("button",{name:"Review metadata"}).click();
 await page.locator('input[name="venue"]').fill("Conference or journal venue checked against publisher");
 await page.locator('input[name="sourceUrl"]').fill("https://arxiv.org/abs/1706.03762");
 await page.locator("#reviewForm input[type=checkbox]").check();
 await page.getByRole("button",{name:"Save local review"}).click();
 await expect(page.locator("#researchGrid")).toContainText("LOCALLY REVIEWED");
 await page.getByRole("button",{name:"Prepare citation"}).click();
 await expect(page.locator("#citationOutput")).toHaveValue(/Attention Is All You Need/);
});

test("literature matrix saves notes and exports a CSV",async({page})=>{
 await page.goto("http://127.0.0.1:4173/research-centre.html");
 await page.locator("#noteSource").fill("Example source");
 await page.locator("#noteQuestion").fill("What is evaluated?");
 await page.locator("#noteMethod").fill("Comparative analysis");
 await page.locator("#noteFinding").fill("Baseline performs consistently");
 await page.locator("#noteLimitations").fill("Limited sample");
 await page.getByRole("button",{name:"Save literature note"}).click();
 await expect(page.locator("#notesList")).toContainText("Example source");
 const download=page.waitForEvent("download");
 await page.getByRole("button",{name:"Export literature matrix (CSV)"}).click();
 expect((await download).suggestedFilename()).toContain(".csv");
});

test("project studio contains ten detailed guides and preserves milestone progress",async({page})=>{
 await page.goto("http://127.0.0.1:4173/project-studio.html");
 await expect(page.locator("#projectList button")).toHaveCount(10);
 await page.locator("#projectSearch").fill("Structural Beam Analysis");
 await page.getByRole("button",{name:/Structural Beam Analysis Visualiser/}).click();
 await expect(page.locator("#projectDetail")).toContainText("Testing strategy");
 await expect(page.locator("#projectDetail")).toContainText("Not suitable for real structural design");
 await page.locator("#projectDetail .project-checklist input").first().check();
 await page.reload();
 await page.locator("#projectSearch").fill("Structural Beam Analysis");
 await page.getByRole("button",{name:/Structural Beam Analysis Visualiser/}).click();
 await expect(page.locator("#projectDetail .project-checklist input").first()).toBeChecked();
});

test("workspace backup merges imported data without deleting existing tasks",async({page})=>{
 await page.addInitScript(()=>{
  localStorage.setItem("etudiantassist-workspace-v1",JSON.stringify({tasks:[{id:"existing",title:"Existing task",subject:"Maths",due:"",priority:"Normal",done:false}],attempts:[],notes:[],savedProjects:[],skills:{},theme:"dark",lastView:"dashboard"}));
 });
 await page.goto("http://127.0.0.1:4173/workspace.html");
 await page.locator('[data-view="dashboard"]').click();
 await page.getByRole("button",{name:"Import and merge backup"}).click();
 const backup={format:"etudiantassist-local-backup",version:1,workspace:{tasks:[{id:"imported",title:"Imported task",subject:"Physics",due:"",priority:"High",done:false}],attempts:[],notes:[],savedProjects:[],skills:{},theme:"dark"},bookmarks:["s1"],academicAttempts:[],researchReviews:{},literatureMatrix:[]};
 await page.locator("#workspaceImportFile").setInputFiles({name:"backup.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(backup))});
 await expect(page.locator("#wsToast")).toContainText("Backup merged");
 await expect(page.locator("#workspaceContent")).toContainText("Existing task");
 await expect(page.locator("#workspaceContent")).toContainText("Imported task");
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("etudiantassist-bookmarks")||"[]"));
 expect(saved).toContain("s1");
});

test("roadmap pages do not overflow a 320px viewport",async({page})=>{
 for(const path of ["/engineering-lab.html","/research-centre.html","/project-studio.html"]){
  await page.setViewportSize({width:320,height:780});
  await page.goto("http://127.0.0.1:4173"+path);
  const sizes=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,body:document.body.scrollWidth}));
  expect(sizes.body, path).toBeLessThanOrEqual(sizes.viewport+1);
 }
});
