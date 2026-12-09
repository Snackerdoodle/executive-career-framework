# Executive Career & Opportunity Development Framework

**v3.2.0** is a portable setup kit for running an evidence-based executive or technical leadership search in a private ChatGPT Project. The workflows support cybersecurity leadership and can be adapted to other professions.

## Download and onboard

1. Download the [ZIP of main](https://github.com/Snackerdoodle/executive-career-framework/archive/refs/heads/main.zip) or clone the repository. Read [START_HERE.md](START_HERE.md) for the current setup and acceptance checklist.
2. Create a private Project. Paste [Project_Instructions.txt](Project_Instructions.txt) into its settings and add the [Operating Playbook](Operating_Playbook.md) and [interview playbook](Interview_Intelligence.md) to Project Sources.
3. Complete a private copy of [Candidate_Profile.md](Candidate_Profile.md). Add approved evidence, resume masters, and writing preferences to that project.
4. Set up a private tracker with the [blank CSV templates](Tracker_CSV/) and [tracker setup and migration guide](Tracker_Setup.md). Work manually or connect your own authorized services.
5. Open [Interview_Capture.html](Interview_Capture.html) locally for typed notes, optional text transcript import, and JSON export. Review JSON privately before sharing it with your project.
6. If scheduling is available, configure the [automation recipes](Automation_Prompts.md) individually. Start read-only.

## New in v3.2.0

- Use the [local interview launcher](Interview_Launcher.html) to build a copyable prompt for employer and participant research, full prep, STAR selection, mock interviews, executive discussion, refresh, debrief, or a 30/60/90-day plan.
- The [interview playbook](Interview_Intelligence.md) defines evidence checks, STAR ranking, a material-change refresh, one-question-at-a-time practice, and a debrief workflow.
- The public capture form now accepts a reviewable JSON cue package and displays a STAR shortlist beside the notes. The legacy notes JSON remains available.
- The reference project passed independent acceptance and cut over to native Google Sheets with a protected SQLite recovery backup. Scheduled discovery and mail monitoring were configured read-only. Scheduled runtime and automated production writes require separate acceptance. The downloadable kit contains blank templates and local tools.

## Changes introduced in v3.1.1

| Area | v3.1.1 capability |
| --- | --- |
| Project setup | Short project instructions route work to nine modules in persistent Project Sources. A fresh-chat check verifies retrieval. |
| Evidence and applications | Track evidence provenance, ownership and measurement. Keep separate leadership resume masters and versioned submissions. Assess eligibility, qualification, competitive fit and strategic alignment separately. |
| Relationships and search | Privately import authorized professional contacts, verify identity and introduction paths, apply exclusions, and score only when the six dimensions are supported. The configurable 40/40/20 effort split remains a starting point. |
| Employer and people research | Build dated employer and hiring-mandate dossiers, recruiter and interviewer profiles, and evidence-linked follow-ups. |
| Interviews | Link a story bank to verified evidence, prepare for each participant and stage, capture actual feedback, and develop hypothesis-driven 30/60/90-day plans. |
| Backend and portfolio | Keep the original CSV entry points and add linked records for applications, people, interview loops, stories and supporting evidence. Review mature cohorts and test a single authoritative backend through staged acceptance. |
| Communication | Use candidate-approved writing samples and audience-specific guidance. Preserve factual claims and the candidate's own voice. |

## Implementation status

- **Included** — Project instructions, modular playbook, onboarding checklist, blank tracker templates, an optional migration runbook and locator template, scheduler prompts, and the local interview capture form. The form accepts text and exports JSON.
- **Requires your setup** — Project Sources, a private tracker, candidate records, and any Gmail, calendar, Drive or Sheets connections or schedules. The ZIP is a manual setup kit. Connector and scheduling availability depend on your account.
- **Backend milestone** — See the [migration runbook](Backend_Migration.md) for staging, independent acceptance, cutover and recovery. This export ships no deployed backend or scheduled jobs. Automated production writes require separate acceptance and explicit authorization.

See [SECURITY.md](SECURITY.md) before adding records and [CHANGELOG.md](CHANGELOG.md) for release history. The [v3.0 branch](https://github.com/Snackerdoodle/executive-career-framework/tree/legacy/v3.0) is deprecated and retained for reference, including its original PDF onboarding guide. See [CONTRIBUTING.md](CONTRIBUTING.md). Reuse terms remain unspecified pending a repository license.
