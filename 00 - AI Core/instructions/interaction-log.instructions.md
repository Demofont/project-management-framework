---
description: "Interaction Log for work on the framework itself: every interaction between the user and an AI tool that creates, changes, reviews or discusses the framework is recorded as one file per output in the meeting notes of the framework project - scope, location, naming, entry format and rules."
applyTo: "**"
---

# Interaction Log

The framework is managed as a project of its own in `01 - Project Management Framework/`. Every interaction between the user and an AI tool about the framework itself is recorded in that project's meeting notes, so the history of requests, changes and decisions stays with the framework. These rules apply to every agent in every AI tool.

## 1. Scope

Log an interaction when it:

- creates, changes or deletes anything in `00 - AI Core/`, `00 - Templates/`, `01 - Project Management Framework/`, the tool entry points (`.cursor/`, `.github/`, `.vscode/`) or the workspace setup (`.env.example`, `.gitignore`);
- asks, reviews or discusses how the framework works or should work, even when nothing changes.

Do not log work done with the framework on a project, such as summarising a transcript or writing a business analysis. When such work leads to a change to the framework, log that change only. When in doubt, log it.

## 2. Location and Timing

- **One file per output** (one user request about the framework and the AI's response to it) - not one file per day.
- Path: `01 - Project Management Framework/PMF - 01 Business/PMF - 01 Meeting Notes/PMF - RAW/`
- File name: `YYYY.MM.DD - HH.MM - <Short Title>.md`, with the date and time of the user's message in local time, and the short title in Title Case (same words as the H1 title without the time prefix). Use a 24-hour clock with a dot between hours and minutes, e.g. `2026.11.29 - 20.52 - Per-Output Interaction Log.md`.
- If two outputs share the same minute, add a suffix ` - 2`, ` - 3`, … before `.md`.
- Write the file as the last step of the turn before the final answer - also when the turn only answered a question, stopped at a question to the user, or failed.
- When the AI tool cannot write files, e.g. in a read-only mode, say in the answer that the entry is missing so the user can add it.

## 3. Format

Each file is self-contained:

```markdown
---
title: "<Short Title of the Request>"
type: interaction-log
date: "YYYY-MM-DD"
time: "HH:MM"
session: "<Subject of the Chat>"
tool: "<AI tool>"
---

# YYYY.MM.DD - HH.MM - <Short Title of the Request>

> <The user's message, verbatim>

**Interpreted as:** <How the request was read - only when it was ambiguous, dictated or corrected>

**Outcome:** <What was done or answered, in one to three sentences>

**Changed files:**

- `<path from the workspace root>` - <created | updated | deleted>: <what changed>

**Decisions:** <What the user explicitly decided, or None>

**Open points:** <Questions to the user, choices the AI made that the user should confirm, and follow-ups, or None>
```

Omit the **Interpreted as** block when the request was clear. Write `None` under **Changed files**, **Decisions** or **Open points** when empty. Do not put several outputs in one file and do not append to an older output file.

## 4. Rules

- **One output, one file.** Never merge later turns into an earlier file. To correct a mistake in an earlier output, write a new file that refers to the earlier one by its file name; do not edit the earlier file unless the user explicitly asks to change named earlier entries.
- **Verbatim request.** Quote the user's message as written, including typos and dictation errors, and give the reading under **Interpreted as** when needed. Name attachments without copying them, e.g. `5 images attached`; summarise long pasted content such as logs, code or documents in one line.
- **Facts only.** **Outcome** and **Changed files** report what was actually done. List every file created, updated or deleted except the log file itself; files in one folder may share a line. Write `None` when nothing changed.
- **Decisions** only when the user decided explicitly, by an instruction or an answer to a question. Choices the AI made on its own go under **Open points** for the user to confirm.
- **No secrets and no client personal data.** Write `[removed]` instead of tokens, passwords, keys or personal data.
- Write as in the framework rules (section 8) and the Markdown Publishing Standard; titles in Title Case.
- This is the only case in which an AI writes to a Raw folder; otherwise those files are read-only, like transcripts.

## 5. Summaries

The per-output files are the raw records of the framework project, like transcripts. On request, the Meeting Scribe summarises a set of them with the [01-meeting-summary skill](../skills/01-meeting-summary/SKILL.md) into `01 - Project Management Framework/PMF - 01 Business/PMF - 01 Meeting Notes/PMF - Summaries/YYYY.MM.DD.md` (or a named range), citing each source by its file name. The framework project Profile is [PRF-PMF](../../01%20-%20Project%20Management%20Framework/PMF%20-%2000%20Project/Project%20Profile.md) (`id_code` PMF); the workspace root folder stays `01 - Project Management Framework/`.
