# Continuity (global)

2026-12-06 · no git (`~/.pi/agent` is a host mount, not a repo)

## Goal

Pass state between agent sessions that isn't tied to one repo: environment, sandbox kit and agent-doc work.

## In progress

- The user is copying a new `pi-addons` kit `spec.yaml` (a v2 mixin on top of `docker.io/sbx/pi-kit`) to the host. It adds two install steps:
  - Node 24.23.0 from the official nodejs.org tarball, checksum-verified, into `/usr/local`. Context Mode 2.2.4 needs the Node running Pi to be 24.15.0 or newer; the image ships Ubuntu's `nodejs` 22.22.1.
  - `~/.config/rpiv-todo/config.json` with `maxWidgetLines: 0`, which hides the todo overlay in the Pi terminal (the user watches todos in the side panel).
- In this sandbox the todo config was written by hand. `~/.config` isn't a host mount, so it's lost when the sandbox is recreated.

## Next steps

- In the next sandbox: check that `node -v` shows 24.x, that plain Bash commands work, that `ctx_doctor` passes and that the todo overlay is gone.

## Decisions

- Tarball over the NodeSource apt repo: one domain, pinned and checksum-verified, tested here. The cost is bumping the version by hand.
- The user declined adding a rule to `AGENTS.md` that makes agents read this file at startup.
- The user can't add a kit to a running sandbox; kit changes take effect on the next sandbox.
