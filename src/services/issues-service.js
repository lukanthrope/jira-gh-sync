import api, { route } from "@forge/api";

const transitionIssueToDone = async (issueKey) => {
  const response = await api
    .asApp()
    .requestJira(route`/rest/api/3/issue/${issueKey}/transitions`, {
      headers: {
        Accept: "application/json",
      },
    });

  const data = await response.json();
  const transitions = data.transitions;

  const doneTransition = transitions.find(
    (t) => t.name.toLowerCase() === "done"
  );

  if (!doneTransition) {
    throw new Error(`No "Done" transition found for issue ${issueKey}`);
  }

  const transitionResponse = await api
    .asApp()
    .requestJira(route`/rest/api/3/issue/${issueKey}/transitions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        transition: {
          id: doneTransition.id,
        },
      }),
    });

  if (!transitionResponse.ok) {
    throw new Error(`Failed to transition issue ${issueKey} to Done`);
  }
};

export const issuesService = { transitionIssueToDone };
