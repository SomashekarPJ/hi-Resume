function extractGitHubUsername(usernameOrUrl = "") {
  let username = String(usernameOrUrl || "").trim();
  if (!username) return "";
  if (username.includes("github.com/")) {
    const match = username.match(/github\.com\/([a-zA-Z0-9_-]+)/);
    if (match) username = match[1];
  }
  return username.replace(/^@/, "").replace(/^GitHub:\s*/i, "").replace(/\/$/, "").trim();
}

/**
 * Fetch public GitHub profile and recent repository metadata to ground AI draft generation.
 */
async function fetchGitHubContext(usernameOrUrl) {
  const username = extractGitHubUsername(usernameOrUrl);
  if (!username) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);

  try {
    const headers = { "User-Agent": "SmartResume-Local-AI" };
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
        signal: controller.signal,
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=5`,
        { headers, signal: controller.signal }
      ),
    ]);

    const user = userRes.ok ? await userRes.json() : null;
    const repos = reposRes.ok ? await reposRes.json() : [];
    if (!user && (!Array.isArray(repos) || repos.length === 0)) return null;

    return {
      username,
      name: user?.name || username,
      bio: String(user?.bio || "").slice(0, 160),
      location: user?.location || "",
      blog: user?.blog || "",
      publicReposCount: user?.public_repos || 0,
      repos: Array.isArray(repos)
        ? repos.map((r) => ({
            name: r.name,
            description: String(r.description || "").slice(0, 140),
            language: r.language || "",
            stars: r.stargazers_count || 0,
            url: r.html_url || "",
            topics: Array.isArray(r.topics) ? r.topics.slice(0, 5) : [],
          }))
        : [],
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

module.exports = {
  extractGitHubUsername,
  fetchGitHubContext,
};
