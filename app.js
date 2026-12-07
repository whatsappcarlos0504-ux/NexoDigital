// =========================================================
// 1. BANCO DE PREGUNTAS PSICOMÉTRICAS (10 REACTIVOS)
// =========================================================
const psychometricQuestions = [
  {
    id: "q1",
    question: "1. Surge un problema urgente en un proyecto sin instrucciones claras. ¿Cuál es tu primera reacción?",
    options: [
      { text: "Analizo los datos disponibles y busco la causa raíz antes de actuar.", trait: "analitico" },
      { text: "Tomo la iniciativa, organizo al equipo y asigno responsabilidades.", trait: "liderazgo" },
      { text: "Propongo una solución alternativa fuera de lo convencional.", trait: "creativo" },
      { text: "Reviso los protocolos establecidos para asegurar que no falte ningún paso.", trait: "metodico" }
    ]
  },
  {
    id: "q2",
    question: "2. ¿En qué tipo de tarea sientes que aportas mayor valor a una empresa?",
    options: [
      { text: "Detectando patrones, métricas o fallos en procesos complejos.", trait: "analitico" },
      { text: "Motivando personas, negociando y cerrando acuerdos.", trait: "liderazgo" },
      { text: "Diseñando conceptos nuevos, campañas o mejorando la experiencia.", trait: "creativo" },
      { text: "Manteniendo el orden, la documentación y los tiempos de entrega exactos.", trait: "metodico" }
    ]
  },
  {
    id: "q3",
    question: "3. Cuando trabajas bajo presión con una fecha límite cercana:",
    options: [
      { text: "Priorizo las tareas según su impacto lógico y numérico.", trait: "analitico" },
      { text: "Mantengo la calma del grupo y tomo decisiones rápidas.", trait: "liderazgo" },
      { text: "Encuentro atajos ingeniosos para resolver bloqueos.", trait: "creativo" },
      { text: "Sigo mi lista de verificación punto por punto sin saltarme detalles.", trait: "metodico" }
    ]
  },
  {
    id: "q4",
    question: "4. Si tienes que presentar una propuesta importante frente a directivos:",
    options: [
      { text: "Respaldo cada argumento con estadísticas, pruebas y proyecciones.", trait: "analitico" },
      { text: "Enfoco el mensaje en la visión estratégica y los objetivos de negocio.", trait: "liderazgo" },
      { text: "Uso ejemplos visuales e ideas frescas que capturen su atención.", trait: "creativo" },
      { text: "Entrego un documento estructurado, impecable y sin margen de error.", trait: "metodico" }
    ]
  },
  {
    id: "q5",
    question: "5. Ante un desacuerdo fuerte entre dos compañeros de equipo, ¿qué sueles hacer?",
    options: [
      { text: "Busco hechos objetivos y datos neutros para aclarar el conflicto.", trait: "analitico" },
      { text: "Intervengo como mediador y tomo una resolución para avanzar.", trait: "liderazgo" },
      { text: "Planteo un enfoque distinto que integre lo mejor de ambas posturas.", trait: "creativo" },
      { text: "Reviso los roles y acuerdos definidos inicialmente para ordenar el trabajo.", trait: "metodico" }
    ]
  },
  {
    id: "q6",
    question: "6. ¿Qué tipo de entorno laboral te resulta más cómodo a largo plazo?",
    options: [
      { text: "Uno donde pueda investigar, diagnosticar y resolver retos técnicos.", trait: "analitico" },
      { text: "Uno dinámico donde pueda coordinar proyectos y dirigir metas.", trait: "liderazgo" },
      { text: "Uno flexible y cambiante que fomente la experimentación.", trait: "creativo" },
      { text: "Uno estable, con reglas claras, flujos definidos y buena previsibilidad.", trait: "metodico" }
    ]
  },
  {
    id: "q7",
    question: "7. Cuando debes aprender una herramienta o sistema nuevo por tu cuenta:",
    options: [
      { text: "Pruebo cómo funciona su lógica interna y qué variables la afectan.", trait: "analitico" },
      { text: "Identifico rápido cómo aplicarla para mejorar el rendimiento del equipo.", trait: "liderazgo" },
      { text: "Exploro combinaciones poco comunes para descubrir usos creativos.", trait: "creativo" },
      { text: "Leo la guía o manual en orden y practico ejercicios paso a paso.", trait: "metodico" }
    ]
  },
  {
    id: "q8",
    question: "8. Al terminar un proyecto importante, ¿qué revisas primero?",
    options: [
      { text: "Los indicadores de rendimiento y resultados medibles obtenidos.", trait: "analitico" },
      { text: "El cumplimiento de los objetivos generales y el ánimo del equipo.", trait: "liderazgo" },
      { text: "Qué aspectos se pueden reinventar o hacer aún más originales la próxima vez.", trait: "creativo" },
      { text: "Que todos los archivos, registros y cierres estén completos y correctos.", trait: "metodico" }
    ]
  },
  {
    id: "q9",
    question: "9. Si notas que un proceso cotidiano consume demasiado tiempo:",
    options: [
      { text: "Mido los tiempos de cada etapa para ubicar el cuello de botella.", trait: "analitico" },
      { text: "Reúno a los involucrados para redistribuir cargas y agilizar el avance.", trait: "liderazgo" },
      { text: "Imagino una forma completamente distinta de lograr el mismo resultado.", trait: "creativo" },
      { text: "Estandarizo una secuencia clara para evitar repeticiones o errores.", trait: "metodico" }
    ]
  },
  {
    id: "q10",
    question: "10. ¿Qué frase describe mejor tu estilo profesional?",
    options: [
      { text: "“Si se puede medir y analizar, se puede entender y mejorar.”", trait: "analitico" },
      { text: "“Un buen rumbo y un equipo alineado hacen que las cosas sucedan.”", trait: "liderazgo" },
      { text: "“Siempre existe una idea nueva capaz de transformar lo ordinario.”", trait: "creativo" },
      { text: "“La constancia, el orden y el detalle sostienen cualquier buen resultado.”", trait: "metodico" }
    ]
  }
];

const traitLabels = {
  analitico: "Pensamiento Analítico y Lógica",
  liderazgo: "Liderazgo y Toma de Decisiones",
  creativo: "Innovación y Resolución Creativa",
  metodico: "Organización y Atención al Detalle"
};

// =========================================================
// 2. ESTADO GLOBAL Y PERSISTENCIA (LOCALSTORAGE)
// =========================================================
const STORAGE_KEYS = {
  USERS: "nexodigital_users_v1",
  SESSION: "nexodigital_session_v1",
  JOBS: "nexodigital_jobs_v1",
  APPS: "nexodigital_apps_v1"
};

let authRole = "candidate"; // "candidate" | "company"
let authMode = "login";     // "login" | "register"

let users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [
  {
    id: "u-cand-1",
    role: "candidate",
    name: "Alejandro Mendoza",
    companyName: null,
    email: "candidato@demo.com",
    password: "1234",
    psychometricProfile: null
  },
  {
    id: "u-comp-1",
    role: "company",
    name: "Carla Herrera",
    companyName: "DataCore Soluciones",
    email: "empresa@demo.com",
    password: "1234",
    psychometricProfile: null
  }
];

let currentUser = JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION)) || null;
let candidateProfile = currentUser && currentUser.role === "candidate"
  ? currentUser.psychometricProfile
  : null;

let jobs = JSON.parse(localStorage.getItem(STORAGE_KEYS.JOBS)) || [
  {
    id: 101,
    company: "DataCore Soluciones",
    title: "Analista de Inteligencia de Negocios",
    salary: "$22,000 MXN",
    modality: "Remoto",
    targetTrait: "analitico",
    address: "Torre Esmeralda II, Piso 14, CDMX",
    desc: "Interpretación de métricas operativas, optimización de procesos y reportes estratégicos."
  },
  {
    id: 102,
    company: "Grupo Impulso Comercial",
    title: "Coordinador de Operaciones y Equipos",
    salary: "$25,000 MXN",
    modality: "Híbrido",
    targetTrait: "liderazgo",
    address: "Av. Insurgentes Sur 1450, Col. Actipan",
    desc: "Liderazgo de células de trabajo, seguimiento de metas trimestrales y toma de decisiones."
  },
  {
    id: 103,
    company: "Estudio Nébula Digital",
    title: "Especialista en Innovación de Producto",
    salary: "$19,500 MXN",
    modality: "Remoto",
    targetTrait: "creativo",
    address: "Calle Colima 161, Roma Norte",
    desc: "Diseño de soluciones centradas en el usuario y conceptualización de nuevos servicios."
  },
  {
    id: 104,
    company: "Logística Integral del Centro",
    title: "Supervisor de Control de Calidad y Procesos",
    salary: "$18,000 MXN",
    modality: "Presencial",
    targetTrait: "metodico",
    address: "Parque Industrial Norte, Nave 4, Tepotzotlán",
    desc: "Auditoría documental, cumplimiento normativo y control exacto de inventarios."
  }
];

let applications = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPS)) || [
  {
    id: 5001,
    jobId: 101,
    candidateName: "Mariana Torres",
    dominantTrait: "analitico",
    scores: { analitico: 70, liderazgo: 20, creativo: 10, metodico: 0 },
    status: "En Entrevista Online",
    meetingLink: "https://meet.psicohire.demo/sala-5001",
    hiringCode: null
  }
];

function saveState() {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(jobs));
  localStorage.setItem(STORAGE_KEYS.APPS, JSON.stringify(applications));
  if (currentUser) {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(currentUser));
  } else {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  }
}

// =========================================================
// 3. AUTENTICACIÓN, INICIALIZACIÓN Y NAVEGACIÓN
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  renderPsychometricTest();
  applyAuthState();
  renderJobs();
  renderApplications();
  renderCompanyCandidates();
});

function setAuthRole(role) {
  authRole = role;
  document.getElementById("authTabCandidate").classList.toggle("active", role === "candidate");
  document.getElementById("authTabCompany").classList.toggle("active", role === "company");

  const companyExtra = document.getElementById("companyExtraFields");
  const nameLabel = document.getElementById("registerNameLabel");
  const nameInput = document.getElementById("registerName");
  const companyInput = document.getElementById("registerCompanyName");

  if (role === "company") {
    companyExtra.classList.remove("hidden");
    nameLabel.textContent = "Nombre del Reclutador / Responsable";
    nameInput.placeholder = "Ej. Carlos Navarro";
    companyInput.required = true;
  } else {
    companyExtra.classList.add("hidden");
    nameLabel.textContent = "Nombre Completo";
    nameInput.placeholder = "Ej. Valeria Ramírez";
    companyInput.required = false;
  }
}

function setAuthMode(mode) {
  authMode = mode;
  document.getElementById("modeLoginBtn").classList.toggle("active", mode === "login");
  document.getElementById("modeRegisterBtn").classList.toggle("active", mode === "register");

  document.getElementById("loginForm").classList.toggle("hidden", mode !== "login");
  document.getElementById("registerForm").classList.toggle("hidden", mode !== "register");
}

document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;

  const found = users.find(
    u => u.email.toLowerCase() === email && u.password === password && u.role === authRole
  );

  if (!found) {
    alert("Credenciales incorrectas o el correo no corresponde al rol seleccionado.");
    return;
  }

  loginSuccess(found);
});

document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim().toLowerCase();
  const password = document.getElementById("registerPassword").value;
  const companyName = authRole === "company"
    ? document.getElementById("registerCompanyName").value.trim()
    : null;

  const emailExists = users.some(u => u.email.toLowerCase() === email);
  if (emailExists) {
    alert("Ya existe una cuenta registrada con ese correo electrónico.");
    return;
  }

  const newUser = {
    id: `u-${Date.now()}`,
    role: authRole,
    name,
    companyName,
    email,
    password,
    psychometricProfile: null
  };

  users.push(newUser);
  this.reset();
  loginSuccess(newUser);
});

function quickDemoLogin(role) {
  const demoUser = users.find(u => u.role === role);
  if (demoUser) loginSuccess(demoUser);
}

function loginSuccess(user) {
  currentUser = user;
  candidateProfile = user.role === "candidate" ? user.psychometricProfile : null;

  if (user.role === "candidate") {
    const nameInput = document.getElementById("candidateNameInput");
    if (nameInput) nameInput.value = user.name;
    restoreCandidateProfileUI();
  } else if (user.role === "company" && user.companyName) {
    const jobCompanyInput = document.getElementById("jobCompany");
    if (jobCompanyInput && !jobCompanyInput.value) {
      jobCompanyInput.value = user.companyName;
    }
  }

  saveState();
  applyAuthState();
  renderJobs();
  renderApplications();
  renderCompanyCandidates();
}

function logoutUser() {
  currentUser = null;
  candidateProfile = null;
  saveState();
  applyAuthState();
}

function applyAuthState() {
  const authView = document.getElementById("authView");
  const candidateView = document.getElementById("candidateView");
  const companyView = document.getElementById("companyView");
  const navControls = document.getElementById("navUserControls");
  const badge = document.getElementById("currentUserBadge");

  authView.classList.remove("active");
  candidateView.classList.remove("active");
  companyView.classList.remove("active");

  if (!currentUser) {
    authView.classList.add("active");
    navControls.classList.add("hidden");
    return;
  }

  navControls.classList.remove("hidden");
  if (currentUser.role === "candidate") {
    badge.innerHTML = `<i class="fa-solid fa-user-tie"></i> ${currentUser.name} (Candidato)`;
    candidateView.classList.add("active");
    restoreCandidateProfileUI();
  } else {
    const labelEmpresa = currentUser.companyName
      ? `${currentUser.companyName} (${currentUser.name})`
      : currentUser.name;
    badge.innerHTML = `<i class="fa-solid fa-building"></i> ${labelEmpresa} (Empresa)`;
    companyView.classList.add("active");
  }
}

function restoreCandidateProfileUI() {
  const titleEl = document.getElementById("profileResultTitle");
  const descEl = document.getElementById("profileResultDesc");
  const warningEl = document.getElementById("noTestWarning");
  const resultsPanel = document.getElementById("testResultsPanel");

  if (!candidateProfile) {
    titleEl.textContent = "Pendiente de Test";
    descEl.textContent = "Realiza el test para desbloquear vacantes compatibles";
    warningEl.classList.remove("hidden");
    resultsPanel.classList.add("hidden");
    return;
  }

  const maxScore = Math.max(...Object.values(candidateProfile.scores));
  titleEl.textContent = traitLabels[candidateProfile.dominantTrait];
  descEl.textContent = `Evaluación completada (${maxScore}% afinidad principal)`;
  warningEl.classList.add("hidden");
  resultsPanel.classList.remove("hidden");

  document.getElementById("resultSummaryText").innerHTML = `
    Hola <strong>${candidateProfile.name}</strong>, según tus respuestas, tu fortaleza laboral dominante es 
    <strong>${traitLabels[candidateProfile.dominantTrait]}</strong>. Hemos ordenado las convocatorias según tu compatibilidad real.
  `;

  document.getElementById("traitsBarsContainer").innerHTML = Object.keys(candidateProfile.scores).map(trait => `
    <div class="trait-box">
      <div style="display:flex; justify-content:space-between; font-size:0.85rem; font-weight:600;">
        <span>${traitLabels[trait]}</span>
        <span>${candidateProfile.scores[trait]}%</span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${candidateProfile.scores[trait]}%"></div>
      </div>
    </div>
  `).join("");
}

function switchCandidateTab(tabId, btnElement) {
  document.querySelectorAll(".tab-content").forEach(tab => tab.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));

  document.getElementById(tabId).classList.add("active");
  if (btnElement) btnElement.classList.add("active");
}

// =========================================================
// 4. LÓGICA DEL TEST PSICOMÉTRICO
// =========================================================
function renderPsychometricTest() {
  const container = document.getElementById("questionsContainer");
  container.innerHTML = psychometricQuestions.map((q) => `
    <div class="question-block">
      <div class="question-title">${q.question}</div>
      ${q.options.map((opt) => `
        <label class="option-label">
          <input type="radio" name="${q.id}" value="${opt.trait}" required onchange="updateTestProgress()">
          <span>${opt.text}</span>
        </label>
      `).join("")}
    </div>
  `).join("");

  updateTestProgress();
}

function updateTestProgress() {
  const total = psychometricQuestions.length;
  const answered = document.querySelectorAll('#psychometricForm input[type="radio"]:checked').length;
  const pct = Math.round((answered / total) * 100);

  const textEl = document.getElementById("testProgressText");
  const fillEl = document.getElementById("testProgressFill");

  if (textEl) textEl.textContent = `${answered} / ${total} respondidas`;
  if (fillEl) fillEl.style.width = `${pct}%`;
}

document.getElementById("psychometricForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("candidateNameInput").value.trim() || "Candidato";
  const formData = new FormData(this);

  const rawCounts = { analitico: 0, liderazgo: 0, creativo: 0, metodico: 0 };
  for (let [, value] of formData.entries()) {
    rawCounts[value]++;
  }

  const totalQuestions = psychometricQuestions.length;
  const percentages = {};
  let dominantTrait = "analitico";
  let maxScore = -1;

  for (const trait in rawCounts) {
    const pct = Math.round((rawCounts[trait] / totalQuestions) * 100);
    percentages[trait] = pct;
    if (pct > maxScore) {
      maxScore = pct;
      dominantTrait = trait;
    }
  }

 candidateProfile = {
    name,
    dominantTrait,
    scores: percentages
  };

  if (currentUser && currentUser.role === "candidate") {
    currentUser.name = name;
    currentUser.psychometricProfile = candidateProfile;
    const idx = users.findIndex(u => u.id === currentUser.id);
    if (idx !== -1) {
      users[idx].name = name;
      users[idx].psychometricProfile = candidateProfile;
    }
  }

  saveState();
  restoreCandidateProfileUI();

  document.getElementById("noTestWarning").classList.add("hidden");
  renderJobs();
  resultsPanel.scrollIntoView({ behavior: "smooth" });
});

// =========================================================
// 5. CONVOCATORIAS Y POSTULACIÓN EN LÍNEA
// =========================================================
function renderJobs() {
  const container = document.getElementById("jobsListContainer");
  document.getElementById("jobsCount").textContent = jobs.length;

  // Ordenar vacantes si el candidato ya hizo el test
  const sortedJobs = [...jobs].sort((a, b) => {
    if (!candidateProfile) return 0;
    const scoreA = candidateProfile.scores[a.targetTrait] || 0;
    const scoreB = candidateProfile.scores[b.targetTrait] || 0;
    return scoreB - scoreA;
  });

  container.innerHTML = sortedJobs.map(job => {
    const alreadyApplied = applications.some(
      app => app.jobId === job.id && candidateProfile && app.candidateName === candidateProfile.name
    );

    let matchHtml = "";
    if (candidateProfile) {
      const affinity = candidateProfile.scores[job.targetTrait];
      const isHigh = affinity >= 50;
      matchHtml = `
        <span class="match-badge ${isHigh ? "match-high" : "match-mid"}">
          <i class="fa-solid fa-bullseye"></i> Compatibilidad Psicométrica: ${affinity}%
        </span>
      `;
    }

    return `
      <div class="job-card">
        <div>
          ${matchHtml}
          <h3>${job.title}</h3>
          <strong style="color: var(--primary); font-size: 0.9rem;">${job.company}</strong>
          <div class="job-meta">
            <span><i class="fa-solid fa-money-bill-wave"></i> ${job.salary}</span>
            <span><i class="fa-solid fa-laptop-house"></i> ${job.modality}</span>
          </div>
          <p style="font-size: 0.9rem; color: var(--muted); margin-bottom: 0.8rem;">${job.desc}</p>
          <p style="font-size: 0.82rem; background:#f1f5f9; padding:0.4rem 0.6rem; border-radius:6px;">
            <strong>Perfil buscado:</strong> ${traitLabels[job.targetTrait]}
          </p>
        </div>
        <div style="margin-top: 1.2rem;">
          <button 
            class="btn-primary full-width" 
            ${!candidateProfile || alreadyApplied ? "disabled" : ""}
            onclick="applyToJob(${job.id})">
            ${alreadyApplied 
              ? '<i class="fa-solid fa-check"></i> Postulación Enviada' 
              : (!candidateProfile ? 'Completa el Test para Postularte' : '<i class="fa-solid fa-paper-plane"></i> Postularme en Línea')}
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function applyToJob(jobId) {
  if (!candidateProfile) return;

  const newApp = {
    id: Date.now(),
    jobId,
    candidateName: candidateProfile.name,
    dominantTrait: candidateProfile.dominantTrait,
    scores: candidateProfile.scores,
    status: "Evaluado - En Revisión",
    meetingLink: null,
    hiringCode: null
  };

  applications.unshift(newApp);
  saveState();
  renderJobs();
  renderApplications();
  renderCompanyCandidates();

  alert("¡Postulación enviada! Tu perfil psicométrico ha sido transferido a la empresa.");
}

function renderApplications() {
  const container = document.getElementById("applicationsListContainer");
  const myApps = candidateProfile
    ? applications.filter(a => a.candidateName === candidateProfile.name)
    : [];

  document.getElementById("appsCount").textContent = myApps.length;

  if (myApps.length === 0) {
    container.innerHTML = `<div class="card"><p>Aún no tienes postulaciones activas. Completa tu test y postúlate a una convocatoria.</p></div>`;
    return;
  }

  container.innerHTML = myApps.map(app => {
    const job = jobs.find(j => j.id === app.jobId);
    let actionBlock = `<p style="font-size:0.88rem; color:var(--muted);">La empresa está revisando tus métricas psicométricas en línea.</p>`;

    if (app.status === "En Entrevista Online") {
      actionBlock = `
        <div style="background:#fffbeb; padding:0.8rem; border-radius:8px; margin-top:0.5rem;">
          <strong><i class="fa-solid fa-video"></i> Entrevista Virtual Agendada:</strong>
          <p style="font-size:0.85rem;">Conéctate desde casa en el enlace asignado: <a href="#" onclick="return false;">${app.meetingLink}</a></p>
        </div>
      `;
    } else if (app.status === "Contratado") {
      actionBlock = `
        <div style="background:#dcfce7; padding:0.9rem; border-radius:8px; margin-top:0.5rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <div>
            <strong style="color:#166534;"><i class="fa-solid fa-party-horn"></i> ¡Felicidades! Has sido seleccionado.</strong>
            <p style="font-size:0.85rem; color:#14532d;">Ya puedes acudir únicamente a entregar tu documentación oficial.</p>
          </div>
          <button class="btn-success" onclick="openHiringPass(${app.id})">
            <i class="fa-solid fa-id-card"></i> Ver Pase de Entrega de Papeles
          </button>
        </div>
      `;
    }

    return `
      <div class="card" style="margin-bottom: 1rem;">
        <div class="card-header" style="margin-bottom:0.5rem;">
          <div>
            <h3>${job.title}</h3>
            <span style="color:var(--primary); font-weight:600;">${job.company}</span>
          </div>
          <span class="status-pill ${getStatusClass(app.status)}">${app.status}</span>
        </div>
        ${actionBlock}
      </div>
    `;
  }).join("");
}

// =========================================================
// 6. MODO EMPRESA: PUBLICAR VACANTE Y SELECCIÓN ONLINE
// =========================================================
document.getElementById("newJobForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const newJob = {
    id: Date.now(),
    company: document.getElementById("jobCompany").value,
    title: document.getElementById("jobTitle").value,
    salary: document.getElementById("jobSalary").value,
    modality: document.getElementById("jobModality").value,
    targetTrait: document.getElementById("jobTargetTrait").value,
    address: document.getElementById("jobAddress").value,
    desc: document.getElementById("jobDesc").value
  };

  jobs.unshift(newJob);
  saveState();
  this.reset();
  renderJobs();
  alert("Convocatoria publicada exitosamente. Ya es visible para los candidatos evaluados.");
});

function renderCompanyCandidates() {
  const container = document.getElementById("companyCandidatesList");

  if (applications.length === 0) {
    container.innerHTML = `<p>No hay candidatos postulados todavía.</p>`;
    return;
  }

  container.innerHTML = applications.map(app => {
    const job = jobs.find(j => j.id === app.jobId);
    const matchScore = app.scores[job.targetTrait] || 0;

    return `
      <div class="candidate-admin-card">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.5rem;">
          <div>
            <h4>${app.candidateName}</h4>
            <p style="font-size:0.85rem; color:var(--muted);">Vacante: <strong>${job.title}</strong> (${job.company})</p>
          </div>
          <span class="status-pill ${getStatusClass(app.status)}">${app.status}</span>
        </div>

        <div style="margin: 0.75rem 0; font-size:0.85rem; background:white; padding:0.6rem; border-radius:6px; border:1px solid var(--border);">
          <div><strong>Perfil Detectado:</strong> ${traitLabels[app.dominantTrait]}</div>
          <div><strong>Afinidad con el puesto:</strong> <span style="color:var(--primary); font-weight:700;">${matchScore}%</span></div>
        </div>

        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-info-sm" onclick="updateCandidateStatus(${app.id}, 'En Entrevista Online')">
            <i class="fa-solid fa-video"></i> Citar a Entrevista Online
          </button>
          <button class="btn-success" style="padding:0.4rem 0.75rem; font-size:0.8rem;" onclick="updateCandidateStatus(${app.id}, 'Contratado')">
            <i class="fa-solid fa-user-check"></i> Contratar (Solicitar Papeles)
          </button>
          <button class="btn-danger-sm" onclick="updateCandidateStatus(${app.id}, 'Rechazado')">
            <i class="fa-solid fa-xmark"></i> Descartar
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function updateCandidateStatus(appId, newStatus) {
  const app = applications.find(a => a.id === appId);
  if (!app) return;

  app.status = newStatus;

  if (newStatus === "En Entrevista Online") {
    app.meetingLink = `https://meet.nexodigital.demo/entrevista-${app.id}`;
  } else if (newStatus === "Contratado") {
    app.hiringCode = `CONT-${Math.floor(100000 + Math.random() * 900000)}`;
  }

  renderCompanyCandidates();
  renderApplications();
}

// =========================================================
// 7. MODAL DE PASE DE ENTREGA DE DOCUMENTOS Y UTILIDADES
// =========================================================
function openHiringPass(appId) {
  const app = applications.find(a => a.id === appId);
  const job = jobs.find(j => j.id === app.jobId);

  document.getElementById("passDetailsBody").innerHTML = `
    <p><strong>Folio de Contratación:</strong> ${app.hiringCode}</p>
    <p><strong>Candidato Seleccionado:</strong> ${app.candidateName}</p>
    <p><strong>Empresa:</strong> ${job.company}</p>
    <p><strong>Puesto Adjudicado:</strong> ${job.title} (${job.salary})</p>
    <p><strong>Perfil Psicométrico Validado:</strong> ${traitLabels[app.dominantTrait]}</p>
    <hr style="margin: 0.8rem 0; border:none; border-top:1px solid #cbd5e1;">
    <p><strong><i class="fa-solid fa-location-dot"></i> Lugar de Entrega de Documentos:</strong><br>${job.address}</p>
    <p style="margin-top:0.5rem;"><strong>Documentación requerida en original y copia:</strong></p>
    <ul style="margin-left: 1.2rem; font-size:0.85rem;">
      <li>Identificación Oficial Vigente (INE / Pasaporte)</li>
      <li>CURP y Constancia de Situación Fiscal</li>
      <li>Comprobante de domicilio reciente</li>
      <li>Comprobante de último grado de estudios</li>
    </ul>
  `;

  document.getElementById("hiringPassModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("hiringPassModal").classList.add("hidden");
}

function getStatusClass(status) {
  if (status === "Contratado") return "status-contratado";
  if (status === "En Entrevista Online") return "status-entrevista";
  if (status === "Rechazado") return "status-rechazado";
  return "status-evaluado";
}