import { studyMaterials } from "./data.js";
import { questionBank } from "./question-bank.js";
const $=id=>document.getElementById(id);
const read=(key,fallback)=>{try{const v=JSON.parse(localStorage.getItem(key)||"null");return v===null?fallback:v}catch{return fallback}};
const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
const pdfFiles={
s1:"01_Programming_Fundamentals_Structured_Notes.pdf",
s2:"02_Engineering_Mathematics_I_Formula_Sheet.pdf",
s3:"03_Data_Structures_Practice_Questions.pdf",
s4:"04_Digital_Electronics_Revision_Notes.pdf",
s5:"05_Network_Theory_Formula_Sheet.pdf",
s6:"06_Electronic_Devices_Practice_Set.pdf",
s7:"07_Engineering_Mechanics_Worked_Concepts.pdf",
s8:"08_Thermodynamics_Formula_Sheet.pdf",
s9:"09_Fluid_Mechanics_Practice_Questions.pdf",
s10:"10_Building_Materials_Study_Notes.pdf",
s11:"11_Surveying_Formula_Sheet.pdf",
s12:"12_Structural_Analysis_Practice_Set.pdf"
};
function themeInit(){const root=document.documentElement;const saved=localStorage.getItem("etudiantassist-theme");if(saved==="light"||saved==="dark")root.dataset.theme=saved;const b=$("themeToggle");const sync=()=>{b.textContent=root.dataset.theme==="dark"?"☀":"☾";b.setAttribute("aria-label",root.dataset.theme==="dark"?"Switch to light mode":"Switch to dark mode")};sync();b.addEventListener("click",()=>{root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";localStorage.setItem("etudiantassist-theme",root.dataset.theme);sync()})}
function renderResources(){
 const q=$("resourceSearch").value.trim().toLowerCase(),branch=$("branchFilter").value,semester=$("semesterFilter").value,type=$("typeFilter").value;
 const rows=studyMaterials.filter(x=>(!q||(x.title+" "+x.subject+" "+x.description).toLowerCase().includes(q))&&(!branch||x.branch===branch)&&(!semester||String(x.semester)===semester)&&(!type||x.type===type));
 const grid=$("resourceGrid");grid.replaceChildren();
 rows.forEach(item=>{
  const article=document.createElement("article");article.className="academic-resource";
  const tag=document.createElement("span");tag.className="tag";tag.textContent=item.branch+" · SEM "+item.semester;
  const heading=document.createElement("h3");heading.textContent=item.title;
  const desc=document.createElement("p");desc.textContent=item.description;
  const meta=document.createElement("div");meta.className="resource-meta";meta.textContent=item.subject+" · "+item.type;
  const actions=document.createElement("div");actions.className="resource-actions";
  const link=document.createElement("a");link.href=pdfFiles[item.id]||("study-notes.html#"+encodeURIComponent(item.id));link.target="_blank";link.rel="noopener noreferrer";link.textContent="Open study PDF ↗";
  const save=document.createElement("button");save.type="button";save.className="bookmark";save.textContent=read("etudiantassist-bookmarks",[]).includes(item.id)?"★ Saved":"☆ Save";save.setAttribute("aria-pressed",String(read("etudiantassist-bookmarks",[]).includes(item.id)));
  save.addEventListener("click",()=>{const ids=read("etudiantassist-bookmarks",[]);const next=ids.includes(item.id)?ids.filter(x=>x!==item.id):[...ids,item.id];write("etudiantassist-bookmarks",next);save.textContent=next.includes(item.id)?"★ Saved":"☆ Save";save.setAttribute("aria-pressed",String(next.includes(item.id)))});
  actions.append(link,save);article.append(tag,heading,desc,meta,actions);grid.append(article);
 });
 $("resourceResultCount").textContent="Showing "+rows.length+" of "+studyMaterials.length+" resources";
}
let session={questions:[],position:0,correct:0,answered:0,locked:false,branch:"",subject:""};
function updateSubjects(){
 const branch=$("quizBranch").value,select=$("quizSubject").value;
 const subjects=[...new Set(questionBank.filter(q=>!branch||q.branch===branch).map(q=>q.subject))].sort();
 $("quizSubject").replaceChildren(new Option("All subjects",""),...subjects.map(s=>new Option(s,s)));
 if(subjects.includes(select))$("quizSubject").value=select;
}
function renderHistory(){
 const history=read("etudiantassist-academic-attempts",[]),el=$("practiceHistory");el.replaceChildren();
 if(!history.length){el.textContent="No sessions recorded yet.";return}
 history.slice(0,4).forEach(item=>{const row=document.createElement("div");row.className="practice-history-item";row.textContent=item.date+" · "+item.subject+" · "+item.score+"/"+item.total;el.append(row)});
}
function renderQuestion(){
 const q=session.questions[session.position];session.locked=false;
 $("questionTopic").textContent=q.subject+" · "+q.topic;
 $("questionCounter").textContent="Question "+(session.position+1)+" of "+session.questions.length;
 $("questionHeading").textContent=q.question;
 const options=$("answerOptions");options.replaceChildren();const legend=document.createElement("legend");legend.className="small";legend.textContent="Select one answer";options.append(legend);
 q.options.forEach((option,index)=>{const label=document.createElement("label");label.className="academic-option";const input=document.createElement("input");input.type="radio";input.name="academicAnswer";input.value=String(index);const text=document.createElement("span");text.textContent=option;label.append(input,text);options.append(label)});
 $("checkAnswer").disabled=true;$("nextQuestion").hidden=true;$("answerFeedback").hidden=true;
 $("quizProgress").setAttribute("aria-valuemax",String(session.questions.length));$("quizProgress").setAttribute("aria-valuenow",String(session.answered));$("quizProgressFill").style.width=(session.answered/session.questions.length*100)+"%";
 $("sessionScore").textContent="Score: "+session.correct+" / "+session.answered;
 options.querySelectorAll("input").forEach(input=>input.addEventListener("change",()=>$("checkAnswer").disabled=false));
}
function finishSession(){
 const total=session.questions.length,score=session.correct;
 $("questionTopic").textContent="SESSION COMPLETE";$("questionCounter").textContent=total+" questions";
 $("questionHeading").textContent="Practice session complete";
 $("answerOptions").replaceChildren();$("checkAnswer").hidden=true;$("nextQuestion").hidden=true;
 const feedback=$("answerFeedback");feedback.hidden=false;feedback.replaceChildren();
 const strong=document.createElement("strong");strong.textContent="Result: "+score+" / "+total;
 const detail=document.createElement("span");detail.textContent=" Review the explanations during future practice and revisit topics where you were uncertain.";
 feedback.append(strong,detail);
 $("quizProgress").setAttribute("aria-valuenow",String(total));$("quizProgressFill").style.width="100%";
 $("sessionScore").textContent="Final score: "+score+" / "+total;
 const history=read("etudiantassist-academic-attempts",[]);
 history.unshift({date:new Date().toISOString().slice(0,10),branch:session.branch||"All branches",subject:session.subject||"Mixed subjects",score,total});
 write("etudiantassist-academic-attempts",history.slice(0,20));renderHistory();
 $("nextQuestion").hidden=false;$("nextQuestion").textContent="Start another session";$("nextQuestion").dataset.restart="true";
}
function startPractice(){
 const branch=$("quizBranch").value,subject=$("quizSubject").value,difficulty=$("quizDifficulty").value;
 const pool=questionBank.filter(q=>(!branch||q.branch===branch)&&(!subject||q.subject===subject)&&(!difficulty||q.difficulty===difficulty));
 if(!pool.length){$("questionHeading").textContent="No questions match these filters. Choose another subject or difficulty.";return}
 session={questions:pool.slice(),position:0,correct:0,answered:0,locked:false,branch,subject};
 $("checkAnswer").hidden=false;$("nextQuestion").dataset.restart="false";$("nextQuestion").textContent="Next question";renderQuestion();
}
$("resourceSearch").addEventListener("input",renderResources);
["branchFilter","semesterFilter","typeFilter"].forEach(id=>$(id).addEventListener("change",renderResources));
$("quizBranch").addEventListener("change",updateSubjects);
$("startPractice").addEventListener("click",startPractice);
$("answerForm").addEventListener("submit",event=>{
 event.preventDefault();if(session.locked||!session.questions.length)return;
 const chosen=$("answerOptions").querySelector('input[name="academicAnswer"]:checked');if(!chosen)return;
 session.locked=true;session.answered++;
 const q=session.questions[session.position],correct=Number(chosen.value)===q.answer;if(correct)session.correct++;
 $("answerOptions").querySelectorAll("input").forEach(input=>input.disabled=true);
 const feedback=$("answerFeedback");feedback.hidden=false;feedback.replaceChildren();
 const strong=document.createElement("strong");strong.textContent=correct?"Correct.":"Review this concept.";
 const detail=document.createElement("span");detail.textContent=q.explanation;feedback.append(strong,detail);
 $("checkAnswer").disabled=true;$("nextQuestion").hidden=false;
 $("nextQuestion").textContent=session.position===session.questions.length-1?"See session result":"Next question";
 $("quizProgress").setAttribute("aria-valuenow",String(session.answered));$("quizProgressFill").style.width=(session.answered/session.questions.length*100)+"%";
 $("sessionScore").textContent="Score: "+session.correct+" / "+session.answered;
 $("nextQuestion").focus();
});
$("nextQuestion").addEventListener("click",()=>{
 if($("nextQuestion").dataset.restart==="true"){startPractice();return}
 if(session.position<session.questions.length-1){session.position++;renderQuestion()}else finishSession();
});
$("questionCount").textContent=questionBank.length;\nthemeInit();updateSubjects();renderResources();renderHistory();
