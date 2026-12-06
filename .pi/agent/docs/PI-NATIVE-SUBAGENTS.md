To start sub-agents on Pi without extensions, start a separate Pi process from the shell tool.

## Prompt

1. Write the prompt to a file.
2. The subagent reads `AGENTS.md`, so the prompt need only add what it doesn't cover:
   1. The files it may write, as absolute paths.
   2. It's authorized to make those edits without discussing them first.
   3. No git commands that change the repo.
   4. Work alone, ask no questions, and print the output paths and a short summary at the end.
   5. The context the task needs, and the facts already known, so it doesn't redo them.

## Launch

1. Run Pi in print mode in the background, prompted with the prompt file, output to a log file, and the child marker `AGENTS.md` checks set so it skips its main-agent section. Print its PID.
2. The launching call must return at once. On timeout or abort, Pi kills the shell call's whole process group, background children included.
3. Keep its PID and refer to the process only by it. Every Pi process is listed under one name, so it can't be found by its arguments.

## Wait

1. Nothing tells you when the subagent finishes. If you need its result before you reply, poll its PID in the same turn, and set the shell timeout longer than the poll.
2. To stop it early, kill its PID.

## Check

1. The process is gone, the output files exist, and the log ends with the summary.
2. Fact-check the key claims against their sources before relaying them to the user.
