const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const today = new Date();
const iso = (d) => {
  const x = new Date(d);
  return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
};

const careerCatalog = [
  { group: "Matemáticas, estadística y análisis", name: "Actuaría", short: "Matemáticas, estadística y decisiones bajo incertidumbre.", areas: ["Probabilidad y estadística", "Matemáticas financieras", "Riesgo y seguros", "Econometría y análisis de datos"], subjects: ["Cálculo", "Álgebra lineal", "Probabilidad", "Estadística", "Matemáticas financieras", "Procesos estocásticos"], skills: ["Modelar fenómenos aleatorios", "Analizar datos y riesgo", "Construir modelos financieros"], tools: ["Python o R", "Excel", "SQL", "Visualización"] },
  { group: "Matemáticas, estadística y análisis", name: "Matemáticas", short: "Estructuras, razonamiento y modelos matemáticos.", areas: ["Álgebra y análisis", "Geometría", "Matemática aplicada", "Modelación"], subjects: ["Cálculo", "Álgebra", "Análisis matemático", "Geometría", "Ecuaciones diferenciales"], skills: ["Demostración", "Abstracción", "Modelación"], tools: ["Python", "MATLAB", "LaTeX"] },
  { group: "Matemáticas, estadística y análisis", name: "Matemáticas Aplicadas", short: "Métodos matemáticos para resolver problemas científicos e industriales.", areas: ["Optimización", "Modelación", "Métodos numéricos", "Sistemas dinámicos"], subjects: ["Cálculo", "Álgebra lineal", "Optimización", "Métodos numéricos"], skills: ["Modelar sistemas", "Resolver problemas cuantitativos"], tools: ["Python", "MATLAB", "R"] },
  { group: "Matemáticas, estadística y análisis", name: "Estadística", short: "Diseño de estudios, inferencia y análisis de información.", areas: ["Inferencia", "Diseño experimental", "Series de tiempo", "Estadística computacional"], subjects: ["Probabilidad", "Inferencia", "Regresión", "Muestreo"], skills: ["Analizar incertidumbre", "Diseñar estudios", "Interpretar datos"], tools: ["R", "Python", "SQL"] },
  { group: "Matemáticas, estadística y análisis", name: "Ciencia de Datos", short: "Estadística, programación y conocimiento extraído de datos.", areas: ["Aprendizaje automático", "Ingeniería de datos", "Visualización", "Analítica"], subjects: ["Programación", "Estadística", "Bases de datos", "Aprendizaje automático"], skills: ["Limpiar datos", "Construir modelos", "Comunicar hallazgos"], tools: ["Python", "SQL", "R", "Jupyter"] },
  { group: "Matemáticas, estadística y análisis", name: "Economía", short: "Modelos cuantitativos para estudiar decisiones y sistemas económicos.", areas: ["Microeconomía", "Macroeconomía", "Econometría", "Economía financiera"], subjects: ["Cálculo", "Estadística", "Microeconomía", "Macroeconomía", "Econometría"], skills: ["Analizar mercados", "Interpretar indicadores", "Modelar escenarios"], tools: ["R", "Python", "Stata", "Excel"] },
  { group: "Matemáticas, estadística y análisis", name: "Finanzas", short: "Análisis de inversiones, mercados y decisiones financieras.", areas: ["Mercados", "Riesgo", "Valuación", "Finanzas corporativas"], subjects: ["Matemáticas financieras", "Estadística", "Contabilidad", "Economía"], skills: ["Evaluar inversiones", "Medir riesgo", "Analizar estados financieros"], tools: ["Excel", "Python", "SQL"] },
  { group: "Computación y desarrollo", name: "Ciencias de la Computación", short: "Fundamentos teóricos y prácticos para diseñar software y algoritmos.", areas: ["Algoritmos", "Inteligencia artificial", "Bases de datos", "Teoría de la computación"], subjects: ["Matemáticas discretas", "Programación", "Estructuras de datos", "Algoritmos", "Sistemas operativos"], skills: ["Diseñar algoritmos", "Razonar formalmente", "Desarrollar software"], tools: ["Python", "C++", "Git", "Linux"] },
  { group: "Computación y desarrollo", name: "Informática", short: "Aplicación de sistemas computacionales para gestionar información.", areas: ["Sistemas de información", "Bases de datos", "Desarrollo", "Infraestructura"], subjects: ["Programación", "Bases de datos", "Redes", "Ingeniería de software"], skills: ["Integrar sistemas", "Gestionar información"], tools: ["SQL", "Python", "Linux"] },
  { group: "Computación y desarrollo", name: "Ingeniería de Software", short: "Diseño, construcción, pruebas y mantenimiento de software.", areas: ["Arquitectura de software", "Calidad", "Desarrollo web", "DevOps"], subjects: ["Programación", "Algoritmos", "Bases de datos", "Pruebas de software"], skills: ["Diseñar aplicaciones", "Probar sistemas", "Trabajar en equipo"], tools: ["Git", "Java", "JavaScript", "Docker"] },
  { group: "Computación y desarrollo", name: "Sistemas Computacionales", short: "Desarrollo e integración de sistemas, aplicaciones e infraestructura.", areas: ["Software", "Redes", "Bases de datos", "Sistemas operativos"], subjects: ["Programación", "Arquitectura", "Redes", "Bases de datos"], skills: ["Integrar soluciones", "Administrar sistemas"], tools: ["Linux", "SQL", "Python", "Git"] },
  { group: "Computación y desarrollo", name: "Inteligencia Artificial", short: "Métodos computacionales para sistemas que aprenden y razonan.", areas: ["Aprendizaje automático", "Procesamiento de lenguaje", "Visión", "Robótica inteligente"], subjects: ["Álgebra lineal", "Probabilidad", "Algoritmos", "Aprendizaje automático"], skills: ["Entrenar modelos", "Evaluar sistemas", "Trabajar con datos"], tools: ["Python", "PyTorch", "TensorFlow"] },
  { group: "Computación y desarrollo", name: "Ciberseguridad", short: "Protección de sistemas, redes, aplicaciones y datos.", areas: ["Seguridad de redes", "Criptografía", "Análisis forense", "Seguridad de software"], subjects: ["Redes", "Sistemas operativos", "Programación", "Criptografía"], skills: ["Evaluar vulnerabilidades", "Proteger infraestructura"], tools: ["Linux", "Python", "Wireshark"] },
  { group: "Computación y desarrollo", name: "Tecnologías de la Información", short: "Administración y operación de servicios y plataformas tecnológicas.", areas: ["Infraestructura", "Servicios en nube", "Redes", "Gestión de TI"], subjects: ["Redes", "Bases de datos", "Sistemas operativos", "Gestión de proyectos"], skills: ["Administrar servicios", "Resolver incidencias"], tools: ["Linux", "SQL", "Cloud"] },
  { group: "Ingeniería y tecnología", name: "Ingeniería en Computación", short: "Integración de hardware, software, redes y sistemas digitales.", areas: ["Arquitectura", "Electrónica digital", "Redes", "Sistemas embebidos"], subjects: ["Programación", "Cálculo", "Física", "Circuitos digitales", "Arquitectura"], skills: ["Integrar hardware y software", "Diseñar sistemas digitales"], tools: ["C/C++", "Linux", "Microcontroladores"] },
  { group: "Ingeniería y tecnología", name: "Ingeniería Electrónica", short: "Diseño y análisis de circuitos y sistemas electrónicos.", areas: ["Circuitos", "Instrumentación", "Señales", "Sistemas embebidos"], subjects: ["Física", "Circuitos", "Electrónica", "Señales y sistemas"], skills: ["Diseñar circuitos", "Medir y probar sistemas"], tools: ["SPICE", "MATLAB", "C"] },
  { group: "Ingeniería y tecnología", name: "Ingeniería Eléctrica", short: "Generación, conversión, control y distribución de energía eléctrica.", areas: ["Potencia", "Máquinas eléctricas", "Control", "Energías"], subjects: ["Física", "Circuitos", "Electromagnetismo", "Control"], skills: ["Analizar sistemas eléctricos", "Diseñar instalaciones"], tools: ["MATLAB", "Simuladores eléctricos"] },
  { group: "Ingeniería y tecnología", name: "Ingeniería Mecatrónica", short: "Integración de mecánica, electrónica, control y programación.", areas: ["Robótica", "Automatización", "Control", "Sistemas embebidos"], subjects: ["Mecánica", "Electrónica", "Programación", "Control"], skills: ["Integrar sistemas", "Automatizar procesos"], tools: ["C/C++", "MATLAB", "CAD"] },
  { group: "Ingeniería y tecnología", name: "Robótica", short: "Diseño, programación y control de sistemas robóticos.", areas: ["Percepción", "Control", "Mecánica", "Autonomía"], subjects: ["Álgebra", "Física", "Programación", "Control"], skills: ["Programar robots", "Integrar sensores y actuadores"], tools: ["Python", "ROS", "C++"] },
  { group: "Ingeniería y tecnología", name: "Telecomunicaciones", short: "Transmisión de información y diseño de redes de comunicación.", areas: ["Redes", "Señales", "Comunicaciones inalámbricas", "Fibra óptica"], subjects: ["Señales", "Electromagnetismo", "Redes", "Probabilidad"], skills: ["Diseñar enlaces", "Analizar redes"], tools: ["Python", "MATLAB", "Wireshark"] }
];

const unamPlans = {
  "Actuaría": {official:"Actuaría",entity:"Facultad de Ciencias",url:"https://www.oferta.unam.mx/planestudios/actuaria-fciencias-planestudios17.pdf",status:"official"},
  "Matemáticas": {official:"Matemáticas",entity:"Facultad de Ciencias",url:"https://www.oferta.unam.mx/planestudios/matematicasplanestudiosfacciencias13.pdf",status:"official"},
  "Matemáticas Aplicadas": {official:"Matemáticas Aplicadas",entity:"Facultad de Ciencias",url:"https://www.oferta.unam.mx/planestudios/matematicasaplicadasplanestudiosfciencias.pdf",status:"official"},
  "Ciencia de Datos": {official:"Ciencia de Datos",entity:"IIMAS y entidades académicas de carrera de origen",url:"https://www.oferta.unam.mx/planestudios/Ciencia-de-Datos-IIMAS_Plan%20de%20estudios19.pdf",status:"official"},
  "Ciencias de la Computación": {official:"Ciencias de la Computación",entity:"Facultad de Ciencias",url:"https://www.oferta.unam.mx/planestudios/cienciascomputacion-fciencias-planestudios17.pdf",status:"official"},
  "Ingeniería en Computación": {official:"Ingeniería en Computación",entity:"Facultad de Ingeniería",url:"https://www.oferta.unam.mx/planestudios/ingcomputacionplanestudiosfacing13.pdf",status:"official"},
  "Telecomunicaciones": {official:"Ingeniería en Telecomunicaciones / Ingeniería en Telecomunicaciones, Sistemas y Electrónica",entity:"UNAM · confirmar plantel y denominación",url:"https://oferta.unam.mx/carreras.php",status:"related"},
  "Ingeniería Electrónica": {official:"Ingeniería Eléctrica Electrónica",entity:"UNAM · confirmar plantel",url:"https://oferta.unam.mx/carreras.php",status:"related"},
  "Economía": {official:"Economía",entity:"Facultad de Economía",url:"https://oferta.unam.mx/carreras.php",status:"related"},
  "Informática": {official:"Informática",entity:"UNAM · confirmar modalidad y plantel",url:"https://oferta.unam.mx/carreras.php",status:"related"},
  "Ingeniería Mecatrónica": {official:"Ingeniería Mecatrónica",entity:"UNAM · confirmar plantel y plan",url:"https://oferta.unam.mx/carreras.php",status:"related"}
};
function renderUnamPlan() {
  const career = data.profile.career;
  const plan = unamPlans[career];
  const box = $("#unam-plan-info");
  if (!box) return;
  if (!career) { box.innerHTML = "<p>Selecciona una carrera para consultar su correspondencia con la oferta académica y los planes oficiales de la UNAM.</p>"; return; }
  if (!plan) {
    box.innerHTML = '<strong>Sin correspondencia oficial confirmada</strong><p>Esta carrera del catálogo es afín, pero no se ha identificado un plan UNAM con la misma denominación. No se cargarán materias inventadas.</p><a href="https://oferta.unam.mx/carreras.php" target="_blank" rel="noopener">Consultar carreras oficiales de la UNAM ↗</a>';
    return;
  }
  const exact = plan.status === "official";
  box.innerHTML = '<span class="plan-status ' + (exact ? "verified" : "related") + '">' + (exact ? "PLAN OFICIAL IDENTIFICADO" : "CARRERA AFÍN · VERIFICAR EQUIVALENCIA") + '</span><h3>' + escapeHTML(plan.official) + '</h3><p>' + escapeHTML(plan.entity) + '</p><a href="' + plan.url + '" target="_blank" rel="noopener">Abrir documento o ficha oficial ↗</a><p class="plan-note">Confirma plantel, modalidad y versión antes de registrar materias: la UNAM puede ofrecer planes distintos para una misma carrera.</p>';
}
 
let careerDirectoryRendered = false;
let lastCurriculumRenderKey = null;

const emptyWorkspace = (profile = {}) => ({
  profile: { name: profile.name || "", university: "Universidad Nacional Autónoma de México (UNAM)", career: profile.career || "", semester: Number(profile.semester) || 1, approved: 0, total: 0 },
  subjects: [], tasks: [], goals: [], schedule: [], planProgress: {}, curriculumSemester: "all"
});
let profiles = [];
let activeProfileId = localStorage.getItem("uh-active-profile") || "";
try { profiles = JSON.parse(localStorage.getItem("uh-profiles")) || []; } catch (error) { profiles = []; }
if (!Array.isArray(profiles) || !profiles.length) {
  let legacy = null;
  try { legacy = JSON.parse(localStorage.getItem("uh-data")); } catch (error) { legacy = null; }
  const demoNames = ["Cálculo", "Álgebra", "Programación", "Probabilidad"];
  const demoCount = Array.isArray(legacy?.subjects) ? legacy.subjects.filter((subject) => demoNames.includes(subject.name)).length : 0;
  if (legacy && (legacy.profile?.name === "Estudiante de ejemplo" || demoCount >= 2)) legacy = null;
  const first = legacy || emptyWorkspace();
  const id = "profile-" + Date.now();
  profiles = [{ id, label: first.profile?.name || first.profile?.career || "Mi perfil", career: first.profile?.career || "", workspace: first }];
  activeProfileId = id;
}
let activeRecord = profiles.find((item) => item.id === activeProfileId) || profiles[0];
activeProfileId = activeRecord.id;
let data = activeRecord.workspace || emptyWorkspace({ name: activeRecord.label, career: activeRecord.career });
data.goals = Array.isArray(data.goals) ? data.goals : [];
data.schedule = Array.isArray(data.schedule) ? data.schedule : [];
data.subjects.forEach(subject => { subject.resources = Array.isArray(subject.resources) ? subject.resources : []; subject.notes = subject.notes || ""; });

const persistProfiles = () => {
  activeRecord.workspace = data;
  activeRecord.label = data.profile.name || data.profile.career || "Mi perfil";
  activeRecord.career = data.profile.career || "";
  localStorage.setItem("uh-profiles", JSON.stringify(profiles));
  localStorage.setItem("uh-active-profile", activeProfileId);
  localStorage.setItem("uh-data", JSON.stringify(data));
};
const save = () => persistProfiles();
function refreshProfileSelector() {
  const select = $("#profile-select");
  if (!select) return;
  select.innerHTML = profiles.map((item) => '<option value="' + escapeHTML(item.id) + '">' + escapeHTML(item.label || item.career || "Mi perfil") + (item.career ? " · " + escapeHTML(item.career) : "") + '</option>').join("");
  select.value = activeProfileId;
  const activeName = $("#active-profile-name");
  if (activeName) activeName.textContent = data.profile.name || data.profile.career || "Perfil";
}
function switchProfile(id) {
  const record = profiles.find((item) => item.id === id);
  if (!record) return;
  persistProfiles();
  activeRecord = record;
  activeProfileId = record.id;
  data = record.workspace || emptyWorkspace({ name: record.label, career: record.career });
  persistProfiles();
  render();
  go("dashboard");
}
function createProfile(name, career, semester) {
  persistProfiles();
  const id = "profile-" + Date.now() + "-" + Math.random().toString(36).slice(2,7);
  const workspace = emptyWorkspace({ name, career, semester });
  const record = { id, label: name || career || "Mi perfil", career, workspace };
  profiles.push(record);
  activeRecord = record;
  activeProfileId = id;
  data = workspace;
  persistProfiles();
  render();
  go("dashboard");
}
const currentUnamPlan = () => Object.values(window.UNAM_STUDY_PLANS || {}).find((plan) => plan.career === data.profile.career);
const getPlanStats = () => {
  const plan = currentUnamPlan();
  if (!plan) return null;
  const courses = plan.semesters.flat();
  const passed = data.planProgress || {};
  let credits = 0, count = 0;
  courses.forEach((course, index) => { if (passed[plan.id + "-" + index]) { credits += Number(course[0]); count += 1; } });
  return {plan, credits, count, total: courses.length, percent: plan.credits ? Math.min(100, Math.round(credits / plan.credits * 100)) : 0};
};
const pct = () => {
  const stats = getPlanStats();
  if (stats) return stats.percent;
  return data.profile.total > 0 && data.profile.approved > 0 ? Math.min(100, Math.round(data.profile.approved / data.profile.total * 100)) : 0;
};
function assessmentAverage(subject) {
  const items = Array.isArray(subject.assessments) ? subject.assessments.filter((item) => Number.isFinite(Number(item.score)) && item.score !== "") : [];
  if (!items.length) return null;
  const weights = items.reduce((sum,item) => sum + (Number(item.weight) || 0), 0);
  if (weights > 0) return items.reduce((sum,item) => sum + Number(item.score) * (Number(item.weight) || 0), 0) / weights;
  return items.reduce((sum,item) => sum + Number(item.score), 0) / items.length;
}
const effectiveGrade = (subject) => {
  const calculated = assessmentAverage(subject);
  return calculated === null ? (subject.grade === null || subject.grade === "" || subject.grade === undefined ? null : Number(subject.grade)) : calculated;
};
const avg = () => {
  const grades = data.subjects.map(effectiveGrade).filter((grade) => grade !== null && Number.isFinite(grade));
  return grades.length ? (grades.reduce((sum, grade) => sum + grade, 0) / grades.length).toFixed(1) : "—";
};
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}
function renderCareers() {
  if (!careerDirectoryRendered) {
    const groups = [...new Set(careerCatalog.map((career) => career.group))];
    $("#career-list").innerHTML = groups.map((group) => `
      <section class="career-group">
        <div class="career-group-heading"><h3>${group}</h3><span>${careerCatalog.filter((career) => career.group === group).length} carreras</span></div>
        <div class="career-group-grid">${careerCatalog.filter((career) => career.group === group).map((career, index) => `
          <article class="career-card">
            <div class="career-number">${String(index + 1).padStart(2, "0")}</div>
            <h3>${career.name}</h3><p>${career.short}</p>
            <h4>Áreas de estudio</h4><ul>${career.areas.map((item) => `<li>${item}</li>`).join("")}</ul>
            <h4>Materias frecuentes</h4><div class="tag-list">${career.subjects.map((item) => `<span>${item}</span>`).join("")}</div>
            <h4>Habilidades</h4><ul>${career.skills.map((item) => `<li>${item}</li>`).join("")}</ul>
            <h4>Herramientas</h4><div class="tag-list">${career.tools.map((item) => `<span>${item}</span>`).join("")}</div>
            <button class="primary choose-career" data-career="${career.name}">Elegir esta carrera</button>
          </article>`).join("")}</div>
      </section>`).join("");
    careerDirectoryRendered = true;
  }
  const chosen = careerCatalog.find((career) => career.name === data.profile.career);
  $("#career-home-title").textContent = chosen ? "Tu ruta: " + chosen.name : "Encuentra tu espacio académico";
  $("#career-home-description").textContent = chosen ? chosen.short + " Explora su ruta para organizar tus materias y objetivos." : "Explora carreras relacionadas con matemáticas, estadística, datos, computación e ingeniería tecnológica.";
  renderUnamPlan();
  renderCurriculum();
}

function renderCurriculum() {
  const root = $("#unam-curriculum");
  if (!root) return;
  const renderKey = JSON.stringify([data.profile.career, data.curriculumSemester || "all", data.planProgress || {}]);
  if (renderKey === lastCurriculumRenderKey) return;
  lastCurriculumRenderKey = renderKey;
  const allPlans = window.UNAM_STUDY_PLANS || {};
  const plan = Object.values(allPlans).find((item) => item.career === data.profile.career);
  if (!plan) {
    root.innerHTML = '<div class="panel"><p>Para esta carrera todavía no hay un mapa curricular oficial incorporado. No se mostrarán materias genéricas como si fueran oficiales.</p><a href="https://oferta.unam.mx/carreras.php" target="_blank" rel="noopener">Consultar oferta académica UNAM ↗</a></div>';
    return;
  }
  const passed = data.planProgress || {};
  const courses = plan.semesters.flat();
  const listedCredits = courses.reduce((sum, course) => sum + Number(course[0]), 0);
  let completedCredits = 0;
  let completedCount = 0;
  courses.forEach((course, index) => {
    if (passed[plan.id + "-" + index]) {
      completedCount += 1;
      completedCredits += Number(course[0]);
    }
  });
  const percent = plan.credits ? Math.min(100, Math.round(completedCredits / plan.credits * 100)) : 0;
  const selectedSemester = data.curriculumSemester || "all";
  let markup = '<div class="panel curriculum-meta"><span class="plan-status verified">PLAN OFICIAL UNAM</span><h3>' + escapeHTML(plan.name) + '</h3><p>' + escapeHTML(plan.entity) + ' · ' + escapeHTML(plan.version) + '</p><div class="curriculum-stats"><div><strong>' + plan.credits + '</strong><small>créditos oficiales del plan</small></div><div><strong>' + listedCredits + '</strong><small>créditos en el desglose visible</small></div><div><strong>' + completedCredits + '</strong><small>créditos marcados</small></div><div><strong>' + percent + '%</strong><small>avance sobre el total oficial</small></div></div><div class="bar"><i style="width:' + percent + '%"></i></div><p>' + completedCount + ' de ' + courses.length + ' asignaturas listadas marcadas como acreditadas. Si el desglose visible difiere del total oficial, consulta las notas y el PDF del plan.</p><label class="curriculum-filter">Mostrar <select id="curriculum-semester-filter"><option value="all"' + (selectedSemester === "all" ? " selected" : "") + '>Todos los semestres</option>' + plan.semesters.map((_,i)=>'<option value="' + (i+1) + '"' + (selectedSemester === String(i+1) ? " selected" : "") + '>Semestre ' + (i+1) + '</option>').join("") + '</select></label><a href="' + plan.url + '" target="_blank" rel="noopener">Consultar documento oficial UNAM ↗</a><p class="plan-note">' + escapeHTML(plan.notes) + '</p></div>';
  let courseIndex = 0;
  plan.semesters.forEach((semester, semesterIndex) => {
    const visible = selectedSemester === "all" || selectedSemester === String(semesterIndex + 1);
    const semesterCredits = semester.reduce((sum, course) => sum + Number(course[0]), 0);
    if (visible) {
      markup += '<section class="semester-block"><div class="semester-title"><h3>Semestre ' + (semesterIndex + 1) + '</h3><span>' + semesterCredits + ' créditos listados</span></div>';
      semester.forEach((course) => {
        const key = plan.id + "-" + courseIndex;
        const checked = Boolean(passed[key]);
        markup += '<label class="curriculum-course"><input type="checkbox" data-plan-course="' + key + '"' + (checked ? ' checked' : '') + '><span>' + escapeHTML(course[1]) + '<small>' + (Number(course[0]) ? course[0] + ' créditos' : 'Sin créditos') + '</small></span><b>' + (checked ? 'Acreditada' : 'Pendiente') + '</b></label>';
        courseIndex += 1;
      });
      markup += '</section>';
    } else {
      courseIndex += semester.length;
    }
  });
  if (plan.electives && plan.electives.length) {
    markup += '<section class="panel"><h3>Ejemplos de asignaturas optativas del plan</h3><div class="tag-list">' + plan.electives.map((item) => '<span>' + escapeHTML(item) + '</span>').join('') + '</div><p class="plan-note">La oferta de optativas y su disponibilidad puede cambiar por semestre y debe confirmarse con la coordinación.</p></section>';
  }
  root.innerHTML = markup;
}

function renderCareerContext() {
  const career = careerCatalog.find((item) => item.name === data.profile.career);
  $("#career-home-title").textContent = career ? "Tu ruta en " + career.name : "Encuentra tu espacio académico";
  $("#career-home-description").textContent = career
    ? career.short + " Áreas clave: " + career.areas.slice(0,3).join(" · ") + "."
    : "Selecciona una carrera en tu perfil para adaptar el panel, las materias sugeridas y tu trayectoria.";
  const subjectPanel = $("#career-focus");
  if (subjectPanel) subjectPanel.innerHTML = career
    ? '<h3>Enfoque de ' + escapeHTML(career.name) + '</h3><p>' + escapeHTML(career.short) + '</p><div class="tag-list">' + career.subjects.slice(0,6).map((x) => '<span>' + escapeHTML(x) + '</span>').join("") + '</div><p><b>Herramientas:</b> ' + career.tools.map(escapeHTML).join(" · ") + '</p>'
    : '<p>Completa tu carrera en Perfil académico para ver materias, habilidades y herramientas relevantes.</p>';
}
function renderGettingStarted() {
  const root = $("#guide-steps");
  if (!root) return;
  const checks = [
    {done:Boolean(data.profile.name && data.profile.career),title:"Configura tu perfil",description:"Indica tu nombre y carrera para adaptar tu espacio.",target:"profile",action:"Configurar perfil"},
    {done:data.subjects.length>0,title:"Añade tus materias",description:"Registra las asignaturas que cursas este semestre.",target:"subjects",action:"Añadir materias"},
    {done:data.tasks.length>0,title:"Organiza tus tareas",description:"Anota entregas y fechas para no olvidarlas.",target:"tasks",action:"Crear una tarea"}
  ];
  const completed = checks.filter(item=>item.done).length;
  $("#guide-counter").textContent = completed + " de 3";
  root.innerHTML = checks.map((item,index)=>'<article class="guide-step '+(item.done?'is-done':'')+'"><span class="guide-number">'+(item.done?'✓':String(index+1).padStart(2,'0'))+'</span><div class="guide-copy"><strong>'+item.title+'</strong><p>'+item.description+'</p></div><button type="button" data-guide-go="'+item.target+'">'+(item.done?'Ver':item.action)+' →</button></article>').join("");
}
function renderProfileList() {
  const root = $("#profile-list");
  if (!root) return;
  root.innerHTML = profiles.map((item) => '<article class="profile-choice ' + (item.id === activeProfileId ? "selected" : "") + '"><div><strong>' + escapeHTML(item.label || "Mi perfil") + '</strong><small>' + escapeHTML(item.career || "Carrera sin seleccionar") + '</small></div><button type="button" data-switch-profile="' + escapeHTML(item.id) + '">' + (item.id === activeProfileId ? "Perfil activo" : "Abrir perfil") + '</button></article>').join("");
}
function render() {
  const progress = pct(), average = avg(), pending = data.tasks.filter((task) => !task.done);
  $("#name").value = data.profile.name || "";
  $("#university").value = "Universidad Nacional Autónoma de México (UNAM)";
  $("#career").value = data.profile.career || "";
  $("#semester").value = data.profile.semester || 1;
  $("#approved").value = data.profile.approved || 0;
  $("#total").value = data.profile.total || 0;
  $("#s-subjects").textContent = data.subjects.length;
  $("#s-tasks").textContent = pending.length;
  $("#s-average").textContent = average;
  $("#s-progress").textContent = progress + "%";
  $("#progress").textContent = progress + "%";
  $("#bar").style.width = progress + "%";
  const planStats = getPlanStats();
  $("#credits").textContent = planStats ? planStats.credits + " créditos acreditados de " + planStats.plan.credits + " del plan oficial UNAM." : (data.profile.total > 0 ? "Avance según las materias que registraste en tu perfil." : "Selecciona una carrera UNAM con mapa curricular para calcular tu avance.");
  $("#avg").textContent = average;
  $("#journey").textContent = progress + "%";
  $("#journey-bar").style.width = progress + "%";
  $("#journey-detail").textContent = planStats ? planStats.count + " materias acreditadas de " + planStats.total + " asignaturas listadas. " + planStats.credits + " créditos registrados en " + planStats.plan.name + "." : (data.profile.total > 0 ? data.profile.approved + " materias aprobadas de " + data.profile.total + ". " + (data.profile.university || "Universidad sin configurar") + " · " + (data.profile.career || "Carrera sin configurar") : "Aún no has configurado tu plan académico. Tu progreso comenzará cuando selecciones tu carrera.");
  $("#upcoming").innerHTML = pending.slice().sort((a,b) => a.date.localeCompare(b.date)).map((task) => '<div class="row"><span>' + escapeHTML(task.title) + '<small>' + escapeHTML(task.subject || "Sin materia") + " · " + escapeHTML(task.date) + '</small></span><span>◦</span></div>').join("") || "<p>Sin tareas pendientes.</p>";
  const quickTasks = pending.slice().sort((a,b) => (a.date || "").localeCompare(b.date || "")).slice(0,6);
  $("#quick-task-count").textContent = pending.length + (pending.length === 1 ? " pendiente" : " pendientes");
  $("#quick-task-items").innerHTML = quickTasks.map((task) => '<button type="button" class="quick-task-item" data-go="tasks"><span class="quick-task-dot"></span><span class="quick-task-copy"><strong>' + escapeHTML(task.title) + '</strong><small>' + escapeHTML(task.subject || "Sin materia") + " · " + escapeHTML(task.date || "Sin fecha") + '</small></span><span class="quick-task-arrow">›</span></button>').join("") || '<span class="quick-task-empty">No tienes tareas pendientes. ¡Vas al día!</span>';
  $("#subject-summary").innerHTML = data.subjects.map((subject) => '<div class="row"><b>' + escapeHTML(subject.name) + '</b><span>' + Number(subject.credits) + " créditos · " + (effectiveGrade(subject) === null ? "—" : effectiveGrade(subject).toFixed(2)) + "</span></div>").join("") || "<p>Aún no agregas materias.</p>";
  $("#subjects-list").innerHTML = data.subjects.map((subject,index) => {
    const assessments = Array.isArray(subject.assessments) ? subject.assessments : [];
    const calculated = assessmentAverage(subject);
    const gradeText = calculated === null ? (subject.grade ?? "Sin calificar") : calculated.toFixed(2) + "/10";
    const weightTotal = assessments.reduce((sum,item) => sum + (Number(item.weight) || 0), 0);
    const weightedCount = assessments.filter(item => Number(item.weight) > 0).length;
    const unweightedCount = assessments.length - weightedCount;
    const modeWarning = weightedCount && unweightedCount ? '<small class="assessment-warning">Hay evaluaciones con y sin ponderación. Usa un solo método para que el cálculo sea consistente.</small>' : '';
    const history = assessments.length ? '<div class="assessment-history"><strong>Evaluaciones (' + assessments.length + ')</strong>' + assessments.map((item,itemIndex) => '<div class="assessment-row"><span><b>' + escapeHTML(item.name) + '</b><small>' + escapeHTML(item.date || "Sin fecha") + ' · ' + (Number(item.weight) > 0 ? Number(item.weight) + '% del promedio' : 'sin ponderación') + '</small></span><span>' + Number(item.score).toFixed(1) + '/10 <button type="button" data-edit-assessment="' + index + ':' + itemIndex + '" aria-label="Editar evaluación">Editar</button> <button type="button" data-delete-assessment="' + index + ':' + itemIndex + '" aria-label="Eliminar evaluación">×</button></span></div>').join("") + '<small class="assessment-note">' + (weightTotal > 0 ? 'Ponderación registrada: ' + weightTotal + '% · falta por evaluar: ' + Math.max(0,100-weightTotal) + '%.' : 'Promedio simple de las evaluaciones registradas.') + '</small>' + modeWarning + '</div>' : '<p class="assessment-empty">Aún no hay evaluaciones registradas.</p>';
    const simulator = assessments.length ? '<section class="grade-simulator"><strong>Simulador de calificación</strong><div class="simulator-fields"><label>Meta (0–10)<input type="number" min="0" max="10" step=".1" value="8" data-target-grade="' + index + '"></label>' + (weightedCount ? '<span class="simulator-context">Calcula la nota necesaria en el ' + Math.max(0,100-weightTotal) + '% restante.</span>' : '<label>Evaluaciones restantes<input type="number" min="1" max="20" step="1" value="1" data-future-count="' + index + '"></label>') + '</div><p class="simulator-result" data-simulator-result="' + index + '" aria-live="polite">Calculando…</p></section>' : '';
    const resources = Array.isArray(subject.resources) ? subject.resources : [];
    const resourceMarkup = resources.map((resource,resourceIndex) => '<div class="subject-resource"><a href="' + escapeHTML(resource.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHTML(resource.title || resource.url) + ' ↗</a><button type="button" data-delete-resource="' + index + ':' + resourceIndex + '" aria-label="Eliminar recurso">×</button></div>').join("");
    const notesMarkup = '<details class="subject-notes"><summary>Apuntes y recursos</summary><label>Notas de esta materia<textarea data-subject-notes="' + index + '" rows="3" placeholder="Fórmulas, temas por repasar, dudas…">' + escapeHTML(subject.notes || "") + '</textarea></label><div class="resource-add"><input type="text" data-resource-title="' + index + '" placeholder="Nombre del recurso"><input type="url" data-resource-url="' + index + '" placeholder="https://…"><button type="button" data-add-resource="' + index + '">Añadir enlace</button></div><div class="subject-resources">' + resourceMarkup + '</div><small class="assessment-note">Los apuntes y enlaces se guardan en este perfil.</small></details>';
    return '<article class="subject-card" data-subject-card="' + index + '"><small>ASIGNATURA</small><h3>' + escapeHTML(subject.name) + '</h3><p>' + Number(subject.credits) + " créditos · Promedio: " + gradeText + '</p>' + history + simulator + notesMarkup + '<div class="subject-actions"><button type="button" data-add-assessment="' + index + '">＋ Evaluación</button><button type="button" data-edit-subject="' + index + '">Editar materia</button><button type="button" data-delete-subject="' + index + '">Eliminar</button></div></article>';
  }).join("") || '<div class="empty-state">Todavía no hay materias. Añade las asignaturas de tu semestre para comenzar.</div>';
  $("#task-subject-options").innerHTML = data.subjects.map((subject) => '<option value="' + escapeHTML(subject.name) + '"></option>').join("");
  updateGradeSimulators();
  const taskQuery = ($("#task-search")?.value || "").trim().toLocaleLowerCase("es-MX");
  const taskFilter = $("#task-filter")?.value || "all";
  const visibleTasks = data.tasks.map((task,index) => ({task,index})).filter(({task}) => taskFilter === "pending" ? !task.done : taskFilter === "done" ? task.done : taskFilter === "high" ? !task.done && task.priority === "Alta" : true).filter(({task}) => !taskQuery || [task.title,task.subject].some(value => String(value || "").toLocaleLowerCase("es-MX").includes(taskQuery)));
  $("#tasks-list").innerHTML = visibleTasks.map(({task,index}) => '<div class="row task-row"><span><b>' + escapeHTML(task.title) + '</b><small>' + escapeHTML(task.subject || "Sin materia") + " · " + escapeHTML(task.date || "Sin fecha") + '</small><small class="task-priority priority-' + escapeHTML((task.priority || "Media").toLowerCase()) + '">Prioridad: ' + escapeHTML(task.priority || "Media") + '</small></span><span><label><input type="checkbox" data-done="' + index + '"' + (task.done ? " checked" : "") + '> Hecha</label> <button type="button" data-edit-task="' + index + '">Editar</button> <button type="button" data-del="' + index + '" aria-label="Eliminar tarea">×</button></span></div>').join("") || "<p>No hay tareas que coincidan con el filtro.</p>";
  $("#grade-list").innerHTML = data.subjects.map((subject) => '<div class="row"><b>' + escapeHTML(subject.name) + "</b><span>" + (effectiveGrade(subject) === null ? "Sin calificar" : effectiveGrade(subject).toFixed(2)) + "</span></div>").join("") || "<p>Agrega materias y evaluaciones para consultar tu promedio.</p>";
  const monthDate = new Date(today.getFullYear(), today.getMonth(), 1);
  $("#month").textContent = monthDate.toLocaleDateString("es-MX", { month: "long", year: "numeric" });
  const firstDay = (monthDate.getDay() + 6) % 7, days = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const headers = ["L","M","M","J","V","S","D"].map((day) => '<div class="day"><small>' + day + "</small></div>").join("");
  const blanks = Array.from({length:firstDay}, () => '<div class="day"></div>').join("");
  const dates = Array.from({length:days}, (_,index) => '<div class="day">' + (index + 1) + "</div>").join("");
  $("#calendar-grid").innerHTML = headers + blanks + dates;
  renderStudySchedule();
  renderStudyGoalsAndStats();

  $("#name").value = data.profile.name;
  $("#university").value = data.profile.university;
  $("#career").value = data.profile.career;
  $("#semester").value = data.profile.semester;
  $("#approved").value = data.profile.approved;
  $("#total").value = data.profile.total;
  renderCareers();
  renderCareerContext();
  renderProfileList();
  renderGettingStarted();
  refreshProfileSelector();
}
const labels = {
  dashboard: ["Inicio","Tu semestre, <em>bajo control.</em>","Organiza tus materias, pendientes y objetivos en un solo lugar."],
  careers: ["Explorar carreras","Encuentra tu <em>ruta académica.</em>","Compara carreras afines organizadas en tres grandes áreas."],
  subjects: ["Mis materias","Tus materias, <em>bien organizadas.</em>","Administra tus asignaturas."],
  tasks: ["Tareas y entregas","Que nada se <em>te pase.</em>","Consulta tus pendientes."],
  calendar: ["Calendario","Visualiza tu <em>semana.</em>","Fechas importantes."],
  grades: ["Calificaciones","Mide tu <em>avance.</em>","Consulta tus resultados."],
  "unam-plan": ["Mi plan UNAM","Tu mapa <em>curricular.</em>","Consulta asignaturas oficiales por semestre y registra tus materias acreditadas."],
  progress: ["Mi progreso","Cada semestre <em>cuenta.</em>","Visualiza tu avance."],
  profile: ["Mi perfil","Tu espacio, <em>tus reglas.</em>","Configura tu información."]
};
function go(view) {
  $$(".view").forEach((element) => element.classList.remove("active"));
  $("#" + (view === "progress" ? "progress-view" : view)).classList.add("active");
  $$("nav button").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  $("#crumb").textContent = labels[view][0];
  $("#title").innerHTML = labels[view][1];
  $("#subtitle").textContent = labels[view][2];
}
$$("[data-view]").forEach((button) => button.addEventListener("click", () => go(button.dataset.view)));
$$("[data-go]").forEach((button) => button.addEventListener("click", () => go(button.dataset.go)));
$("#guide-steps").addEventListener("click", (event) => { const button = event.target.closest("[data-guide-go]"); if (button) go(button.dataset.guideGo); });
$("#career-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-career]");
  if (!button) return;
  data.profile.career = button.dataset.career;
  save(); render(); go("profile");
});
function openTaskDialog(taskIndex = null) {
  const panel = $("#task-dialog");
  if (!panel) return;
  panel.hidden = false;
  const form = $("#task-form");
  form.elements.taskIndex.value = taskIndex === null ? "" : String(taskIndex);
  const task = taskIndex === null ? null : data.tasks[taskIndex];
  if (!task) form.reset();
  $("#task-dialog h2").textContent = task ? "Editar tarea" : "Nueva tarea";
  if (task) { $("#task-title").value = task.title || ""; $("#task-subject").value = task.subject || ""; $("#task-date").value = task.date || ""; $("#task-priority").value = task.priority || "Media"; }
  const date = $("#task-date");
  if (date && !date.value) date.value = iso(today);
  window.setTimeout(() => $("#task-title")?.focus(), 0);
}
function closeTaskDialog() {
  const panel = $("#task-dialog");
  if (panel) panel.hidden = true;
}
$("#new-task").type = "button";
$("#add-task-2").type = "button";
$("#new-task").addEventListener("click", openTaskDialog);
$("#add-task-2").addEventListener("click", openTaskDialog);
document.addEventListener("click", (event) => {
  if (event.target.closest("#new-task, #add-task-2")) {
    event.preventDefault();
    openTaskDialog();
  }
});
$("#add-subject").addEventListener("click", () => { const form=$("#subject-form"); form.reset(); form.elements.subjectIndex.value=""; $("#subject-dialog h2").textContent="Nueva materia"; $("#subject-dialog").showModal(); });
$("#cancel-task").addEventListener("click", closeTaskDialog);
$("#cancel-subject").addEventListener("click", () => $("#subject-dialog").close());
$("#task-form").addEventListener("submit", (event) => {
  event.preventDefault();
  data.tasks = Array.isArray(data.tasks) ? data.tasks : [];
  const taskIndex = event.target.elements.taskIndex.value;
  const task = {title:$("#task-title").value.trim(),subject:$("#task-subject").value.trim(),date:$("#task-date").value,priority:$("#task-priority").value};
  if (taskIndex !== "") { const old = data.tasks[Number(taskIndex)]; if (old) data.tasks[Number(taskIndex)] = {...old,...task}; }
  else data.tasks.push({...task,done:false});
  save(); render(); closeTaskDialog(); event.target.reset(); $("#task-dialog h2").textContent = "Nueva tarea";
});
$("#subject-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const grade = $("#subject-grade").value;
  const subject = {name:$("#subject-name").value.trim(),credits:Number($("#subject-credits").value),grade:grade === "" ? null : Number(grade)};
  const subjectIndex = event.target.elements.subjectIndex.value;
  if (subjectIndex !== "") { const previous = data.subjects[Number(subjectIndex)] || {}; data.subjects[Number(subjectIndex)] = {...previous,...subject,assessments:Array.isArray(previous.assessments) ? previous.assessments : []}; } else data.subjects.push({...subject,assessments:[]});
  save(); render(); $("#subject-dialog").close(); event.target.reset(); $("#subject-dialog h2").textContent="Nueva materia";
});
$("#unam-curriculum").addEventListener("change", (event) => {
  if (event.target.id === "curriculum-semester-filter") {
    data.curriculumSemester = event.target.value;
    save(); renderCurriculum();
    return;
  }
  const key = event.target.dataset.planCourse;
  if (!key) return;
  data.planProgress = data.planProgress || {};
  data.planProgress[key] = event.target.checked;
  save(); renderCurriculum();
});
function renderStudySchedule() {
  const root=$("#weekly-schedule"); if(!root)return;
  const days=["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];
  const schedule=Array.isArray(data.schedule)?data.schedule:[];
  root.innerHTML=days.map(day=>{const items=schedule.map((item,index)=>({item,index})).filter(x=>x.item.day===day).sort((a,b)=>(a.item.time||"").localeCompare(b.item.time||""));return '<section class="schedule-day"><h3>'+day+'</h3>'+(items.length?items.map(({item,index})=>'<article class="schedule-entry"><time>'+escapeHTML(item.time||"")+'</time><span><b>'+escapeHTML(item.subject||"Actividad")+'</b><small>'+escapeHTML(item.location||"Sin aula")+'</small></span><button type="button" data-delete-schedule="'+index+'" aria-label="Eliminar horario">×</button></article>').join(""):'<p class="muted">Sin actividades</p>')+'</section>';}).join("");
}
function renderStudyGoalsAndStats() {
  const goalsRoot=$("#study-goals-list");
  const goals=Array.isArray(data.goals)?data.goals:[];
  if(goalsRoot)goalsRoot.innerHTML=goals.map((goal,index)=>'<article class="goal-row"><label><input type="checkbox" data-goal-done="'+index+'"'+(goal.done?" checked":"")+'> <span><b>'+escapeHTML(goal.title)+'</b><small>'+(goal.date?'Fecha objetivo: '+escapeHTML(goal.date):'Sin fecha límite')+'</small></span></label><button type="button" data-delete-goal="'+index+'" aria-label="Eliminar meta">×</button></article>').join("")||'<p class="muted">Aún no has creado metas. Define un objetivo pequeño y medible.</p>';
  const stats=$("#academic-stats");
  if(stats){const assessments=data.subjects.flatMap(s=>Array.isArray(s.assessments)?s.assessments:[]),completed=data.tasks.filter(t=>t.done).length,total=data.tasks.length,done=data.goals.filter(g=>g.done).length,goalTotal=data.goals.length,grades=data.subjects.map(effectiveGrade).filter(g=>g!==null&&Number.isFinite(g)),mean=grades.length?(grades.reduce((s,g)=>s+g,0)/grades.length).toFixed(2):"—",strong=grades.filter(g=>g>=8).length;
  stats.innerHTML='<div class="stats-grid"><article><strong>'+mean+'</strong><small>Promedio general</small></article><article><strong>'+data.subjects.length+'</strong><small>Materias registradas</small></article><article><strong>'+assessments.length+'</strong><small>Evaluaciones</small></article><article><strong>'+completed+'/'+total+'</strong><small>Tareas completadas</small></article><article><strong>'+done+'/'+goalTotal+'</strong><small>Metas cumplidas</small></article><article><strong>'+strong+'</strong><small>Materias con 8 o más</small></article></div>';}
}
function updateGradeSimulators() {
  $("#subjects-list [data-subject-card]").forEach(card => {
    const index = Number(card.dataset.subjectCard);
    const subject = data.subjects[index];
    const output = card.querySelector("[data-simulator-result]");
    const targetInput = card.querySelector("[data-target-grade]");
    if (!subject || !output || !targetInput) return;
    const target = Number(targetInput.value);
    if (!Number.isFinite(target) || target < 0 || target > 10) { output.textContent = "Introduce una meta entre 0 y 10."; return; }
    const items = (subject.assessments || []).filter(item => Number.isFinite(Number(item.score)) && item.score !== "");
    const weighted = items.filter(item => Number(item.weight) > 0);
    const unweighted = items.filter(item => !(Number(item.weight) > 0));
    if (weighted.length && unweighted.length) { output.textContent = "Unifica las ponderaciones: todas las evaluaciones deben tener peso o ninguna."; return; }
    if (weighted.length) {
      const used = weighted.reduce((sum,item) => sum + Number(item.weight),0);
      const remaining = Math.max(0,100-used);
      const earned = weighted.reduce((sum,item) => sum + Number(item.score)*Number(item.weight),0);
      if (remaining <= 0) {
        const finalGrade = earned/100;
        output.textContent = finalGrade >= target ? "Meta alcanzada: " + finalGrade.toFixed(2) + "/10." : "Ya no queda ponderación disponible; resultado final " + finalGrade.toFixed(2) + "/10.";
        return;
      }
      const needed = (target*100-earned)/remaining;
      output.textContent = needed <= 0 ? "Ya alcanzaste la meta; puedes obtener 0 en lo restante." : needed > 10 ? "Necesitarías " + needed.toFixed(2) + "/10: la meta ya no es alcanzable." : "Necesitas " + needed.toFixed(2) + "/10 en el " + remaining + "% restante.";
    } else {
      const countInput = card.querySelector("[data-future-count]");
      const future = Math.max(1,Math.min(20,Number(countInput?.value)||1));
      const current = items.reduce((sum,item)=>sum+Number(item.score),0);
      const needed = (target*(items.length+future)-current)/future;
      output.textContent = needed <= 0 ? "Meta alcanzada; puedes obtener 0 en las evaluaciones restantes." : needed > 10 ? "Necesitarías " + needed.toFixed(2) + "/10: la meta ya no es alcanzable." : "Necesitas promediar " + needed.toFixed(2) + "/10 en las " + future + " evaluación(es) restantes.";
    }
  });
}
$("#subjects-list").addEventListener("input", event => {
  if (event.target.matches("[data-target-grade], [data-future-count]")) updateGradeSimulators();
});

function openAssessmentDialog(subjectIndex, assessmentIndex = "") {
  const form = $("#assessment-form");
  form.reset();
  form.elements.subjectIndex.value = String(subjectIndex);
  form.elements.assessmentIndex.value = assessmentIndex === "" ? "" : String(assessmentIndex);
  const item = assessmentIndex === "" ? null : data.subjects[subjectIndex]?.assessments?.[Number(assessmentIndex)];
  $("#assessment-name").value = item?.name || "";
  $("#assessment-date").value = item?.date || iso(today);
  $("#assessment-score").value = item?.score ?? "";
  $("#assessment-weight").value = item?.weight ?? "";
  $("#assessment-dialog h2").textContent = item ? "Editar evaluación" : "Nueva evaluación";
  $("#assessment-dialog").showModal();
}
$("#subjects-list").addEventListener("input",event=>{const field=event.target.closest("[data-subject-notes]");if(field){const s=data.subjects[Number(field.dataset.subjectNotes)];if(s){s.notes=field.value;save();}}});
$("#subjects-list").addEventListener("click", (event) => {
  const addResource=event.target.closest("[data-add-resource]");
  if(addResource){const index=Number(addResource.dataset.addResource),card=addResource.closest("[data-subject-card]"),subject=data.subjects[index],title=card.querySelector("[data-resource-title]").value.trim(),url=card.querySelector("[data-resource-url]").value.trim();if(!subject||!url)return;if(!/^https?:\/\//i.test(url)){alert("El enlace debe comenzar con http:// o https://");return;}subject.resources=Array.isArray(subject.resources)?subject.resources:[];subject.resources.push({title:title||url,url});save();render();return;}
  const removeResource=event.target.closest("[data-delete-resource]");
  if(removeResource){const [si,ri]=removeResource.dataset.deleteResource.split(":").map(Number);data.subjects[si]?.resources?.splice(ri,1);save();render();return;}
  const addAssessment = event.target.closest("[data-add-assessment]");
  if (addAssessment) { openAssessmentDialog(Number(addAssessment.dataset.addAssessment)); return; }
  const editAssessment = event.target.closest("[data-edit-assessment]");
  if (editAssessment) { const [subjectIndex,assessmentIndex] = editAssessment.dataset.editAssessment.split(":").map(Number); openAssessmentDialog(subjectIndex,assessmentIndex); return; }
  const deleteAssessment = event.target.closest("[data-delete-assessment]");
  if (deleteAssessment) { const [subjectIndex,assessmentIndex] = deleteAssessment.dataset.deleteAssessment.split(":").map(Number); const items=data.subjects[subjectIndex]?.assessments; if(!items)return; if(!window.confirm("¿Eliminar esta evaluación?"))return; items.splice(assessmentIndex,1); save(); render(); return; }
  const edit = event.target.closest("[data-edit-subject]");
  if (edit) { const index=Number(edit.dataset.editSubject),subject=data.subjects[index],form=$("#subject-form"); if(!subject)return; form.elements.subjectIndex.value=String(index); $("#subject-name").value=subject.name||""; $("#subject-credits").value=subject.credits||8; $("#subject-grade").value=subject.grade??""; $("#subject-dialog h2").textContent="Editar materia"; $("#subject-dialog").showModal(); return; }
  const remove = event.target.closest("[data-delete-subject]");
  if (remove) { const subject=data.subjects[Number(remove.dataset.deleteSubject)]; if(!subject)return; if(!window.confirm('¿Eliminar la materia "'+subject.name+'"? Las tareas asociadas conservarán el nombre escrito.'))return; data.subjects.splice(Number(remove.dataset.deleteSubject),1); save(); render(); }
});
$("#cancel-assessment").addEventListener("click", () => $("#assessment-dialog").close());
$("#assessment-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const subjectIndex = Number(form.elements.subjectIndex.value);
  const subject = data.subjects[subjectIndex];
  if (!subject) return;
  const weightValue = $("#assessment-weight").value;
  const weight = weightValue === "" ? 0 : Number(weightValue);
  if (!Array.isArray(subject.assessments)) subject.assessments = [];
  const existingIndex = form.elements.assessmentIndex.value;
  const item = {name:$("#assessment-name").value.trim(),date:$("#assessment-date").value,score:Number($("#assessment-score").value),weight};
  const othersWeight = subject.assessments.reduce((sum,current,index) => sum + (index === Number(existingIndex) ? 0 : Number(current.weight) || 0),0);
  if (weight > 0 && othersWeight + weight > 100) { alert("La suma de las ponderaciones no puede superar 100%."); return; }
  if (existingIndex !== "") subject.assessments[Number(existingIndex)] = item; else subject.assessments.push(item);
  save(); render(); $("#assessment-dialog").close();
});
$("#schedule-form").addEventListener("submit",event=>{event.preventDefault();const form=event.target;data.schedule.push({day:form.elements.day.value,time:form.elements.time.value,subject:form.elements.subject.value.trim(),location:form.elements.location.value.trim()});save();renderStudySchedule();form.reset();});
$("#weekly-schedule").addEventListener("click",event=>{const b=event.target.closest("[data-delete-schedule]");if(!b)return;data.schedule.splice(Number(b.dataset.deleteSchedule),1);save();renderStudySchedule();});
$("#goal-form").addEventListener("submit",event=>{event.preventDefault();const form=event.target;data.goals.push({title:form.elements.title.value.trim(),date:form.elements.date.value,done:false});save();renderStudyGoalsAndStats();form.reset();});
$("#study-goals-list").addEventListener("change",event=>{const input=event.target.closest("[data-goal-done]");if(!input)return;const goal=data.goals[Number(input.dataset.goalDone)];if(goal)goal.done=input.checked;save();renderStudyGoalsAndStats();});
$("#study-goals-list").addEventListener("click",event=>{const b=event.target.closest("[data-delete-goal]");if(!b)return;data.goals.splice(Number(b.dataset.deleteGoal),1);save();renderStudyGoalsAndStats();});
$("#task-search").addEventListener("input", render);
$("#task-filter").addEventListener("change", render);
$("#tasks-list").addEventListener("click", (event) => {
  const edit = event.target.closest("[data-edit-task]");
  if (edit) { openTaskDialog(Number(edit.dataset.editTask)); return; }
  const remove = event.target.closest("[data-del]");
  if (remove) { data.tasks.splice(Number(remove.dataset.del),1); save(); render(); }
});
$("#tasks-list").addEventListener("change", (event) => {
  const index = event.target.dataset.done;
  if (index !== undefined) { data.tasks[Number(index)].done = event.target.checked; save(); render(); }
});
$("#profile-form").addEventListener("submit", (event) => {
  event.preventDefault();
  data.profile = {name:$("#name").value,university:"Universidad Nacional Autónoma de México (UNAM)",career:$("#career").value,semester:Number($("#semester").value),approved:Math.max(0,Number($("#approved").value)||0),total:Math.max(0,Number($("#total").value)||0)};
  save(); render(); alert("Cambios guardados en este perfil");
});
$("#profile-select").addEventListener("change", (event) => switchProfile(event.target.value));
$("#create-profile").addEventListener("click", () => $("#profile-dialog").showModal());
$("#create-profile-inline").addEventListener("click", () => $("#profile-dialog").showModal());
$("#cancel-profile").addEventListener("click", () => $("#profile-dialog").close());
$("#profile-create-form").addEventListener("submit", (event) => {
  event.preventDefault();
  createProfile($("#new-profile-name").value.trim(), $("#new-profile-career").value, Number($("#new-profile-semester").value) || 1);
  $("#profile-dialog").close(); event.target.reset();
});
$("#profile-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-switch-profile]");
  if (button) switchProfile(button.dataset.switchProfile);
});
const applyTheme = (theme) => {
  const dark = theme !== "light";
  document.body.classList.toggle("dark", dark);
  localStorage.setItem("uh-theme", dark ? "dark" : "light");
  $("#theme").textContent = dark ? "☀ Tema claro" : "☾ Tema oscuro";
  $("#theme").setAttribute("aria-label", dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
};
applyTheme(localStorage.getItem("uh-theme") || "dark");
$("#theme").addEventListener("click", () => {
  applyTheme(document.body.classList.contains("dark") ? "light" : "dark");
});
render();