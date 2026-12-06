Some sandboxes mount the repo's git dir read-only, with only some paths writable: usually the object store, one branch namespace (and its reflogs) and this worktree's gitdir. If so:

- Commits and branch creation may report that the packed refs lock is on a read-only file system. They still succeeded, so don't retry; confirm in the log.
- Local branches outside the writable namespace can't be renamed or deleted with git.
- To force delete a branch in the writable namespace without git, remove both its ref file and its reflog file. Ask the user to delete any other branch on the host.
- Tags and stashes can't be created.
- Any git command that tries to lock the packed refs, such as rebase or cherry-pick, leaves the cherry-pick head file behind. Git then reports a cherry-pick in progress and refuses to amend. Remove that file without asking.
- Use the HTTPS URL, and push to the URL itself. SSH fails here.
- If branches in the writable namespace can't be created or moved, the host may have lost that namespace's directory, which breaks the mount. Ask the user to recreate the sandbox, which restores the mount.
