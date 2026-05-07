document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "hiretrack_ai_enterprise_applications_v1";
  const THEME_KEY = "hiretrack_ai_enterprise_theme_v1";

  const sampleApplications = [
    {
      id: crypto.randomUUID(),
      company: "Versapay",
      role: "Web Developer",
      location: "Canada Remote",
      type: "Full-time",
      status: "Applied",
      priority: "High",
      deadline: getOffsetDate(4),
      salary: "70K CAD/yr - 80K CAD/yr",
      url: "https://example.com",
      notes: "Requires JavaScript, HTML, CSS, product mindset, troubleshooting, and customer problem-solving.",
      createdAt: Date.now() - 86400000 * 3
    },
    {
      id: crypto.randomUUID(),
      company: "TrendAI",
      role: "Applied AI Junior Web Developer",
      location: "Ottawa, ON",
      type: "Part-time",
      status: "Interview",
      priority: "High",
      deadline: getOffsetDate(2),
      salary: "$25/hr",
      url: "https://example.com",
      notes: "Prepare portfolio demo, GitHub projects, DOM manipulation, API integration, and UI/UX knowledge.",
      createdAt: Date.now() - 86400000 * 2
    },
    {
      id: crypto.randomUUID(),
      company: "Oracle Partner Studio",
      role: "Frontend Product UI Intern",
      location: "London, ON",
      type: "Internship",
      status: "Wishlist",
      priority: "Medium",
      deadline: getOffsetDate(10),
      salary: "Competitive",
      url: "https://example.com",
      notes: "Good fit for enterprise UI, accessibility, responsive design, and JavaScript fundamentals.",
      createdAt: Date.now() - 86400000
    }
  ];

  const exampleResume = `PRINCE B HIRAPARA
Junior JavaScript Developer | HTML | CSS | JavaScript | Node.js | APIs | Git/GitHub
Ottawa, Ontario, Canada

Professional Profile
Entry-level JavaScript developer with Interactive Media Design training, hands-on responsive web app projects, customer service leadership, and growing backend knowledge in Node.js, APIs, database fundamentals, Linux, cloud/AWS concepts, and DevOps basics.

Technical Skills
HTML, CSS, JavaScript, DOM manipulation, responsive design, accessibility, Git, GitHub, API integration, localStorage, Node.js basics, Figma, UI/UX design, problem solving, troubleshooting.

Projects
NASA APOD Search App: Built a responsive web application using JavaScript, API fetch, localStorage favourites, modal image preview, form validation, and accessible UI patterns.
HireTrack AI: Built a job application tracker with CRUD features, filtering, sorting, localStorage, JSON export, and match analysis.

Experience
Assistant Manager, Circle K
Handled customer issues, trained team members, supported store operations, managed tasks under pressure, and solved daily technical and service problems.`;

  const exampleJob = `Web Developer
We are looking for a Web Developer who can contribute to a fast-moving product team.

Required Qualifications
- Experience working with JavaScript, HTML, and CSS.
- Experience building responsive web interfaces.
- Familiarity with APIs and Git/GitHub.
- Strong analysis, problem-solving, and troubleshooting skills.
- Collaborative personality and comfort working in a team environment.
- Ability to communicate clearly with customers and product users.
- Bachelor degree in computer science or 0-3 years equivalent experience in software development.

What You Will Do
You will help build frontend product experiences, fix bugs, investigate customer problems, work with product managers, and support successful launches.`;

  const dom = {
    navToggle: document.getElementById("navToggle"),
    navList: document.getElementById("navList"),
    themeToggle: document.getElementById("themeToggle"),
    jobForm: document.getElementById("jobForm"),
    formTitle: document.getElementById("formTitle"),
    formError: document.getElementById("formError"),
    submitBtn: document.getElementById("submitBtn"),
    cancelEditBtn: document.getElementById("cancelEditBtn"),
    companyInput: document.getElementById("companyInput"),
    roleInput: document.getElementById("roleInput"),
    locationInput: document.getElementById("locationInput"),
    typeInput: document.getElementById("typeInput"),
    statusInput: document.getElementById("statusInput"),
    priorityInput: document.getElementById("priorityInput"),
    deadlineInput: document.getElementById("deadlineInput"),
    salaryInput: document.getElementById("salaryInput"),
    urlInput: document.getElementById("urlInput"),
    notesInput: document.getElementById("notesInput"),
    searchInput: document.getElementById("searchInput"),
    filterStatus: document.getElementById("filterStatus"),
    sortInput: document.getElementById("sortInput"),
    resetBtn: document.getElementById("resetBtn"),
    exportBtn: document.getElementById("exportBtn"),
    importInput: document.getElementById("importInput"),
    jobList: document.getElementById("jobList"),
    statTotal: document.getElementById("statTotal"),
    statApplied: document.getElementById("statApplied"),
    statInterview: document.getElementById("statInterview"),
    statOffer: document.getElementById("statOffer"),
    resumeText: document.getElementById("resumeText"),
    jobText: document.getElementById("jobText"),
    analyzeBtn: document.getElementById("analyzeBtn"),
    exampleBtn: document.getElementById("exampleBtn"),
    clearMatcherBtn: document.getElementById("clearMatcherBtn"),
    copyAdviceBtn: document.getElementById("copyAdviceBtn"),
    scoreValue: document.getElementById("scoreValue"),
    scoreOrb: document.getElementById("scoreOrb"),
    matchHeadline: document.getElementById("matchHeadline"),
    matchSummary: document.getElementById("matchSummary"),
    requiredTitle: document.getElementById("requiredTitle"),
    requiredList: document.getElementById("requiredList"),
    interviewList: document.getElementById("interviewList"),
    suggestionList: document.getElementById("suggestionList")
  };

  let applications = loadApplications();
  let editingId = null;
  let lastAdviceText = "";

  initializeTheme();
  render();

  dom.navToggle.addEventListener("click", () => {
    const isOpen = dom.navList.classList.toggle("open");
    dom.navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  dom.navList.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      dom.navList.classList.remove("open");
      dom.navToggle.setAttribute("aria-expanded", "false");
    }
  });

  dom.themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
    dom.themeToggle.textContent = isLight ? "Dark Mode" : "Light Mode";
  });

  dom.jobForm.addEventListener("submit", (event) => {
    event.preventDefault();
    dom.formError.textContent = "";

    const data = getFormData();

    if (!data.company || !data.role) {
      dom.formError.textContent = "Company and role are required.";
      return;
    }

    if (data.url && !isValidUrl(data.url)) {
      dom.formError.textContent = "Please enter a valid URL or leave the URL empty.";
      return;
    }

    if (editingId) {
      applications = applications.map((app) => (app.id === editingId ? { ...app, ...data } : app));
      editingId = null;
      dom.submitBtn.textContent = "Save Application";
      dom.cancelEditBtn.hidden = true;
      dom.formTitle.textContent = "Add a new opportunity";
    } else {
      applications.unshift({
        id: crypto.randomUUID(),
        ...data,
        createdAt: Date.now()
      });
    }

    saveApplications();
    dom.jobForm.reset();
    render();
  });

  dom.cancelEditBtn.addEventListener("click", () => {
    editingId = null;
    dom.jobForm.reset();
    dom.formError.textContent = "";
    dom.submitBtn.textContent = "Save Application";
    dom.cancelEditBtn.hidden = true;
    dom.formTitle.textContent = "Add a new opportunity";
  });

  dom.searchInput.addEventListener("input", render);
  dom.filterStatus.addEventListener("change", render);
  dom.sortInput.addEventListener("change", render);

  dom.resetBtn.addEventListener("click", () => {
    const confirmed = confirm("Reset your saved applications and reload demo data?");
    if (!confirmed) return;
    applications = [...sampleApplications];
    saveApplications();
    render();
  });

  dom.jobList.addEventListener("click", (event) => {
    const actionElement = event.target.closest("[data-action]");
    if (!actionElement) return;

    const id = actionElement.dataset.id;
    const action = actionElement.dataset.action;

    if (action === "delete") {
      const confirmed = confirm("Delete this application?");
      if (!confirmed) return;
      applications = applications.filter((application) => application.id !== id);
      saveApplications();
      render();
    }

    if (action === "edit") {
      const application = applications.find((item) => item.id === id);
      if (application) startEdit(application);
    }

    if (action === "next") {
      moveToNextStatus(id);
    }
  });

  dom.exportBtn.addEventListener("click", () => {
    const data = JSON.stringify(applications, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "hiretrack-ai-applications.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });

  dom.importInput.addEventListener("change", () => {
    const file = dom.importInput.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.addEventListener("load", () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!Array.isArray(imported)) throw new Error("Invalid import");
        applications = imported.map(cleanImportedApplication);
        saveApplications();
        render();
      } catch {
        alert("Could not import this file. Please choose a valid HireTrack AI JSON export.");
      } finally {
        dom.importInput.value = "";
      }
    });

    reader.readAsText(file);
  });

  dom.analyzeBtn.addEventListener("click", analyzePremiumMatch);

  dom.exampleBtn.addEventListener("click", () => {
    dom.resumeText.value = exampleResume;
    dom.jobText.value = exampleJob;
    analyzePremiumMatch();
  });

  dom.clearMatcherBtn.addEventListener("click", () => {
    dom.resumeText.value = "";
    dom.jobText.value = "";
    resetMatchPanel();
  });

  dom.copyAdviceBtn.addEventListener("click", async () => {
    if (!lastAdviceText) {
      alert("Run the match review first.");
      return;
    }

    try {
      await navigator.clipboard.writeText(lastAdviceText);
      dom.copyAdviceBtn.textContent = "Copied";
      setTimeout(() => (dom.copyAdviceBtn.textContent = "Copy Advice"), 1200);
    } catch {
      alert("Copy failed. Please manually select the advice.");
    }
  });

  function loadApplications() {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleApplications));
      return [...sampleApplications];
    }

    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveApplications() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  }

  function initializeTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);

    if (savedTheme === "light") {
      document.body.classList.add("light");
      dom.themeToggle.textContent = "Dark Mode";
    } else {
      dom.themeToggle.textContent = "Light Mode";
    }
  }

  function getFormData() {
    return {
      company: dom.companyInput.value.trim(),
      role: dom.roleInput.value.trim(),
      location: dom.locationInput.value.trim(),
      type: dom.typeInput.value,
      status: dom.statusInput.value,
      priority: dom.priorityInput.value,
      deadline: dom.deadlineInput.value,
      salary: dom.salaryInput.value.trim(),
      url: dom.urlInput.value.trim(),
      notes: dom.notesInput.value.trim()
    };
  }

  function render() {
    renderStats();
    renderApplications();
  }

  function renderStats() {
    dom.statTotal.textContent = applications.length;
    dom.statApplied.textContent = applications.filter((app) => app.status === "Applied").length;
    dom.statInterview.textContent = applications.filter((app) => app.status === "Interview").length;
    dom.statOffer.textContent = applications.filter((app) => app.status === "Offer").length;
  }

  function renderApplications() {
    const visible = getVisibleApplications();

    if (visible.length === 0) {
      dom.jobList.innerHTML = `
        <div class="empty-state">
          <strong>No applications found.</strong>
          <p>Try changing your search/filter, or add a new opportunity.</p>
        </div>
      `;
      return;
    }

    dom.jobList.innerHTML = visible.map(createJobCard).join("");
  }

  function getVisibleApplications() {
    const query = dom.searchInput.value.trim().toLowerCase();
    const status = dom.filterStatus.value;
    const sort = dom.sortInput.value;
    const priorityValue = { High: 1, Medium: 2, Low: 3 };

    return applications
      .filter((app) => {
        const text = `${app.company} ${app.role} ${app.location} ${app.type} ${app.notes}`.toLowerCase();
        const matchesQuery = !query || text.includes(query);
        const matchesStatus = status === "All" || app.status === status;
        return matchesQuery && matchesStatus;
      })
      .sort((a, b) => {
        if (sort === "company") return a.company.localeCompare(b.company);
        if (sort === "priority") return priorityValue[a.priority] - priorityValue[b.priority];
        if (sort === "deadline") return getDeadlineValue(a.deadline) - getDeadlineValue(b.deadline);
        return b.createdAt - a.createdAt;
      });
  }

  function createJobCard(app) {
    const deadline = app.deadline ? formatDate(app.deadline) : "No follow-up";
    const link = app.url
      ? `<a href="${escapeAttr(app.url)}" target="_blank" rel="noopener">Open Posting</a>`
      : "";

    return `
      <article class="job-card">
        <div class="job-top">
          <div>
            <h3 class="job-title">${escapeHtml(app.role)}</h3>
            <p class="job-meta">
              <strong>${escapeHtml(app.company)}</strong> · ${escapeHtml(app.location || "Location not added")} · ${escapeHtml(app.type)}
            </p>
          </div>
          <span class="badge ${escapeAttr(app.status.toLowerCase())}">${escapeHtml(app.status)}</span>
        </div>

        <div class="badges">
          <span class="badge ${escapeAttr(app.priority.toLowerCase())}">${escapeHtml(app.priority)} Priority</span>
          <span class="badge">Follow-up: ${escapeHtml(deadline)}</span>
          <span class="badge">${escapeHtml(app.salary || "Salary not listed")}</span>
        </div>

        <p class="job-notes">${escapeHtml(app.notes || "No notes added yet.")}</p>

        <div class="job-actions">
          <button type="button" data-action="next" data-id="${escapeAttr(app.id)}">Next Status</button>
          <button type="button" data-action="edit" data-id="${escapeAttr(app.id)}">Edit</button>
          <button type="button" data-action="delete" data-id="${escapeAttr(app.id)}">Delete</button>
          ${link}
        </div>
      </article>
    `;
  }

  function startEdit(app) {
    editingId = app.id;
    dom.companyInput.value = app.company;
    dom.roleInput.value = app.role;
    dom.locationInput.value = app.location;
    dom.typeInput.value = app.type;
    dom.statusInput.value = app.status;
    dom.priorityInput.value = app.priority;
    dom.deadlineInput.value = app.deadline;
    dom.salaryInput.value = app.salary;
    dom.urlInput.value = app.url;
    dom.notesInput.value = app.notes;

    dom.formTitle.textContent = "Edit opportunity";
    dom.submitBtn.textContent = "Update Application";
    dom.cancelEditBtn.hidden = false;
    window.location.hash = "tracker";
    dom.companyInput.focus();
  }

  function moveToNextStatus(id) {
    const order = ["Wishlist", "Applied", "Interview", "Offer", "Rejected"];

    applications = applications.map((app) => {
      if (app.id !== id) return app;
      const currentIndex = order.indexOf(app.status);
      const nextStatus = order[Math.min(currentIndex + 1, order.length - 1)];
      return { ...app, status: nextStatus };
    });

    saveApplications();
    render();
  }

  function analyzePremiumMatch() {
    const resume = normalizeText(dom.resumeText.value);
    const jobDescription = dom.jobText.value.trim();

    if (!resume || !jobDescription) {
      resetMatchPanel();
      dom.matchHeadline.textContent = "Add both documents";
      dom.matchSummary.textContent = "Paste your resume and the job description before reviewing match details.";
      return;
    }

    const requirements = extractRequirements(jobDescription);
    const results = requirements.map((requirement) => {
      const signals = getSignals(requirement);
      const matchedSignals = signals.filter((signal) => resume.includes(signal));
      const ratio = signals.length ? matchedSignals.length / signals.length : 0;

      return {
        text: requirement,
        signals,
        matchedSignals,
        matched: ratio >= 0.34
      };
    });

    const total = results.length || 1;
    const matched = results.filter((item) => item.matched).length;
    const softSkills = analyzeSoftSkills(resume, normalizeText(jobDescription));
    const score = Math.min(100, Math.round((matched / total) * 78 + softSkills.score * 22));
    const level = getMatchLevel(score, matched, total);

    updateScore(score, level);

    dom.matchHeadline.textContent = `Job match is ${level.label}`;
    dom.matchSummary.textContent =
      `Your resume matches ${matched} of the ${total} required qualifications detected. ${level.summary}`;

    dom.requiredTitle.textContent = `Matches ${matched} of the ${total} required qualifications`;
    dom.requiredList.innerHTML = results
      .map((item) => {
        const className = item.matched ? "pass" : score < 45 ? "strong-fail" : "fail";
        const icon = item.matched ? "✓" : "?";
        return `<li class="${className}">${icon} ${escapeHtml(item.text)}</li>`;
      })
      .join("");

    const interviewInsights = buildInterviewInsights(jobDescription, resume, results, softSkills);
    const suggestions = buildSuggestions(results, softSkills, score);

    dom.interviewList.innerHTML = interviewInsights.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    dom.suggestionList.innerHTML = suggestions.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

    lastAdviceText = [
      dom.matchHeadline.textContent,
      dom.matchSummary.textContent,
      "",
      "Required Qualifications:",
      ...results.map((item) => `${item.matched ? "MATCH" : "GAP"} - ${item.text}`),
      "",
      "Likely Interview Evaluation:",
      ...interviewInsights.map((item) => `- ${item}`),
      "",
      "Suggestions:",
      ...suggestions.map((item) => `- ${item}`)
    ].join("\n");
  }

  function extractRequirements(jobText) {
    const lines = jobText
      .split(/\n+/)
      .map((line) => line.trim().replace(/^[-•*]\s*/, ""))
      .filter(Boolean);

    const collected = [];
    let inside = false;

    lines.forEach((line) => {
      const lower = line.toLowerCase();

      if (
        lower.includes("required") ||
        lower.includes("qualification") ||
        lower.includes("requirements") ||
        lower.includes("what you need") ||
        lower.includes("you have") ||
        lower.includes("you bring")
      ) {
        inside = true;
        return;
      }

      if (
        inside &&
        (
          lower.includes("what we offer") ||
          lower.includes("benefits") ||
          lower.includes("salary") ||
          lower.includes("compensation") ||
          lower.includes("equal opportunity") ||
          lower.includes("about us")
        )
      ) {
        inside = false;
      }

      if (inside && line.length > 18) {
        collected.push(cleanSentence(line));
      }
    });

    if (collected.length >= 2) return unique(collected).slice(0, 8);

    return unique(
      jobText
        .replace(/\n/g, " ")
        .split(/(?<=[.!?])\s+/)
        .map(cleanSentence)
        .filter((sentence) => {
          const lower = sentence.toLowerCase();
          return sentence.length > 35 && (
            lower.includes("experience") ||
            lower.includes("skill") ||
            lower.includes("familiar") ||
            lower.includes("knowledge") ||
            lower.includes("ability") ||
            lower.includes("degree") ||
            lower.includes("javascript") ||
            lower.includes("html") ||
            lower.includes("css") ||
            lower.includes("collabor")
          );
        })
    ).slice(0, 8);
  }

  function getSignals(text) {
    const normalized = normalizeText(text);

    const phraseSignals = [
      "javascript", "html", "css", "react", "node", "node js", "typescript", "api", "apis",
      "git", "github", "frontend", "front end", "backend", "responsive", "accessibility",
      "figma", "ui", "ux", "design", "database", "sql", "aws", "cloud", "linux",
      "problem solving", "troubleshooting", "analysis", "collaborative", "communication",
      "customer", "product", "team", "degree", "computer science", "software development",
      "web development", "testing", "debugging", "launch", "agile"
    ];

    const foundPhrases = phraseSignals.filter((phrase) => normalized.includes(phrase));
    const keywords = normalized
      .split(/\s+/)
      .filter((word) => word.length > 3 && !isStopWord(word));

    return unique([...foundPhrases, ...keywords]).slice(0, 12);
  }

  function analyzeSoftSkills(resume, job) {
    const groups = [
      {
        name: "problem-solving and troubleshooting",
        jobSignals: ["problem", "troubleshooting", "investigate", "debug", "analysis"],
        resumeSignals: ["problem", "troubleshooting", "solved", "debug", "analysis", "issues"]
      },
      {
        name: "collaboration and teamwork",
        jobSignals: ["team", "collaborative", "collaboration", "stakeholder"],
        resumeSignals: ["team", "trained", "collaborated", "support", "leadership"]
      },
      {
        name: "customer/product communication",
        jobSignals: ["customer", "product", "users", "communicate"],
        resumeSignals: ["customer", "service", "communicate", "users", "client"]
      }
    ];

    const relevant = groups.filter((group) => group.jobSignals.some((signal) => job.includes(signal)));
    const matched = relevant.filter((group) => group.resumeSignals.some((signal) => resume.includes(signal)));

    return {
      relevant,
      matched,
      missing: relevant.filter((group) => !matched.includes(group)),
      score: relevant.length ? matched.length / relevant.length : 0.5
    };
  }

  function buildInterviewInsights(jobText, resume, results, softSkills) {
    const normalizedJob = normalizeText(jobText);
    const insights = [];

    results
      .filter((item) => !item.matched)
      .slice(0, 3)
      .forEach((item) => {
        insights.push(`Be ready to explain your experience with: ${item.text}`);
      });

    if (normalizedJob.includes("problem") || normalizedJob.includes("troubleshooting")) {
      insights.push("They may ask how you investigate unclear bugs, customer issues, or technical problems.");
    }

    if (normalizedJob.includes("team") || normalizedJob.includes("collabor")) {
      insights.push("They may check whether you can work responsibly in a team environment.");
    }

    if (normalizedJob.includes("customer") || normalizedJob.includes("product")) {
      insights.push("They may ask how you communicate with users, customers, or product managers.");
    }

    softSkills.matched.forEach((group) => {
      insights.push(`Your resume already gives evidence for ${group.name}.`);
    });

    if (resume.includes("github") || resume.includes("project")) {
      insights.push("Show a GitHub project and explain the problem, features, and technical choices.");
    }

    return unique(insights).slice(0, 6);
  }

  function buildSuggestions(results, softSkills, score) {
    const suggestions = [];

    results
      .filter((item) => !item.matched)
      .slice(0, 4)
      .forEach((item) => {
        const signals = item.signals.slice(0, 3).join(", ");
        suggestions.push(
          signals
            ? `Add proof for "${signals}" using a project, course, job task, or measurable result.`
            : `Add a resume bullet that directly addresses: ${item.text}`
        );
      });

    softSkills.missing.forEach((group) => {
      suggestions.push(`Add one bullet showing ${group.name} with a real workplace example.`);
    });

    if (score < 50) {
      suggestions.push("Do not apply cold yet. Tailor your summary and top project bullets first.");
    } else if (score < 75) {
      suggestions.push("You are close. Strengthen the missing qualifications before applying.");
    } else {
      suggestions.push("Strong match. Apply and prepare interview stories around your strongest projects.");
    }

    return unique(suggestions).slice(0, 6);
  }

  function getMatchLevel(score, matched, total) {
    const ratio = matched / total;

    if (score >= 75 && ratio >= 0.65) {
      return {
        label: "high",
        color: "#76b900",
        summary: "You have strong evidence for this role."
      };
    }

    if (score >= 45 && ratio >= 0.35) {
      return {
        label: "medium",
        color: "#f5b642",
        summary: "You match several requirements, but the resume should be tightened."
      };
    }

    return {
      label: "low",
      color: "#ff6b6b",
      summary: "Important qualifications are missing or not clearly proven."
    };
  }

  function updateScore(score, level) {
    dom.scoreValue.textContent = `${score}%`;
    dom.scoreOrb.style.setProperty("--score", `${score}%`);
    dom.scoreOrb.style.setProperty("--scoreColor", level.color);
  }

  function resetMatchPanel() {
    lastAdviceText = "";
    dom.scoreValue.textContent = "0%";
    dom.scoreOrb.style.setProperty("--score", "0%");
    dom.scoreOrb.style.setProperty("--scoreColor", "var(--green)");
    dom.matchHeadline.textContent = "Review match details";
    dom.matchSummary.textContent = "Paste your resume and a job description to receive a structured analysis.";
    dom.requiredTitle.textContent = "Required qualifications";
    dom.requiredList.innerHTML = "<li>Waiting for analysis.</li>";
    dom.interviewList.innerHTML = "<li>Run the match review to see likely evaluation areas.</li>";
    dom.suggestionList.innerHTML = "<li>Suggestions will appear here after analysis.</li>";
  }

  function cleanImportedApplication(app) {
    return {
      id: app.id || crypto.randomUUID(),
      company: String(app.company || ""),
      role: String(app.role || ""),
      location: String(app.location || ""),
      type: String(app.type || "Full-time"),
      status: String(app.status || "Wishlist"),
      priority: String(app.priority || "Medium"),
      deadline: String(app.deadline || ""),
      salary: String(app.salary || ""),
      url: String(app.url || ""),
      notes: String(app.notes || ""),
      createdAt: Number(app.createdAt || Date.now())
    };
  }

  function normalizeText(value) {
    return String(value)
      .toLowerCase()
      .replace(/node\.js/g, "node js")
      .replace(/git\/github/g, "git github")
      .replace(/front-end/g, "frontend")
      .replace(/back-end/g, "backend")
      .replace(/ui\/ux/g, "ui ux")
      .replace(/[^a-z0-9+#.\s-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function cleanSentence(value) {
    return String(value)
      .replace(/\s+/g, " ")
      .replace(/^[-•*]\s*/, "")
      .trim();
  }

  function unique(items) {
    return [...new Set(items.filter(Boolean))];
  }

  function isStopWord(word) {
    const stopWords = new Set([
      "the", "and", "for", "with", "you", "your", "our", "are", "that", "this", "from", "will",
      "have", "has", "job", "role", "work", "team", "about", "into", "their", "they", "them",
      "able", "using", "used", "candidate", "company", "looking", "plus", "must", "should",
      "would", "could", "there", "where", "when", "what", "while", "fast", "moving"
    ]);

    return stopWords.has(word);
  }

  function isValidUrl(value) {
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  }

  function getDeadlineValue(date) {
    return date ? new Date(date).getTime() : Number.MAX_SAFE_INTEGER;
  }

  function getOffsetDate(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().slice(0, 10);
  }

  function formatDate(value) {
    return new Date(`${value}T00:00:00`).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function escapeAttr(value) {
    return escapeHtml(value).replaceAll("`", "&#096;");
  }
});
