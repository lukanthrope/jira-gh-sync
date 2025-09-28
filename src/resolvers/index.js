import Resolver from "@forge/resolver";
import { gitHubService } from "../services/github-service";

const resolver = new Resolver();

resolver.define("storeGitHubToken", async ({ payload }) => {
  const { token } = payload;

  if (!token || typeof token !== "string") {
    throw new Error("Invalid token");
  }

  await gitHubService.saveToken(token);
});

resolver.define("fetchGitHubRepos", async () => {
  const repos = await gitHubService.fetchRepos();

  return repos.map((repo) => ({
    id: repo.id,
    language: repo.language,
    name: repo.name,
    url: repo.html_url,
    owner: {
      login: repo.owner.login,
    },
  }));
});

resolver.define("fetchPullRequests", async ({ payload }) => {
  if (!payload.repo || !payload.owner) {
    throw new Error("Invalid payload");
  }

  const data = await gitHubService.fetchPullRequests(
    payload.repo,
    payload.owner
  );

  return data.map((pr) => ({
    id: pr.id,
    number: pr.number,
    title: pr.title,
    url: pr.html_url,
    owner: pr.base.repo.owner.login,
    repo: pr.base.repo.name,
  }));
});

resolver.define("mergePullRequest", async ({ payload }) => {
  if (!payload.repo || !payload.owner || typeof payload.number !== "number") {
    throw new Error("Invalid payload");
  }

  const data = await gitHubService.mergePullRequest(
    payload.repo,
    payload.owner,
    payload.number
  );

  return data;
});

export const handler = resolver.getDefinitions();
