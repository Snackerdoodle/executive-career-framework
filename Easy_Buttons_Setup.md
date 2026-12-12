# Easy Buttons setup

Optional for v3.4.1. Complete the private Project installation in [START_HERE.md](START_HERE.md) first. The catalog is a launcher, not an authorization policy.

## Option A — pinned conversation in ChatGPT

1. Add [Easy_Buttons.md](Easy_Buttons.md) as a persistent Project Source alongside the existing playbooks.
2. Create a new conversation inside your private Project, name it **Easy Buttons**, and paste the initialization prompt below.
3. Pin the conversation using the interface if that option is available. If it is not, keep the conversation in the Project or bookmark its private URL. GitHub cannot install or pin chats automatically.
4. Choose a command and supply the target/context when needed. Copy the generated prompt into a separate conversation in the same Project, or explicitly ask to execute it. Use the launcher chat as a catalog, not the primary store of research.

### Initialization prompt

```text
Initialize this conversation as my Easy Buttons launcher for the Executive Career Framework. Retrieve the actual Easy_Buttons.md catalog from persistent Project Sources, along with installed Project_Instructions.txt and relevant playbooks. Display active commands grouped by purpose, with copy-ready prompts and the shared governance suffix. Use interactive copy controls if available; otherwise use ordinary copyable text. Ask for a target only when needed to generate a usable prompt. Do not execute a workflow merely because I select or copy a command. Execute only on explicit request, subject to installed governance and my authorized scope. Do not treat a shortcut as permission to write, contact people or submit applications. If I ask to refresh the menu, reread the current catalog; preserve stable IDs and hide deprecated commands. If the catalog is unavailable, disclose that rather than inventing commands. Keep this conversation focused on launching workflows.
```

## Option B — local browser

Keep [Easy_Buttons.html](Easy_Buttons.html) and [Easy_Buttons_Catalog.js](Easy_Buttons_Catalog.js) in the same directory. Open the HTML locally, select a workflow, enter a target if required and optional context, and copy the prompt into a private Project conversation. No installation or API credentials. If clipboard access is blocked, the prompt is selected for manual copying. No browser storage or network calls are used. Do not commit filled prompts or private context to GitHub.

## Maintenance and checks

The catalog uses stable IDs and active/deprecated status. When changing commands, update both catalog representations together and refresh pinned chats explicitly. The dashboard does not automatically synchronize a pinned conversation. Verify all installed governance sources and run the existing acceptance protocol before relying on private workflows. Test general commands with blank targets, target-required commands with and without targets, copying, and clipboard-denied fallback. No backend schema, authorization, automation or P3 changes are introduced.
