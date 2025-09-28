import { JIRA_KEY_REGEX } from "../services/constants";
import { issuesService } from "../services/issues-service";

const response = { statusCode: 200 };

export const mergeTrigger = async (payload, context) => {
  console.log(context);

  const body = JSON.parse(payload.body);

  if (body.action !== "closed") return response;

  const title = body.pull_request.title;
  const jiraKey = title.match(JIRA_KEY_REGEX);

  if (!jiraKey) return response;

  await issuesService.transitionIssueToDone(jiraKey);

  return response;
};
