# Prompt Guide

Use prompts that ask for small, reviewable changes.

## Core Prompt Pattern

```text
You are helping me build a beginner-friendly browser app.

Goal:
[Describe the feature I want.]

Context:
This app is a fictional RequestFlow prototype for a learning event.

Constraints:
Use simple HTML, CSS, and JavaScript.
Do not add external libraries.
Do not add a backend, login, database, or build process.
Keep the code beginner-readable.
Make the smallest working change.
Explain what changed.
Tell me how to test it.

Current code:
[Paste the relevant code.]

Task:
[Ask for the specific change.]
```

## First Prompt

```text
Explain this starter app like I am new to coding. Identify the files, what each file does, and where I should make changes first. Do not rewrite the app yet.
```

## Improve the Recommendation Rules

```text
Improve this recommendation function, but keep it beginner-friendly. The function should return one of these: Approve, Needs More Info, Deny, or Escalate. Do not add libraries. Do not change the entire app. Only update the recommendation function. After the code, explain the rules and how to test them.
```
