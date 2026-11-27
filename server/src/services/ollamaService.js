const axios = require("axios");
const { parseJsonFromLLM } = require("../utils/jsonHelper");

const getOllamaBaseUrl = () =>
  (process.env.OLLAMA_BASE_URL || "http://127.0.0.1:11434").replace(/\/+$/, "");

const getDefaultModel = () => process.env.OLLAMA_MODEL || "qwen2.5:7b";

const createOllamaError = (err, modelName) => {
  const error = new Error();
  if (err.code === "ECONNREFUSED" || err.code === "ENOTFOUND") {
    error.statusCode = 503;
    error.message = `Cannot connect to Ollama at ${getOllamaBaseUrl()}. Make sure Ollama is running locally (e.g. 'ollama serve').`;
    return error;
  }
  if (err.code === "ECONNABORTED") {
    error.statusCode = 504;
    error.message = `Ollama timed out generating a response with ${modelName}. Try a shorter prompt or switch to a lighter model like qwen2.5:3b.`;
    return error;
  }
  const apiMessage = err.response?.data?.error;
  if (apiMessage && /not found/i.test(apiMessage)) {
    error.statusCode = 400;
    error.message = `Ollama model "${modelName}" is not installed locally. Run "ollama pull ${modelName}" first.`;
    return error;
  }
  error.statusCode = err.response?.status || 502;
  error.message = apiMessage || err.message || "Local Ollama generation failed.";
  return error;
};

const checkOllamaHealth = async () => {
  const baseUrl = getOllamaBaseUrl();
  const defaultModel = getDefaultModel();
  try {
    const { data } = await axios.get(`${baseUrl}/api/tags`, { timeout: 3000 });
    const models = (data?.models || []).map((m) => ({
      name: m.name,
      size: m.size,
      parameterSize: m.details?.parameter_size || "",
      family: m.details?.family || "",
    }));
    const hasDefaultModel = models.some(
      (m) => m.name === defaultModel || m.name.startsWith(`${defaultModel}:`)
    );
    return {
      available: true,
      baseUrl,
      defaultModel,
      hasDefaultModel,
      models,
    };
  } catch (err) {
    return {
      available: false,
      baseUrl,
      defaultModel,
      hasDefaultModel: false,
      models: [],
      error:
        err.code === "ECONNREFUSED"
          ? `Ollama is not reachable at ${baseUrl}`
          : err.message,
    };
  }
};

const generateChat = async ({
  system = "",
  prompt,
  model,
  temperature = 0.4,
  maxTokens = 1600,
  jsonMode = false,
}) => {
  const baseUrl = getOllamaBaseUrl();
  const selectedModel = (model || getDefaultModel()).trim();
  const messages = [];
  if (system) messages.push({ role: "system", content: system });
  messages.push({ role: "user", content: prompt });

  const payload = {
    model: selectedModel,
    messages,
    stream: false,
    options: {
      temperature,
      num_predict: maxTokens,
    },
  };

  if (jsonMode) {
    payload.format = "json";
  }

  try {
    const { data } = await axios.post(`${baseUrl}/api/chat`, payload, {
      timeout: 240000,
    });
    const content = data?.message?.content || "";
    return {
      model: selectedModel,
      content: content.trim(),
      evalCount: data?.eval_count || 0,
      totalDurationMs: data?.total_duration
        ? Math.round(data.total_duration / 1e6)
        : null,
    };
  } catch (err) {
    throw createOllamaError(err, selectedModel);
  }
};

const generateJson = async ({
  system = "",
  prompt,
  model,
  temperature = 0.25,
  maxTokens = 1800,
}) => {
  const result = await generateChat({
    system,
    prompt,
    model,
    temperature,
    maxTokens,
    jsonMode: true,
  });

  try {
    const data = parseJsonFromLLM(result.content);
    return {
      ...result,
      data,
    };
  } catch (parseErr) {
    // Retry once with explicit repair instruction if strict JSON mode still yielded malformed output.
    const repairResult = await generateChat({
      system: "You convert malformed text into a single valid JSON object. Output ONLY valid JSON.",
      prompt: `Fix this into valid JSON matching the intended structure without adding commentary:\n\n${result.content}`,
      model,
      temperature: 0.1,
      maxTokens,
      jsonMode: true,
    });
    const repairedData = parseJsonFromLLM(repairResult.content);
    return {
      ...repairResult,
      data: repairedData,
    };
  }
};

module.exports = {
  getOllamaBaseUrl,
  getDefaultModel,
  checkOllamaHealth,
  generateChat,
  generateJson,
};
