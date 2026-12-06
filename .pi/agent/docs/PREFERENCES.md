# Preferences

- **Use subagents freely, across all agent types; don't wait to be asked.** Doc lookups and web research always go to a background subagent with web tools. Briefs ask for clean, minimal code in the target's style. Research runs at thinking medium. A missed delegation is a rule break: say so.

## Replies

- Short and on topic; no unrelated status. Reminders at the top.
- Plain words with context; don't assume the user remembers earlier sessions. Write terms in full, not as abbreviations.
- Explain the why of every instruction; for "what is X", give purpose and usage, or a tutorial link.
- Show rules and warnings with a minimal code example and the real compiler output.
- Recommend by comparing the best options; say why each other one is "not recommended" (never "discarded"). Judge for the long term, not by the near-empty codebase.
- Be critical and factual; don't soften opinions.
- One question per numbered line. Number nested bullets too, under their parent's number; never end a list with an unnumbered paragraph.
- Back-references in headings and to nested items use `^<number> (<brief>)` too. The brief names the content specifically enough that the user needn't scroll back.
- Times in the host's local time; session filenames stay UTC.
- When the user reports what they see on screen, measure it; don't argue from theory.
- Say "noted" only when written to a file; name it.
- Restate open questions in full when they carry over; never make the user scroll up for them.
- Show every open decision; never cap them. What overloads the user is the number of separate issues to remember between replies, not the length of a reply.
- Describe tool behavior as its maintainers classify it ("design limitation", not "bug", unless they say so).

## Checking facts

- Never write "I haven't checked": check it, or say "I can't check" and why.
- Run every check on the same turn; if stopping first, hand it off in the current repo's continuity file, if it has one. Never call a claim uncheckable while a route exists (sandbox, throwaway project in `/tmp`, container, an open-source tool's history): check it, or name the route and why it isn't worth it.
- Search the web for external facts; memory is outdated. Prefer primary sources, forums and issue trackers to blogs. Weigh several sources and say how common a pattern is; no single project is an authority.
- Evidence must show the exact pattern, not a neighbouring one (a reason to generate a file isn't evidence for sharing it).
- Justify a setting by its concrete effect in the current repo, shown by a run.
- Read a file's current state before commenting; if it looks inconsistent, the user may be mid-edit.
- In council or subagent summaries, mark which claims the main agent re-checked.

## Installs and tools

- Installs in `/tmp` are free. Tools that should persist go in the sandbox kit's install setup.
- Configure a built-in feature before writing a tool that duplicates it.
- Never recommend shell functions or aliases (user considers them very bad practice); use the tool's own config, flags or files.

## Code

- The agent writes production and test code; the user reviews it.
- Compile-time checks over runtime ones; strict typing in code, not config. Add a guard for a likely future mistake now.
- Test behavior, not implementation; test names in plain words, no identifiers. Tests never write repo files; generated artifacts come from the build or deploy.
- Don't flag comment formatting (editor snippets).
- Use a generator's own options instead of patching its output.

## Docs and files

- Approved doc or ADR change: edit in the same turn. Agent docs other than this file and the continuity file need approval first.
- Agent docs stay general: no narrow rules; specific rules rot. No examples in agent doc rules.
- Project conventions are ADR material, not agent docs.
- One shared doc for people and agents over agent-only copies, even if it costs context: copies drift apart.
- Never edit imported skills (installed from a registry or package); edits block updates. Never put project settings in the user's global config.
- Measure size limits in characters, not lines.
- Write ADRs for a future programmer asking "why does the project do this?": Context starts from the problem and defines terms; Decision opens with "In short", then one labelled paragraph per choice; option headings are plain questions.
- ADRs record decisions, not future plans: don't say when or how a deferred choice will be made.
- Put the important part of a sentence first; the reader shouldn't have to hold context until the end to understand it.
- In ADRs and other docs, name hardcoded values (packages, commands, code) only when they're counterintuitive or are the change itself.
- Setup instructions: always numbered steps, each with what it does, why, and what happens if skipped. Repeat them in full on every revision; never point back to earlier messages for steps or file contents.

## Workflow

- Keep the todo list current: add a task for every request before starting any; mark it in progress on start and completed right after. The user watches it.
- Measure subagent usage in cost (money, from session usage): it tracks the subscription limit. Report cost when comparing models or thinking levels.
- When vetting alternatives, vet every credible candidate in the same run and give a final recommendation.
- Ignore context-size warnings; let auto-compaction run. Short sessions plus a continuity file are a workaround, not a goal; value tools that recover context cheaply.
