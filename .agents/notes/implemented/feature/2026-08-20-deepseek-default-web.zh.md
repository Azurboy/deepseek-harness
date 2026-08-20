# Agent Note：`deepseek` 命令默认启动 web profile

Status: implemented

[English](2026-08-20-deepseek-default-web.md) | 中文

## 问题

`@deepseek-ai/dsh` 只发布一个 bin：`dsh`。大多数用户首先使用的 web 界面必须敲 `dsh web` 或 `dsh --profile web`。新用户既要记住包名，还要记住别名；`npx @deepseek-ai/dsh web` 是三种写法里最长的一种。

## 决策

由同一个包、同一个解析器发布第二个 bin：`deepseek`。`parseDshArgs` 增加 `DshArgsOptions` `{ commandName?, defaultProfile? }`。`deepseek` 入口传入 `commandName: 'deepseek'` 与 `defaultProfile: 'web'`，因此裸调用解析为 `{ mode: 'profile', profile: 'web', patches: [], args: [] }`。显式 `--profile <name>` 仍可选择其他 profile，`web` 与 `plugin` 子命令保持可用。`dsh` 入口行为不变，包括缺少 profile 时的用法错误。

共享 dispatch 从 `bin.ts` 移到 `launch.ts`；`bin.ts` 与 `deepseek.ts` 各自解析 argv，并使用同一份分层环境调用 `runInvocation`。

## 曾考虑的替代方案

**第三方启动器包装脚本。** 否决：内置命令不应要求额外安装步骤，也无法随包版本一起发布。

**让现有 `dsh` bin 默认 web。** 否决：会改变所有既有脚本中 `dsh` 的行为，并让主命令的缺少 profile 错误不可达。

**只加 `package.json` bin 别名。** 否决：裸别名仍会打印 `--profile <name> is required`，而这正是新命令要消除的失败。

**让 `web-startup` 打印 `deepseek`。** 暂缓：`deepseek --help` 把应用帮助交给 web app，因此其 usage 行仍为 `dsh --profile web`，与今天 `dsh web --help` 的打印一致；修改应用显示命令名是独立事项。

## 后果

- 安装后的 `@deepseek-ai/dsh` 同时提供 `dsh` 与 `deepseek` 两个 bin。
- `deepseek` 等价于 `dsh web`；`deepseek --port 8080` 等价于 `dsh web --port 8080`；`deepseek --profile headless "task"` 等价于 `dsh --profile headless "task"`。
- CLI 构建现在输出两个 tsdown entry；包 `files` 已经包含 `lib/*.js`。
- 测试覆盖 `apps/cli/tests/args.spec.ts` 中的默认与显式解析，以及 `apps/cli/tests/built-bin.e2e.ts` 中构建后的 `deepseek` 入口。
