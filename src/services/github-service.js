import { kvs } from "@forge/kvs";
import api from "@forge/api";

import { CONSTANTS, JIRA_KEY_REGEX } from "./constants";

const createGHRequestHeaders = (token) => ({
  Accept: "application/vnd.github+json",
  Authorization: `Bearer ${token}`,
  "X-GitHub-Api-Version": "2022-11-28",
});

const saveToken = async (token) => {
  await kvs.setSecret(CONSTANTS.GH_TOKEN_KEY, token);
};

const getToken = async () => {
  return await kvs.getSecret(CONSTANTS.GH_TOKEN_KEY);
};

const fetchRepos = async () => {
  const token = await getToken();

  if (!token) return {};

  const res = await api.fetch(
    "https://api.github.com/user/repos?per_page=100&sort=updated",
    {
      method: "GET",
      headers: createGHRequestHeaders(token),
    }
  );

  return await res.json();
};

const fetchPullRequests = async (repo, owner) => {
  const token = await getToken();

  if (!token) return {};

  const res = await api.fetch(
    `https://api.github.com/repos/${owner}/${repo}/pulls`,
    {
      method: "GET",
      headers: createGHRequestHeaders(token),
    }
  );

  const parsed = await res.json();

  return parsed.filter((it) => it.title.match(JIRA_KEY_REGEX));
};

const mergePullRequest = async (repo, owner, number) => {
  const token = await getToken();

  if (!token) return {};

  const res = await api.fetch(
    `https://api.github.com/repos/${owner}/${repo}/pulls/${number}/merge`,
    {
      method: "PUT",
      headers: createGHRequestHeaders(token),
    }
  );

  const parsed = await res.json();

  console.log(
    `https://api.github.com/repos/${owner}/${repo}/pulls/${number}/merge`
  );

  return { merged: parsed.merged };
};

export const gitHubService = {
  saveToken,
  getToken,
  fetchRepos,
  fetchPullRequests,
  mergePullRequest,
};
