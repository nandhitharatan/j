const params = new URLSearchParams(window.location.search);
const experimentId = Number(params.get("exp")) || 1;
const programId = Number(params.get("program")) || 0;
const experiment = LAB_EXPERIMENTS.find(function (item) { return item.id === experimentId; }) || LAB_EXPERIMENTS[0];
const program = experiment.programs[programId] || experiment.programs[0];
document.title = program.label + " - My Java Lab";
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, function (character) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[character];
  });
}
document.getElementById("back-to-experiment").href = "experiment.html?exp=" + experiment.id;
document.getElementById("program-header").innerHTML = '<p class="eyebrow">Experiment ' + experiment.id + ": " + experiment.title + '</p><h1>' + program.label + '</h1><p>' + (program.aim || experiment.aim) + '</p>';
document.getElementById("program-nav").innerHTML = experiment.programs.map(function (item, index) {
  return '<a class="' + (item === program ? "active" : "") + '" href="program.html?exp=' + experiment.id + "&program=" + index + '">Program ' + (index + 1) + "</a>";
}).join("");
const learnContent = document.getElementById("learn-content");
function formatJava(code) {
  const lines = [];
  let current = "";
  let quote = "";
  let escaped = false;
  let parentheses = 0;
  let initializerBraces = 0;

  function addCurrent() {
    const text = current.trim().replace(/\s+/g, " ");
    if (text) lines.push(text);
    current = "";
  }

  for (let index = 0; index < code.length; index += 1) {
    const character = code[index];
    if (quote) {
      current += character;
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === quote) quote = "";
      continue;
    }
    if (character === '"' || character === "'") {
      quote = character;
      current += character;
      continue;
    }
    if (character === "/" && code[index + 1] === "/") {
      addCurrent();
      const end = code.indexOf("\n", index);
      lines.push(code.slice(index, end === -1 ? code.length : end).trim());
      index = end === -1 ? code.length : end;
      continue;
    }
    if (character === "(") parentheses += 1;
    if (character === ")") parentheses = Math.max(0, parentheses - 1);
    if (character === "\n") {
      addCurrent();
      continue;
    }
    if (character === "{") {
      if (initializerBraces > 0 || current.trim().endsWith("=")) {
        initializerBraces += 1;
        current += character;
      } else {
        addCurrent();
        lines.push("{");
      }
      continue;
    }
    if (character === "}") {
      if (initializerBraces > 0) {
        initializerBraces -= 1;
        current += character;
      } else {
        addCurrent();
        lines.push("}");
      }
      continue;
    }
    current += character;
    if (character === ";" && parentheses === 0 && initializerBraces === 0) addCurrent();
  }
  addCurrent();

  let depth = 0;
  return lines.map(function (line) {
    if (line === "}") depth = Math.max(0, depth - 1);
    const formatted = "    ".repeat(depth) + line;
    if (line === "{") depth += 1;
    return formatted;
  }).join("\n");
}

const formattedCode = formatJava(program.code);
learnContent.innerHTML = '<article class="program-block"><h3>' + program.label + '</h3><h4>Aim</h4><p class="aim">' +
  (program.aim || experiment.aim) + '</p><h4 class="code-label">Java program</h4><pre class="manual-code"><code>' +
  escapeHtml(formattedCode) + '</code></pre><h4>Expected output</h4><pre class="expected-output">' + escapeHtml(program.output) + "</pre></article>";
const toggle = document.getElementById("toggle-code");
toggle.addEventListener("click", function () {
  const hidden = learnContent.classList.toggle("code-hidden");
  toggle.textContent = hidden ? "Show Code" : "Hide Code";
});
