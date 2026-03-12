# Agent Skills / 智能体技能仓库

Public repository for installable Codex / `skills` CLI skills.  
这是一个可通过 Codex / `skills` CLI 安装的技能仓库。

## Overview / 项目简介

This repository currently ships one production-ready skill:

当前仓库目前包含 1 个可直接安装使用的技能：

- `gsap-scroll-trigger`: a focused skill for building responsive scroll-driven web animations with `GSAP` and `ScrollTrigger`, keeping the same motion intent across desktop, tablet, and mobile.
- `gsap-scroll-trigger`：一个专注于 `GSAP` + `ScrollTrigger` 的技能，用于构建响应式滚动驱动网页动画，并在桌面端、平板和手机端保持统一的动效意图。

## Included Skill / 已包含技能

### `gsap-scroll-trigger`

**English**

- Build responsive scroll-triggered animation systems with `GSAP` and `ScrollTrigger`
- Prefer capability-aware adaptation with `gsap.matchMedia()`
- Cover common patterns such as reveals, stagger, pinning, parallax, scrubbed sections, and mobile-safe fallbacks
- Include references and a plain HTML/CSS/JS starter template

**中文**

- 使用 `GSAP` 和 `ScrollTrigger` 构建响应式滚动触发动画系统
- 优先使用 `gsap.matchMedia()` 做能力感知和断点适配
- 覆盖 reveal、stagger、pin、parallax、scrub 等常见滚动动效模式
- 内置参考文档和原生 HTML/CSS/JS 起步模板

## Install / 安装方式

Install the skill from this GitHub repository:

从当前 GitHub 仓库直接安装：

```bash
npx skills add mkynyd/skillsBuilder --skill gsap-scroll-trigger
```

List all installable skills in this repository:

列出当前仓库中所有可安装技能：

```bash
npx skills add mkynyd/skillsBuilder --list
```

## Usage / 使用示例

Example prompt:

示例提示词：

```text
Use $gsap-scroll-trigger to build a responsive GSAP ScrollTrigger landing page animation with mobile and desktop adaptations.
```

```text
使用 $gsap-scroll-trigger 为落地页构建一套基于 GSAP ScrollTrigger 的滚动动画，并自动适配手机和电脑端效果。
```

## Repository Layout / 仓库结构

```text
skills/
  gsap-scroll-trigger/
    SKILL.md
    agents/openai.yaml
    references/
      responsive-strategy.md
      pattern-library.md
    assets/
      starter-plain/
        index.html
        styles.css
        main.js
```

## What the Skill Includes / 技能内容

**English**

- `SKILL.md`: invocation rules and execution workflow
- `references/responsive-strategy.md`: breakpoint and capability-based adaptation strategy
- `references/pattern-library.md`: reusable motion recipes and mobile fallbacks
- `assets/starter-plain/`: minimal starter template for plain web projects

**中文**

- `SKILL.md`：技能触发范围与执行流程
- `references/responsive-strategy.md`：断点与设备能力适配策略
- `references/pattern-library.md`：可复用的滚动动效模式与移动端降级方案
- `assets/starter-plain/`：面向原生网页项目的最小起步模板

## Publish / 发布说明

**English**

1. Push this repository to GitHub.
2. Keep the repository public so the `skills` CLI can access it.
3. Verify installation with `npx skills add mkynyd/skillsBuilder --list`.
4. Share the install command with users.

**中文**

1. 将本仓库推送到 GitHub。
2. 保持仓库为公开状态，确保 `skills` CLI 可以访问。
3. 使用 `npx skills add mkynyd/skillsBuilder --list` 验证仓库可被识别。
4. 将安装命令分享给需要使用该技能的人。

## Development / 开发与维护

If you update the skill locally, revalidate it before publishing:

如果你后续在本地更新技能，建议在发布前重新校验：

```bash
python3 /Users/yinjunhang/.codex/skills/.system/skill-creator/scripts/quick_validate.py ./skills/gsap-scroll-trigger
```
