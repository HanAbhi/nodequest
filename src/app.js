const levels = [
  {
    topic: "Ohm's Law",
    title: "First Spark",
    prompt: "A 12 V source feeds a 2 k ohm resistor to ground. What current flows through the resistor in mA?",
    answer: ["6", "6ma", "6 mA"],
    hint: "Use I = V / R. 12 V divided by 2000 ohm gives amps, then convert to milliamps.",
    netlist: ["V1 in 0 DC 12", "R1 in 0 2k", ".op"],
    xp: 80,
    draw: "single"
  },
  {
    topic: "Node Voltage",
    title: "The Lone Node",
    prompt: "A 10 V source connects through 1 k ohm to node A. Node A connects through 1 k ohm to ground. What is VA in volts?",
    answer: ["5", "5v", "5 v"],
    hint: "This is a voltage divider with equal resistors, so the node sits halfway between 10 V and ground.",
    netlist: ["V1 vin 0 DC 10", "R1 vin a 1k", "R2 a 0 1k", ".op"],
    xp: 120,
    draw: "divider"
  },
  {
    topic: "KCL",
    title: "Current Meeting",
    prompt: "At node A, 2 mA enters from the left and 0.5 mA leaves through one branch. How much current leaves through the other branch in mA?",
    answer: ["1.5", "1.5ma", "1.5 mA"],
    hint: "KCL says current entering equals current leaving. The missing branch is 2 - 0.5.",
    netlist: ["I1 0 a DC 2m", "R1 a 0 6k", "R2 a 0 3k", ".op"],
    xp: 150,
    draw: "kcl"
  },
  {
    topic: "Nodal Analysis",
    title: "Equation Forge",
    prompt: "Node A connects to 12 V through 3 k ohm and to ground through 6 k ohm. What is VA in volts?",
    answer: ["8", "8v", "8 v"],
    hint: "Use divider form or KCL: (VA - 12)/3k + VA/6k = 0.",
    netlist: ["V1 vin 0 DC 12", "R1 vin a 3k", "R2 a 0 6k", ".op"],
    xp: 190,
    draw: "divider"
  },
  {
    topic: "Simulation Thinking",
    title: "Scope Unlock",
    prompt: "A 5 V step charges a capacitor through a resistor. At one time constant, about what percent of final voltage is on the capacitor?",
    answer: ["63", "63%", "63 percent", "63.2", "63.2%"],
    hint: "An RC charging curve reaches about 63.2 percent of its final value after one time constant.",
    netlist: ["V1 in 0 PULSE(0 5 0 1u 1u 10m 20m)", "R1 in out 10k", "C1 out 0 100n", ".tran 0 20m"],
    xp: 230,
    draw: "rc"
  }
];

const rewards = [
  { name: "Safety Goggles", xp: 80 },
  { name: "Blue Lab Coat", xp: 200 },
  { name: "Oscilloscope Skin", xp: 350 },
  { name: "Neon Probe Set", xp: 600 }
];

const badges = [
  { name: "First Spark", text: "Clear Level 1", level: 1 },
  { name: "KCL Rookie", text: "Clear a KCL challenge", level: 3 },
  { name: "Node Tamer", text: "Reach advanced nodal work", level: 4 },
  { name: "Scope Ready", text: "Finish the prototype quest", level: 5 }
];

let currentLevel = 0;
let xp = 0;
let streak = 0;
let solved = new Set();

const elements = {
  levelLabel: document.querySelector("#levelLabel"),
  streakLabel: document.querySelector("#streakLabel"),
  xpLabel: document.querySelector("#xpLabel"),
  rankLabel: document.querySelector("#rankLabel"),
  progressFill: document.querySelector("#progressFill"),
  topicLabel: document.querySelector("#topicLabel"),
  challengeTitle: document.querySelector("#challengeTitle"),
  challengePrompt: document.querySelector("#challengePrompt"),
  answerInput: document.querySelector("#answerInput"),
  submitBtn: document.querySelector("#submitBtn"),
  hintBtn: document.querySelector("#hintBtn"),
  netlistBtn: document.querySelector("#netlistBtn"),
  nextBtn: document.querySelector("#nextBtn"),
  feedback: document.querySelector("#feedback"),
  netlist: document.querySelector("#netlist"),
  circuitDrawing: document.querySelector("#circuitDrawing"),
  equipmentList: document.querySelector("#equipmentList"),
  badgeList: document.querySelector("#badgeList"),
  questMap: document.querySelector("#questMap"),
  avatar: document.querySelector("#avatar")
};

function normalizeAnswer(value) {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function isCorrect(value, acceptedAnswers) {
  const normalized = normalizeAnswer(value);
  return acceptedAnswers.map(normalizeAnswer).includes(normalized);
}

function getRank() {
  if (xp >= 600) return "Circuit Hero";
  if (xp >= 350) return "Node Tamer";
  if (xp >= 200) return "KCL Cadet";
  if (xp >= 80) return "Spark Starter";
  return "Lab Rookie";
}

function renderLevel() {
  const level = levels[currentLevel];
  elements.levelLabel.textContent = `Level ${currentLevel + 1} of ${levels.length}`;
  elements.topicLabel.textContent = level.topic;
  elements.challengeTitle.textContent = level.title;
  elements.challengePrompt.textContent = level.prompt;
  elements.answerInput.value = "";
  elements.answerInput.disabled = solved.has(currentLevel);
  elements.submitBtn.disabled = solved.has(currentLevel);
  elements.nextBtn.disabled = !solved.has(currentLevel) || currentLevel === levels.length - 1;
  elements.feedback.textContent = solved.has(currentLevel) ? "Solved. You can move forward when ready." : "";
  elements.feedback.className = "feedback";
  elements.netlist.hidden = true;
  elements.netlist.textContent = level.netlist.join("\n");
  drawCircuit(level.draw);
  renderProgress();
  renderRewards();
  renderQuestMap();
}

function renderProgress() {
  const completed = solved.size;
  const percent = (completed / levels.length) * 100;
  elements.progressFill.style.width = `${percent}%`;
  elements.streakLabel.textContent = `Streak: ${streak}`;
  elements.xpLabel.textContent = `${xp} XP`;
  elements.rankLabel.textContent = getRank();
  elements.avatar.textContent = xp >= 350 ? "NT" : xp >= 80 ? "SS" : "NQ";
}

function renderRewards() {
  elements.equipmentList.innerHTML = rewards.map((reward) => {
    const unlocked = xp >= reward.xp;
    return `
      <div class="reward ${unlocked ? "" : "locked"}">
        <div>
          <strong>${reward.name}</strong>
          <span>${unlocked ? "Equipped" : `${reward.xp} XP required`}</span>
        </div>
        <span>${unlocked ? "On" : "Locked"}</span>
      </div>
    `;
  }).join("");

  elements.badgeList.innerHTML = badges.map((badge) => {
    const unlocked = solved.size >= badge.level;
    return `
      <div class="badge ${unlocked ? "" : "locked"}">
        <strong>${badge.name}</strong>
        <span>${badge.text}</span>
      </div>
    `;
  }).join("");
}

function renderQuestMap() {
  elements.questMap.innerHTML = levels.map((level, index) => {
    const status = solved.has(index) ? "Solved" : index === currentLevel ? "Active" : "Locked";
    const className = index === currentLevel ? "active" : solved.has(index) ? "" : "locked";
    return `<li class="${className}"><strong>${level.title}</strong><br><span>${status} - ${level.topic}</span></li>`;
  }).join("");
}

function submitAnswer() {
  const level = levels[currentLevel];
  if (isCorrect(elements.answerInput.value, level.answer)) {
    if (!solved.has(currentLevel)) {
      xp += level.xp;
      streak += 1;
      solved.add(currentLevel);
    }
    elements.feedback.textContent = `Correct. +${level.xp} XP unlocked.`;
    elements.feedback.className = "feedback correct";
    elements.answerInput.disabled = true;
    elements.submitBtn.disabled = true;
    elements.nextBtn.disabled = currentLevel === levels.length - 1;
    if (currentLevel === levels.length - 1) {
      elements.feedback.textContent = "Quest complete. You unlocked the Scope Ready badge.";
    }
  } else {
    streak = 0;
    elements.feedback.textContent = "Not quite. Check the units and try the hint if you need it.";
    elements.feedback.className = "feedback wrong";
  }
  renderProgress();
  renderRewards();
  renderQuestMap();
}

function showHint() {
  elements.feedback.textContent = levels[currentLevel].hint;
  elements.feedback.className = "feedback";
}

function toggleNetlist() {
  elements.netlist.hidden = !elements.netlist.hidden;
}

function nextLevel() {
  if (currentLevel < levels.length - 1 && solved.has(currentLevel)) {
    currentLevel += 1;
    renderLevel();
    elements.answerInput.focus();
  }
}

function drawCircuit(type) {
  const templates = {
    single: `
      <path class="wire" d="M120 90 H240" />
      <path class="wire" d="M120 230 H240" />
      <path class="component" d="M240 90 v28 l28 14 -56 28 56 28 -56 28 28 14 v0" />
      <path class="wire" d="M240 230 V250" />
      <path class="ground" d="M210 250 H270 M220 268 H260 M232 286 H248" />
      <circle class="node" cx="120" cy="90" r="8" />
      <text class="svg-label" x="75" y="98">12 V</text>
      <text class="svg-label" x="285" y="170">2 k</text>
    `,
    divider: `
      <path class="wire" d="M110 80 H250" />
      <path class="component" d="M250 80 v20 l26 13 -52 26 52 26 -52 26 26 13 v20" />
      <path class="wire" d="M250 224 V242" />
      <circle class="node" cx="250" cy="224" r="9" />
      <text class="svg-label" x="268" y="232">A</text>
      <path class="component" d="M250 242 v20 l26 13 -52 26 52 26 -52 26 26 13 v8" />
      <path class="ground" d="M220 306 H280 M230 324 H270 M242 342 H258" transform="translate(0 -20)" />
      <text class="svg-label" x="66" y="88">Vin</text>
      <text class="svg-label" x="292" y="152">R1</text>
      <text class="svg-label" x="292" y="292">R2</text>
    `,
    kcl: `
      <path class="wire" d="M80 160 H255" />
      <circle class="node" cx="255" cy="160" r="10" />
      <path class="wire" d="M255 160 L390 80" />
      <path class="wire" d="M255 160 L390 240" />
      <path class="component" d="M390 80 h20 l12 24 24 -48 24 48 24 -48 12 24 h18" />
      <path class="component" d="M390 240 h20 l12 24 24 -48 24 48 24 -48 12 24 h18" />
      <text class="svg-label" x="82" y="140">2 mA in</text>
      <text class="svg-label" x="270" y="148">A</text>
      <text class="svg-label" x="375" y="58">0.5 mA</text>
      <text class="svg-label" x="380" y="292">?</text>
    `,
    rc: `
      <path class="wire" d="M90 150 H190" />
      <path class="component" d="M190 150 h20 l12 24 24 -48 24 48 24 -48 12 24 h34" />
      <path class="wire" d="M340 150 H410" />
      <path class="component" d="M410 104 V196 M440 104 V196" />
      <path class="wire" d="M425 196 V240" />
      <path class="ground" d="M395 240 H455 M405 258 H445 M417 276 H433" />
      <circle class="node" cx="340" cy="150" r="8" />
      <text class="svg-label" x="72" y="135">Step</text>
      <text class="svg-label" x="236" y="112">R</text>
      <text class="svg-label" x="456" y="158">C</text>
    `
  };

  elements.circuitDrawing.innerHTML = templates[type] || templates.single;
}

elements.submitBtn.addEventListener("click", submitAnswer);
elements.hintBtn.addEventListener("click", showHint);
elements.netlistBtn.addEventListener("click", toggleNetlist);
elements.nextBtn.addEventListener("click", nextLevel);
elements.answerInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !elements.submitBtn.disabled) {
    submitAnswer();
  }
});

renderLevel();
