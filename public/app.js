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
function lineComment(line) {
  const statement = line.trim();
  if (!statement) return "";
  if (statement.startsWith("//")) return line;
  if (statement.startsWith("import ")) return line + " // Imports the required Java library.";
  if (/^(public )?(abstract )?(class|interface|record) /.test(statement) || statement.startsWith("class ")) return line + " // Defines a type used by this program.";
  if (statement.includes(" main(")) return line + " // Program execution starts here.";
  if (statement === "{") return line + " // Starts this code block.";
  if (statement === "}") return line + " // Ends this code block.";
  if (statement.startsWith("System.out.print")) return line + " // Displays this value on the console.";
  if (statement.startsWith("return ")) return line + " // Returns this value to the calling method.";
  if (statement.startsWith("if ") || statement.startsWith("if(")) return line + " // Checks this condition.";
  if (statement.startsWith("else")) return line + " // Runs when the previous condition is false.";
  if (statement.startsWith("for") || statement.startsWith("while") || statement.startsWith("do")) return line + " // Controls repeated execution.";
  if (statement.startsWith("try") || statement.startsWith("catch")) return line + " // Handles a possible exception.";
  if (statement.includes("new ")) return line + " // Creates an object or resource.";
  if (statement.includes("=")) return line + " // Stores or updates a value.";
  return line + " // Executes this statement.";
}
const commentedCode = program.code.split("\n").map(lineComment).join("\n");
learnContent.innerHTML = '<article class="program-block"><h3>' + program.label + '</h3><h4>Aim</h4><p class="aim">' +
  (program.aim || experiment.aim) + '</p><h4 class="code-label">Java program with comments</h4><pre class="manual-code"><code>' +
  escapeHtml(commentedCode) + '</code></pre><h4>Expected output</h4><pre class="expected-output">' + escapeHtml(program.output) + "</pre></article>";
const toggle = document.getElementById("toggle-code");
toggle.addEventListener("click", function () {
  const hidden = learnContent.classList.toggle("code-hidden");
  toggle.textContent = hidden ? "Show Code" : "Hide Code";
});
const editor = document.getElementById("code-editor");
editor.value = program.code;
const runButton = document.getElementById("run-code");
const staticRunnerMessage = window.JAVA_RUNNER_DISABLED_MESSAGE || "";
if (staticRunnerMessage) {
  runButton.disabled = true;
  runButton.title = staticRunnerMessage;
  runButton.textContent = "Compile and Run (Local only)";
  document.getElementById("program-errors").textContent = staticRunnerMessage;
}
runButton.addEventListener("click", async function () {
  const button = runButton;
  const output = document.getElementById("program-output");
  const errors = document.getElementById("program-errors");
  button.disabled = true;
  button.textContent = "Compiling...";
  output.textContent = "";
  errors.textContent = "Working...";
  try {
    const response = await fetch("/api/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: editor.value, input: document.getElementById("standard-input").value })
    });
    const result = await response.json();
    output.textContent = result.output || "(no standard output)";
    errors.textContent = result.error || "No errors.";
  } catch (error) {
    errors.textContent = "Could not reach the local Java runner: " + error.message;
  } finally {
    button.disabled = false;
    button.textContent = "Compile and Run";
  }
});
