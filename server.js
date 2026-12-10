const express = require("express");
const fs = require("fs/promises");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const MAX_CODE_SIZE = 100000;

app.use(express.json({ limit: "120kb" }));
app.use(express.static(path.join(__dirname, "public")));

function runProcess(command, args, options = {}) {
  return new Promise((resolve) => {
    const child = spawn(command, args, { cwd: options.cwd, windowsHide: true, shell: false });
    let stdout = "";
    let stderr = "";
    let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; child.kill(); }, options.timeout || 8000);
    if (options.input) child.stdin.write(options.input);
    child.stdin.end();
    child.stdout.on("data", (chunk) => { stdout += chunk; });
    child.stderr.on("data", (chunk) => { stderr += chunk; });
    child.on("error", (error) => {
      clearTimeout(timer);
      resolve({ stdout, stderr: stderr + error.message, code: 1, timedOut });
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({ stdout, stderr, code, timedOut });
    });
  });
}

function findMainClass(code) {
  const publicMatch = code.match(/\bpublic\s+(?:class|interface|enum|record)\s+([A-Za-z_$][\w$]*)/);
  if (publicMatch) return publicMatch[1];
  const classMatch = code.match(/\bclass\s+([A-Za-z_$][\w$]*)/);
  return classMatch ? classMatch[1] : null;
}

app.post("/api/run", async (req, res) => {
  const code = typeof req.body?.code === "string" ? req.body.code : "";
  const input = typeof req.body?.input === "string" ? req.body.input : "";
  if (!code.trim()) return res.status(400).json({ stage: "validation", error: "Write or paste Java code first." });
  if (code.length > MAX_CODE_SIZE) return res.status(400).json({ stage: "validation", error: "Code is limited to 100,000 characters." });
  const className = findMainClass(code);
  if (!className) return res.status(400).json({ stage: "validation", error: "Could not find a class name. Add a class with a main method." });

  let dir;
  try {
    dir = await fs.mkdtemp(path.join(os.tmpdir(), "my-java-lab-"));
    await fs.writeFile(path.join(dir, className + ".java"), code, "utf8");
    const compile = await runProcess("javac", ["-encoding", "UTF-8", className + ".java"], { cwd: dir, timeout: 10000 });
    if (compile.timedOut) return res.json({ stage: "compile", error: "Compilation stopped after 10 seconds." });
    if (compile.code !== 0) return res.json({ stage: "compile", error: compile.stderr || compile.stdout || "Compilation failed." });
    const execution = await runProcess("java", ["-cp", dir, className], { cwd: dir, input, timeout: 6000 });
    if (execution.timedOut) return res.json({ stage: "run", output: execution.stdout, error: (execution.stderr + "\nProgram stopped after 6 seconds. Check for an infinite loop or program waiting for input.").trim() });
    res.json({ stage: "run", output: execution.stdout, error: execution.code === 0 ? "" : (execution.stderr || "Program ended with an error.") });
  } catch (error) {
    res.status(500).json({ stage: "server", error: "Could not run Java: " + error.message });
  } finally {
    if (dir) await fs.rm(dir, { recursive: true, force: true }).catch(() => {});
  }
});

app.listen(PORT, "127.0.0.1", () => console.log("My Java Lab is running at http://127.0.0.1:" + PORT));
