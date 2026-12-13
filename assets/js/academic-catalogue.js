import { studyMaterials as sourceMaterials, projects, papers as sourcePapers } from "./data.js";

const subjectDetails = {
  s1: { topics: ["Algorithms and flowcharts", "Variables and data types", "Control flow", "Functions", "Basic problem solving"], prerequisites: ["Basic computer use"], outcomes: ["Trace a simple algorithm", "Choose suitable control structures", "Write and test a reusable function"], pdfFile: "01_Programming_Fundamentals_Structured_Notes.pdf" },
  s2: { topics: ["Functions and limits", "Differentiation", "Matrices", "Elementary differential equations"], prerequisites: ["Algebra", "Trigonometry"], outcomes: ["Apply core differentiation rules", "Perform basic matrix operations", "Identify an appropriate method for a standard problem"], pdfFile: "02_Engineering_Mathematics_I_Formula_Sheet.pdf" },
  s3: { topics: ["Arrays and linked lists", "Stacks and queues", "Trees", "Graphs", "Complexity analysis"], prerequisites: ["Programming fundamentals"], outcomes: ["Compare linear data structures", "Select a structure for a given operation", "Explain basic time-complexity notation"], pdfFile: "03_Data_Structures_Practice_Questions.pdf", type: "Practice Set" },
  s4: { topics: ["Number systems", "Boolean algebra", "Logic gates", "Combinational circuits", "Sequential circuits"], prerequisites: ["Basic algebra"], outcomes: ["Convert common number representations", "Simplify elementary Boolean expressions", "Explain basic combinational and sequential logic"], pdfFile: "04_Digital_Electronics_Revision_Notes.pdf" },
  s5: { topics: ["Ohm's law", "Kirchhoff's laws", "Network theorems", "AC fundamentals", "Circuit analysis"], prerequisites: ["Algebra", "Basic circuit concepts"], outcomes: ["Apply Kirchhoff's laws", "Identify suitable network theorems", "Interpret fundamental circuit quantities"], pdfFile: "05_Network_Theory_Formula_Sheet.pdf" },
  s6: { topics: ["Semiconductor basics", "PN junction", "Diodes", "Bipolar junction transistors", "Device characteristics"], prerequisites: ["Electric charge and current"], outcomes: ["Describe semiconductor behaviour", "Interpret basic device characteristics", "Distinguish common electronic devices"], pdfFile: "06_Electronic_Devices_Practice_Set.pdf", type: "Practice Set" },
  s7: { topics: ["Force systems", "Free-body diagrams", "Equilibrium", "Moments", "Friction"], prerequisites: ["Vectors", "Basic trigonometry"], outcomes: ["Construct a free-body diagram", "Resolve forces into components", "Apply planar equilibrium equations"], pdfFile: "07_Engineering_Mechanics_Worked_Concepts.pdf" },
  s8: { topics: ["System and properties", "First law", "Thermodynamic processes", "Heat and work", "Energy balances"], prerequisites: ["Basic physics", "Unit conversion"], outcomes: ["Distinguish system types", "Apply energy conservation", "Interpret heat and work interactions"], pdfFile: "08_Thermodynamics_Formula_Sheet.pdf" },
  s9: { topics: ["Fluid properties", "Hydrostatics", "Continuity equation", "Bernoulli equation", "Flow measurement"], prerequisites: ["Algebra", "Basic mechanics"], outcomes: ["Calculate density and pressure", "Apply continuity to simple flows", "State assumptions behind Bernoulli's equation"], pdfFile: "09_Fluid_Mechanics_Practice_Questions.pdf", type: "Practice Set" },
  s10: { topics: ["Cement and concrete", "Aggregates", "Masonry", "Timber", "Material sustainability"], prerequisites: ["Basic chemistry and physics"], outcomes: ["Compare common construction materials", "Relate material properties to applications", "Identify basic durability considerations"], pdfFile: "10_Building_Materials_Study_Notes.pdf" },
  s11: { topics: ["Surveying principles", "Levelling", "Bearings", "Traversing", "Coordinate calculations"], prerequisites: ["Geometry", "Trigonometry"], outcomes: ["Interpret common surveying terms", "Perform elementary levelling calculations", "Explain traverse closure"], pdfFile: "11_Surveying_Formula_Sheet.pdf" },
  s12: { topics: ["Structural idealisation", "Support reactions", "Equilibrium", "Shear and bending moments", "Trusses"], prerequisites: ["Engineering mechanics"], outcomes: ["Identify support reactions", "Apply equilibrium to simple structures", "Interpret shear-force and bending-moment behaviour"], pdfFile: "12_Structural_Analysis_Practice_Set.pdf", type: "Practice Set" }
};

export const studyMaterials = sourceMaterials.map((item) => {
  const details = subjectDetails[item.id];
  if (!details) throw new Error("Missing academic metadata for resource: " + item.id);
  return {
    ...item,
    ...details,
    type: details.type || item.type,
    contentStatus: "Original study guide · textbook cross-check recommended",
    contentSource: "etudiantassist educational material"
  };
});

const seenTitles = new Set();
const usedIds = new Set();
let nextId = 1;
export const papers = sourcePapers.reduce((records, item) => {
  const titleKey = item.title.trim().toLocaleLowerCase();
  if (seenTitles.has(titleKey)) return records;
  seenTitles.add(titleKey);

  let id = item.id;
  if (usedIds.has(id)) {
    while (usedIds.has("r" + nextId)) nextId += 1;
    id = "r" + nextId;
    nextId += 1;
  }
  usedIds.add(id);

  const discovery = /research (discovery|starting point)/i.test(item.authors) ||
    /scholar\.google\.com\/scholar\?q=/i.test(item.url);
  records.push({
    ...item,
    id,
    recordType: discovery ? "Discovery link" : "Publication record",
    verificationStatus: discovery ? "Discovery only" : "Metadata pending verification",
    citationStatus: "Provisional"
  });
  return records;
}, []);

export { projects };
export const catalogueStats = {
  branches: new Set(studyMaterials.map((item) => item.branch)).size,
  resources: studyMaterials.length,
  projects: projects.length,
  researchRecords: papers.length
};
