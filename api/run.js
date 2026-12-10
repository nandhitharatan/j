const MAX_CODE_SIZE = 100000;
const POLL_ATTEMPTS = 12;
const POLL_DELAY_MS = 750;

function judgeUrl(path) {
  const base = (process.env.JUDGE0_API_URL || "").replace(/\/$/, "");
  return base + path;
}

function judgeHeaders() {
  const headers = { "Content-Type": "application/json" };
  const key = process.env.JUDGE0_API_KEY;
  const rapidHost = process.env.JUDGE0_API_HOST;
  if (rapidHost) {
    headers["X-RapidAPI-Key"] = key;
    headers["X-RapidAPI-Host"] = rapidHost;
  } else if (key) {
    headers["X-Auth-Token"] = key;
  }
  return headers;
}

function sleep(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function responseParts(result) {
  const output = result.stdout || "";
  const error = [result.compile_output, result.stderr, result.message].filter(Boolean).join("\n").trim();
  return { output, error };
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  const code = typeof req.body?.code === "string" ? req.body.code : "";
  const input = typeof req.body?.input === "string" ? req.body.input : "";
  if (!code.trim()) return res.status(400).json({ stage: "validation", error: "Write or paste Java code first." });
  if (code.length > MAX_CODE_SIZE) return res.status(400).json({ stage: "validation", error: "Code is limited to 100,000 characters." });
  if (!process.env.JUDGE0_API_URL || !process.env.JUDGE0_API_KEY) {
    return res.status(503).json({ stage: "configuration", error: "The online Java runner is not configured yet. Add the Judge0 environment variables in Vercel." });
  }
  try {
    const submission = await fetch(judgeUrl("/submissions?base64_encoded=false&wait=false"), {
      method: "POST",
      headers: judgeHeaders(),
      body: JSON.stringify({
        source_code: code,
        stdin: input,
        language_id: Number(process.env.JUDGE0_JAVA_LANGUAGE_ID || 62),
        cpu_time_limit: 2,
        wall_time_limit: 5,
        memory_limit: 128000,
        max_file_size: 1024
      })
    });
    const submissionData = await submission.json();
    if (!submission.ok || !submissionData.token) {
      return res.status(502).json({ stage: "service", error: submissionData.message || submissionData.error || "Judge0 could not accept this program." });
    }
    let result;
    for (let attempt = 0; attempt < POLL_ATTEMPTS; attempt += 1) {
      await sleep(POLL_DELAY_MS);
      const resultResponse = await fetch(
        judgeUrl("/submissions/" + submissionData.token + "?base64_encoded=false&fields=stdout,stderr,compile_output,message,status"),
        { headers: judgeHeaders() }
      );
      result = await resultResponse.json();
      if (!resultResponse.ok) return res.status(502).json({ stage: "service", error: result.message || result.error || "Judge0 could not retrieve the result." });
      if (result.status && result.status.id > 2) break;
    }
    if (!result || !result.status || result.status.id <= 2) {
      return res.status(504).json({ stage: "service", error: "The Java runner took too long. Please try again." });
    }
    const parts = responseParts(result);
    return res.status(200).json({
      stage: result.status.id === 3 ? "run" : "error",
      output: parts.output,
      error: parts.error || (result.status.id === 3 ? "" : result.status.description || "Program did not complete.")
    });
  } catch (error) {
    return res.status(502).json({ stage: "service", error: "Could not reach the Java runner: " + error.message });
  }
};
