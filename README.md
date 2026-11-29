<div align="center">
  <img src="build/icon.png" alt="AI Trinity Desk icon" width="112">
  <h1>AI Trinity Desk</h1>
  <p><strong>Run your AI coding tools in one desktop workspace.</strong></p>
  <p>Switch between Hermes Agent, Claude Code, Codex CLI, and Antigravity CLI, or bring them into the same discussion.</p>
  <p>
    <a href="#quick-start-compare-claude-and-codex">Quick start</a> ·
    <a href="#install-and-run">Install and run</a> ·
    <a href="README.zh-TW.md">繁體中文</a>
  </p>
</div>

## What you can do

- **Switch between four agents.** Each runs in its own interactive terminal. An agent can keep working in the background while you switch to another.
- **Work in one project or several.** Choose a shared project folder or set a different folder for each agent. Stop the affected terminals before changing folders. To switch folder modes, stop all terminals first.
- **Compare responses in one discussion.** Choose two to four agents and their reply order. They take turns responding to the topic and earlier replies. You can include selected project files, follow up on disagreements, and copy the transcript.
- **Use your existing CLI setup.** Each CLI manages its own login and usage. You can browse and install compatible skills from the workbench.

## Install and run

- **Latest features on Windows or macOS.** Run from source using Node.js 22.12 or newer and npm. Node.js 24 is recommended.
- **Windows x64 installer.** The published installer predates Hermes integration and discussion file sharing. Use the source steps below for the full walkthrough. [Download v1.3.0 for Windows](https://github.com/jimmyeyes03160729/AI-Trinity-Desk/releases/tag/v1.3.0)

From a local copy of this repository, run:

```bash
npm ci
npm run dev
```

In the app, use **環境檢查** (Check environment) to check for the CLIs. If a CLI requests sign-in, open it from the **AI Agent** selector, click **啟動** (Start), and follow its prompts. Discussion uses those CLI logins and counts toward their usage.

## Quick start: compare Claude and Codex

1. In the project bar, choose **共用資料夾** (Shared folder), then select your project folder. Use **各自資料夾** (Separate folders) if each agent should use a different project.
2. Open **AI 互相對話** (AI Discussion). Select **Claude Code** and **Codex CLI**, and clear the other agents. Use the arrows to set the reply order.
3. Enter a topic. To try the example below, create a file named `rollout-plan.md` in your selected folder with this text:

   > Rename `customer_id` to `buyer_id` before the rolling deployment. Old workers still use `customer_id`. Rollback restores the previous binaries only.

   Then enter this topic:

   > Review this database migration before coding. What could break during rollout or rollback?

4. Turn on **加入專案檔案** (Include project files), enter `rollout-plan.md`, and click **開始討論** (Start discussion). The app sends the files you select to each assigned agent. Replies are shared with the other participants, so use sample data or files you can share with the selected providers.

   ![AI Discussion setup with a shared project folder, Claude Code and Codex CLI selected, and rollout-plan.md attached](docs/screenshots/discussion-setup.png)

5. Compare the replies in the discussion panel. In the example, Claude identifies the risk to old workers during rollout. Codex sees that reply and points out that rolling back the binaries still leaves the schema changed.

   ![Discussion results showing Claude Code's rollout finding and Codex CLI's follow-up about rollback](docs/screenshots/discussion-results.png)

*The screenshots show the current desktop app with its Traditional Chinese controls. The English replies are sample output captured using simulated agents.*

## Free standalone skill

**Pre-Implementation Second Opinion** gives you a read-only review of an implementation plan in your own compatible AI assistant. It identifies the riskiest assumption, the evidence behind it, and a small check to run before coding. You can use it without installing AI Trinity Desk. [Try the free skill on Agensi](https://www.agensi.io/skills/pre-implementation-second-opinion)

If you try it, share what it caught or missed using the public example or a non-sensitive summary. [Leave feedback on GitHub](https://github.com/jimmyeyes03160729/AI-Trinity-Desk/issues/8)

## More documentation

- [繁體中文完整說明](README.zh-TW.md)
- [Self-hosted web workspace guide (繁體中文)](docs/WEB.md)
- [MIT License](LICENSE)
