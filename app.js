const DEFAULT_PROFILE = {
  education: "student",
  environment: "hybrid",
  interests: ["technology", "business", "problem solving"],
  skills: {
    analytical: 4,
    creative: 3,
    communication: 3,
    technical: 4,
    leadership: 2
  }
};

let activeFilter = "all";
let profile = loadProfile();

const interestChips = document.querySelector("#interestChips");
const skillSliders = document.querySelector("#skillSliders");
const recommendationGrid = document.querySelector("#recommendationGrid");
const roadmapList = document.querySelector("#roadmapList");
const educationSelect = document.querySelector("#education");
const environmentSelect = document.querySelector("#environment");
const topMatchScore = document.querySelector("#topMatchScore");
const radarChart = document.querySelector("#radarChart");
const profileLabel = document.querySelector("#profileLabel");

function loadProfile() {
  try {
    const saved = localStorage.getItem("rolematchstudio-profile");
    return saved ? JSON.parse(saved) : structuredClone(DEFAULT_PROFILE);
  } catch {
    return structuredClone(DEFAULT_PROFILE);
  }
}

function saveProfile() {
  localStorage.setItem("rolematchstudio-profile", JSON.stringify(profile));
}

function titleCase(value) {
  return value.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function renderControls() {
  educationSelect.value = profile.education;
  environmentSelect.value = profile.environment;

  interestChips.innerHTML = INTERESTS.map((interest) => {
    const selected = profile.interests.includes(interest) ? " selected" : "";
    return `<button class="chip${selected}" type="button" data-interest="${interest}">${titleCase(interest)}</button>`;
  }).join("");

  skillSliders.innerHTML = SKILLS.map((skill) => {
    return `
      <div class="slider-row">
        <label for="${skill}">${titleCase(skill)}</label>
        <input id="${skill}" type="range" min="1" max="5" value="${profile.skills[skill]}" data-skill="${skill}" />
        <strong>${profile.skills[skill]}</strong>
      </div>
    `;
  }).join("");
}

function renderRadar() {
  const center = { x: 180, y: 124 };
  const radius = 92;
  const points = SKILLS.map((skill, index) => {
    const angle = -Math.PI / 2 + (index * Math.PI * 2) / SKILLS.length;
    const value = profile.skills[skill] / 5;
    return {
      skill,
      x: center.x + Math.cos(angle) * radius * value,
      y: center.y + Math.sin(angle) * radius * value,
      labelX: center.x + Math.cos(angle) * (radius + 30),
      labelY: center.y + Math.sin(angle) * (radius + 24)
    };
  });

  const rings = [0.33, 0.66, 1]
    .map((scale) => {
      const ringPoints = SKILLS.map((_, index) => {
        const angle = -Math.PI / 2 + (index * Math.PI * 2) / SKILLS.length;
        return `${center.x + Math.cos(angle) * radius * scale},${center.y + Math.sin(angle) * radius * scale}`;
      }).join(" ");
      return `<polygon points="${ringPoints}" fill="none" stroke="#d9e0e5" stroke-width="1" />`;
    })
    .join("");

  const axes = SKILLS.map((_, index) => {
    const angle = -Math.PI / 2 + (index * Math.PI * 2) / SKILLS.length;
    const x = center.x + Math.cos(angle) * radius;
    const y = center.y + Math.sin(angle) * radius;
    return `<line x1="${center.x}" y1="${center.y}" x2="${x}" y2="${y}" stroke="#e5ebef" />`;
  }).join("");

  const shape = points.map((point) => `${point.x},${point.y}`).join(" ");
  const labels = points.map((point) => {
    return `<text x="${point.labelX}" y="${point.labelY}" text-anchor="middle" fill="#66737d" font-size="11" font-weight="700">${titleCase(point.skill)}</text>`;
  }).join("");

  radarChart.innerHTML = `
    ${rings}
    ${axes}
    <polygon points="${shape}" fill="rgba(20, 125, 120, 0.26)" stroke="#147d78" stroke-width="3" />
    ${points.map((point) => `<circle cx="${point.x}" cy="${point.y}" r="4" fill="#d86f50" />`).join("")}
    ${labels}
  `;
}

function profileSummaryLabel() {
  const { analytical, creative, communication, technical, leadership } = profile.skills;
  if (technical + analytical >= creative + communication + leadership) return "Technical Builder";
  if (communication + leadership >= analytical + technical) return "People Leader";
  if (creative >= 4) return "Creative Strategist";
  return "Balanced";
}

function renderRecommendations() {
  const recommendations = getRecommendations(profile);
  const filtered = recommendations.filter((career) => activeFilter === "all" || career.category === activeFilter);
  const top = recommendations[0];

  topMatchScore.textContent = `${top.score}%`;
  profileLabel.textContent = profileSummaryLabel();

  recommendationGrid.innerHTML = filtered.map((career) => {
    const topClass = career.id === top.id ? " is-top" : "";
    return `
      <article class="recommendation-card${topClass}">
        <div class="career-icon" style="background:${career.color}">${career.icon}</div>
        <div>
          <small>${titleCase(career.category)} career</small>
          <h3>${career.title}</h3>
          <p>${career.summary}</p>
        </div>
        <div class="career-meta">
          ${career.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
        <div class="match-bar" aria-label="${career.score}% match">
          <span style="width:${career.score}%"></span>
        </div>
        <strong>${career.score}% match</strong>
      </article>
    `;
  }).join("");

  renderRoadmap(top);
  renderMetrics();
}

function renderMetrics() {
  const exploration = profile.interests.length + profile.skills.creative + profile.skills.communication;
  const technical = profile.skills.technical + profile.skills.analytical;
  const people = profile.skills.communication + profile.skills.leadership;

  document.querySelector("#explorationMetric").textContent = exploration;
  document.querySelector("#technicalMetric").textContent = technical;
  document.querySelector("#peopleMetric").textContent = people;
}

function renderRoadmap(career) {
  roadmapList.innerHTML = career.roadmap.map((step, index) => {
    return `
      <article class="roadmap-step">
        <strong>${index + 1}</strong>
        <h3>${["Foundation", "Portfolio", "Proof", "Apply"][index]}</h3>
        <p>${step}</p>
      </article>
    `;
  }).join("");
}

function update() {
  saveProfile();
  renderControls();
  renderRadar();
  renderRecommendations();
}

interestChips.addEventListener("click", (event) => {
  const button = event.target.closest("[data-interest]");
  if (!button) return;
  const interest = button.dataset.interest;
  if (profile.interests.includes(interest)) {
    profile.interests = profile.interests.filter((item) => item !== interest);
  } else {
    profile.interests = [...profile.interests, interest];
  }
  update();
});

skillSliders.addEventListener("input", (event) => {
  const input = event.target.closest("[data-skill]");
  if (!input) return;
  profile.skills[input.dataset.skill] = Number(input.value);
  update();
});

educationSelect.addEventListener("change", (event) => {
  profile.education = event.target.value;
  update();
});

environmentSelect.addEventListener("change", (event) => {
  profile.environment = event.target.value;
  update();
});

document.querySelector("#resetButton").addEventListener("click", () => {
  profile = structuredClone(DEFAULT_PROFILE);
  update();
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((item) => item.classList.toggle("active", item === button));
    renderRecommendations();
  });
});

document.querySelector("#downloadPlan").addEventListener("click", () => {
  const career = getRecommendations(profile)[0];
  const content = [
    `RoleMatch Studio Plan: ${career.title}`,
    `Match Score: ${career.score}%`,
    "",
    "Recommended roadmap:",
    ...career.roadmap.map((item, index) => `${index + 1}. ${item}`)
  ].join("\n");
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${career.id}-career-plan.txt`;
  link.click();
  URL.revokeObjectURL(url);
});

update();
