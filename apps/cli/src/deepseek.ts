#!/usr/bin/env node
/**
 * deepseek — the `dsh` command grammar with the `web` profile as its default.
 * A bare `deepseek` therefore boots the browser surface, while every other
 * dsh mode stays available through `deepseek --profile <name>` and
 * `deepseek plugin`.
 * @module @deepseek-ai/dsh/deepseek
 */

/* v8 ignore file -- built-bin acceptance exercises this self-executing dispatch. */

import { parseDshArgs } from './args.ts'
import { loadEnvironment, readVersion, runInvocation } from './launch.ts'

const invocation = parseDshArgs(process.argv.slice(2), readVersion(), {
  commandName: 'deepseek',
  defaultProfile: 'web',
})
await runInvocation(invocation, loadEnvironment())
