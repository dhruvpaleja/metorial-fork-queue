// The nine "fix ready on a fork" issues on metorial/metorial, checked with
// `git merge-tree` against main 8b7ad8d (still main on 6 Dec 2026). All nine still open, 0 comments.
const GH = "https://github.com/metorial/metorial/issues/";
export const MAIN = "8b7ad8d";

export const FIXES = [
  {
    n: 198, repo: "metorial-node", created: "2026-12-02T14:08:31Z", author: "mofopeadegoke", status: "clean",
    title: "callTools returns failed tool calls without is_error: true",
    hurts: "Claude can't tell a failed tool call from a real result.",
    fix: "9-line change in the Anthropic adapter plus tests.",
    links: [["Issue", GH + 198], ["Diff", "https://github.com/metorial/metorial-node/compare/main...mofopeadegoke:metorial-node:fix/anthropic-tool-errors"]],
  },
  {
    n: 199, repo: "metorial-node", created: "2026-12-02T14:12:14Z", author: "mofopeadegoke", status: "clean",
    title: "setupSessions.waitForCompletion fails to type-check",
    hurts: "TypeScript users get a compile error as soon as they call it.",
    fix: "3-line type fix plus a test.",
    links: [["Issue", GH + 199], ["Diff", "https://github.com/metorial/metorial-node/compare/main...mofopeadegoke:metorial-node:fix/setup-session-wait-types"]],
  },
  {
    n: 193, repo: "metorial", created: "2026-11-23T05:56:26Z", author: "vlad-grigoryan", status: "clean",
    title: "remove-bg: remove.bg's self-serve API ended 1 Dec",
    hurts: "The remove-bg integration is broken for API-key users today.",
    fix: "Adds a baseUrl option so users can point at a compatible API. Default unchanged.",
    links: [["Issue", GH + 193], ["Diff", "https://github.com/metorial/metorial/compare/main...vlad-grigoryan:metorial:removebg-configurable-base-url"]],
  },
  {
    n: 173, repo: "metorial-node", created: "2026-10-19T21:59:16Z", author: "mouadhassal", status: "clean",
    title: "Strict-mode schemas for OpenAI Responses and Mistral",
    hurts: "The Responses adapter sends strict: true with a non-strict schema, so some tools are rejected.",
    fix: "Bigger: a 231-line schema module and 195 lines of tests. No conflicts, worth a careful review.",
    links: [["Issue", GH + 173], ["Diff", "https://github.com/metorial/metorial-node/compare/main...mouadhassal:metorial-node:fix/strict-schemas"]],
  },
  {
    n: 162, repo: "metorial", created: "2026-10-04T07:36:09Z", author: "pushkarsingh32", status: "clean",
    title: "New integration: GetYouTubeTranscript",
    hurts: "A ready integration that isn't in the catalog.",
    fix: "Self-contained slate in integrations/. Merges cleanly, 47 commits behind.",
    links: [["Issue", GH + 162]],
  },
  {
    n: 174, repo: "metorial", created: "2026-10-19T21:59:26Z", author: "mouadhassal", status: "rebased",
    title: "Tool input schemas mark every .default() field as required",
    hurts: "Agents are told optional fields are required, so they have to fill them in.",
    fix: "Main already added the io option to toJsonSchema, but mapAction still describes inputs in output mode. The rebased fix is one argument in spec.ts plus the original test.",
    branch: "rebase/174-tool-input-schema",
    links: [["Rebased branch", "https://github.com/dhruvpaleja/metorial/compare/main...rebase/174-tool-input-schema"], ["Issue", GH + 174]],
  },
  {
    n: 168, repo: "metorial", created: "2026-10-12T22:00:50Z", author: "amitkojha05", status: "rebased",
    title: "Plain errors from handlers reach callers as \"Internal server error\"",
    hurts: "Integration authors' own error messages never reach the agent, so failures can't be explained.",
    fix: "Kept the contributor's provider.ts change and moved their test onto main's new throwFromIdentify helper. TypeError still maps to the generic message.",
    branch: "rebase/168-plain-error-messages",
    links: [["Rebased branch", "https://github.com/dhruvpaleja/metorial/compare/main...rebase/168-plain-error-messages"], ["Issue", GH + 168]],
  },
  {
    n: 167, repo: "metorial", created: "2026-10-12T21:38:02Z", author: "amitkojha05", status: "superseded",
    title: "Upstream 429/503/401/404 become a terminal request.bad",
    hurts: "Retryable upstream errors look permanent.",
    fix: "Main now has createApiServiceError, upstreamStatus and status mapping in axios.ts (429 becomes upstream.rate_limited). Worth closing with a thank-you after a quick check.",
    links: [["Issue", GH + 167]],
  },
  {
    n: 161, repo: "metorial", created: "2026-10-02T11:08:43Z", author: "emma-anymailfinder", status: "todo",
    title: "New integration: Anymail Finder",
    hurts: "A vendor-built integration waiting since October.",
    fix: "Touches bun.lock, so it needs a fresh lockfile after rebase. Not checked yet.",
    links: [["Issue", GH + 161]],
  },
];

export const STATUS = {
  clean: { label: "Merges cleanly", tone: "text-ok", dot: "bg-ok" },
  rebased: { label: "Rebased by me", tone: "text-blue", dot: "bg-blue" },
  superseded: { label: "Probably superseded", tone: "text-warn", dot: "bg-warn" },
  todo: { label: "Not checked", tone: "text-mute", dot: "bg-mute" },
};

export const FETCH = "git fetch https://github.com/dhruvpaleja/metorial \\\n  rebase/174-tool-input-schema rebase/168-plain-error-messages";

export const daysSince = (iso, now = Date.now()) => Math.floor((now - new Date(iso).getTime()) / 864e5);

export const LOGOS = ["slack", "notion", "github-gopilot", "gmail", "jira", "salesforce", "stripe", "zendesk", "intercom", "google-drive", "discord", "microsoft-teams", "confluence-svgrepo-com", "claude", "chatgpt"];
export const NAMES = { "github-gopilot": "Copilot", "google-drive": "Google Drive", "microsoft-teams": "Teams", "confluence-svgrepo-com": "Confluence", chatgpt: "ChatGPT" };
