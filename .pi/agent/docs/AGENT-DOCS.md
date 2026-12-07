Agent docs are files written to instruct agents, wherever they are.

- The filename should be uppercase
- Start with the most general wording possible, and make it more specific only after agents get it wrong, and only as much as needed to fix the mistake.
- Keep the wording general: describe what to do and why, not the literal form (commands, paths, names, values, code). Hardcode only when a description could be misread and a mistake would be costly, and the value won't change.
- Put each rule in the narrowest doc it applies to. A rule for one repo goes in that repo's docs, not the global ones.
