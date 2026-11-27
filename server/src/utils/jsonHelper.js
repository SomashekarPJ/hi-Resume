/**
 * Safely parse JSON from local LLM output, handling markdown code fences
 * or extra surrounding prose when models deviate from strict JSON formatting.
 */
function parseJsonFromLLM(rawText) {
  if (!rawText || typeof rawText !== "string") {
    throw new Error("Empty response received from local AI model");
  }

  const trimmed = rawText.trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    // Continue to fence stripping and bracket extraction.
  }

  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fenceMatch && fenceMatch[1]) {
    try {
      return JSON.parse(fenceMatch[1].trim());
    } catch {
      // Continue to balanced brace extraction.
    }
  }

  const startIdx = trimmed.indexOf("{");
  const endIdx = trimmed.lastIndexOf("}");
  if (startIdx !== -1 && endIdx > startIdx) {
    const candidate = trimmed.slice(startIdx, endIdx + 1);
    return JSON.parse(candidate);
  }

  throw new Error("Could not parse structured JSON from AI response");
}

function sanitizeStringArray(value, limit = 30) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => String(item ?? "").trim())
    .filter(Boolean)
    .slice(0, limit);
}

function clampScore(value, fallback = 70) {
  const num = Number(value);
  if (Number.isNaN(num)) return fallback;
  return Math.max(0, Math.min(100, Math.round(num)));
}

module.exports = {
  parseJsonFromLLM,
  sanitizeStringArray,
  clampScore,
};
