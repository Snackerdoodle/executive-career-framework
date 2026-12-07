# Executive Career & Opportunity Development System

Version 3.0 — a portable, privacy-conscious framework for running a structured career search with ChatGPT. Designed for executive and technical leadership, adaptable to other professions.

## Quick start

1. Read [START_HERE.md](START_HERE.md) (the PDF edition is pending manual upload).
2. Create a private ChatGPT project and paste [Project_Instructions.txt](Project_Instructions.txt) into its instructions.
3. Copy [Candidate_Profile.md](Candidate_Profile.md) into a private workspace and complete it there. Establish approved career evidence and resume masters.
4. Configure a private tracker using [Tracker_Setup.md](Tracker_Setup.md) and the 12 blank CSV templates in `Tracker_CSV/`.
5. Follow the [Operating Playbook](Operating_Playbook.md) and optionally configure [automation recipes](Automation_Prompts.md).
6. Open [Interview_Capture.html](Interview_Capture.html) locally in a browser for typed notes or transcript import and JSON export.

## Architecture

```mermaid
flowchart TD
 A[Career evidence and approved resume masters] --> B[Opportunity discovery]
 A --> C[Relationship development]
 A --> D[Employer intelligence]
 B --> E[Eligibility and qualification scoring]
 C --> E
 D --> E
 E --> F[Application and interview preparation]
 F --> G[Verified recruitment events and private tracker]
 G --> H[Weekly performance review]
 H --> B
 H --> C
 H --> D
```

## Features

- Relationship-led search with configurable 40/40/20 effort allocation.
- Employer signals, leadership classification, separate qualification and competitive scoring.
- Evidence-based resume tailoring, authentic communication, interview preparation and debriefing.
- Recruitment monitoring, single-writer governance, weekly performance reviews and structured data migration.
- Optional cybersecurity specialization.

## Requirements and limitations

A browser is sufficient for the local interview tool. ChatGPT project, scheduling and connector availability depend on the user's account. A spreadsheet or equivalent private backend is required for tracking. This repository is a framework and configuration kit, not a standalone automated recruiting service or native ChatGPT project import. No credentials, live integrations or scheduled tasks are installed. No automated outreach or applications are authorized. Interview capture does not record or transcribe audio.

## Privacy and contribution

Read [SECURITY.md](SECURITY.md) before entering any personal information. Keep populated files outside this repository. See [CONTRIBUTING.md](CONTRIBUTING.md) and [CHANGELOG.md](CHANGELOG.md). No software license has been selected; the repository owner should choose one before public distribution if reuse permissions are intended.
