# Repo agent docs

When a repo has no agent docs of its own, create them in its `docs/agents` folder:

- `AGENTS.md`: only what the project is and, for each other doc, a line saying when to read it. Split every other rule out of it into the doc it belongs to.
  - Optionally, a Safety section for rules the agent must remember on every turn.
  - Optionally, and less importantly, a brief structure for each reply.
- `CONTINUITY.md`: following [CONTINUITY-FORMAT.md](CONTINUITY-FORMAT.md).
- `PREFERENCES.md`: the user's preferences that apply only to this repo.

Agents load `AGENTS.md` only from the working directory and its parents, so link it from the repo root.

If the repo has a `CLAUDE.md`, move its contents into the new docs, split as above, and leave `CLAUDE.md` pointing to `AGENTS.md`.
