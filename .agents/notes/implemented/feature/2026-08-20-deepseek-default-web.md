# Agent Note: The `deepseek` command defaults to the web profile

Status: implemented

English | [中文](2026-08-20-deepseek-default-web.zh.md)

## Problem

`@deepseek-ai/dsh` ships one bin, `dsh`. The web surface — the profile most users start — requires `dsh web` or `dsh --profile web`. A first-time user must therefore remember the package name and an alias; `npx @deepseek-ai/dsh web` is the longest of the three spellings.

## Decision

Ship a second bin, `deepseek`, from the same package and the same parser. `parseDshArgs` gains `DshArgsOptions` `{ commandName?, defaultProfile? }`. The `deepseek` entry passes `commandName: 'deepseek'` and `defaultProfile: 'web'`, so a bare invocation resolves to `{ mode: 'profile', profile: 'web', patches: [], args: [] }`. Explicit `--profile <name>` selects any other profile, and the `web` and `plugin` subcommands stay available. The `dsh` entry keeps its current behavior, including the missing-profile usage error.

The shared dispatch moves from `bin.ts` to `launch.ts`; `bin.ts` and `deepseek.ts` each parse their argv and call `runInvocation` with the same layered environment.

## Alternatives considered

**A third-party launcher wrapper.** Rejected for the in-box command: it requires a separate install step and cannot participate in versioned package publishing.

**Defaulting the existing `dsh` bin to web.** Rejected: it changes `dsh` behavior for every existing script and makes the missing-profile error unreachable for the primary command.

**A `package.json` bin alias only.** Rejected: a bare alias would still print `--profile <name> is required`, which is the exact failure this command exists to remove.

**Teaching `web-startup` to print `deepseek`.** Deferred: `deepseek --help` hands the app's help to the web app, so its usage line remains `dsh --profile web` exactly as `dsh web --help` prints today; changing the app's displayed command name is independent.

## Consequences

- An installed `@deepseek-ai/dsh` exposes both `dsh` and `deepseek` bins.
- `deepseek` equals `dsh web`; `deepseek --port 8080` equals `dsh web --port 8080`; `deepseek --profile headless "task"` equals `dsh --profile headless "task"`.
- The CLI build now emits two tsdown entries; package `files` already ships `lib/*.js`.
- Tests cover the parser default and explicit modes in `apps/cli/tests/args.spec.ts`, and the built `deepseek` entry in `apps/cli/tests/built-bin.e2e.ts`.
