# Agent Skills

Public GitHub repository for installable Codex/skills.sh skills.

## Included Skills

### `gsap-scroll-trigger`

Responsive `GSAP` + `ScrollTrigger` skill for building scroll-driven web animations that keep the same motion intent across desktop, tablet, and mobile.

Install directly from GitHub with the skills CLI:

```bash
npx skills add <your-github-name>/skillsBuilder --skill gsap-scroll-trigger
```

List installable skills in this repo:

```bash
npx skills add <your-github-name>/skillsBuilder --list
```

## Repository Layout

```text
skills/
  gsap-scroll-trigger/
    SKILL.md
    agents/openai.yaml
    references/
    assets/
```

## Usage Example

```text
Use $gsap-scroll-trigger to build a responsive GSAP ScrollTrigger landing page animation with mobile and desktop adaptations.
```

## Publish

1. Create a public GitHub repository.
2. Push this folder to that repository.
3. Replace `<your-github-name>` in the install command with your GitHub username or org.
4. Verify installation with `npx skills add <your-github-name>/skillsBuilder --list`.
