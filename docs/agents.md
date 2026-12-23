# For agents

Connect Claude Code, Codex, Gemini CLI, Cursor, VS Code or any client that runs MCP servers.

## Connect the MCP server

Download the server to the root of your project. It needs Node.js 20 or newer, runs on your machine and sends nothing anywhere.

- Claude Code (Run in your project folder):

```
claude mcp add casulo -- node ./casulo-mcp.mjs
```
- Codex (Run in your project folder):

```
codex mcp add casulo -- node ./casulo-mcp.mjs
```
- Gemini CLI (Run in your project folder):

```
gemini mcp add casulo node ./casulo-mcp.mjs
```
- Cursor (Save as .cursor/mcp.json):

```
{
  "mcpServers": {
    "casulo": {
      "command": "node",
      "args": ["${workspaceFolder}/casulo-mcp.mjs"]
    }
  }
}
```
- VS Code (Save as .vscode/mcp.json):

```
{
  "servers": {
    "casulo": {
      "type": "stdio",
      "command": "node",
      "args": ["${workspaceFolder}/casulo-mcp.mjs"]
    }
  }
}
```
- Another agent (Any client that runs local MCP servers):

```
node ./casulo-mcp.mjs
```

Download: [casulo-mcp.mjs](https://casulo.dev/casulo-mcp.mjs)

## What the agent can do

| Tool | What it does |
| --- | --- |
| `search_components` | Finds components by name or by what they are for |
| `get_component` | Reads a page: when to use it, example, props and keys. HTML components come with their code |
| `add_component` | Writes the files of a React component into your project and never replaces one you have changed |

## See it work

- “Show a month calendar on the booking page”: the agent searches for `month calendar`, reads `calendar` and adds it to the page.
- “Show how much we earned each month”: the agent searches for `revenue chart`, reads `trend` and adds it to the page.
- “Let the team lead approve a release”: the agent searches for `approve`, reads `stamp` and adds it to the page.
- “Split the project page into folder tabs”: the agent searches for `folder tabs`, reads `folders` and adds it to the page.

## If you already use the shadcn MCP server

You do not need ours for the React components. Add the `registries` part of [this file](https://casulo.dev/docs/installation) to your `components.json` and ask for components “from @casulo”.

## Add the skill

The skill teaches your agent to search first, use your colours and check the result. [Download SKILL.md](https://casulo.dev/casulo-skill.md) and put it where your agent keeps its skills. In Claude Code that is `.claude/skills/casulo/SKILL.md`.

## Ask in your own words

- “Add a date picker to the booking form.”
- “People need to approve a release. Find something that makes the result obvious.”
- “Show revenue by month, with our green as the accent.”
- “Replace our dropdowns with one people can search.”

## Pages an agent can read

Without the server, point your agent to [llms.txt](https://casulo.dev/llms.txt). It lists every component with a link to a plain text page. On any component page, “Copy page for AI” gives you the same text.
