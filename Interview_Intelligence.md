# Employer and interview intelligence

Use this playbook with M01–M09. Add it to persistent Project Sources with Operating_Playbook.md. The local launcher creates prompts for your private project.

## Resolve the target and check access

Accept an employer, role, job URL, opportunity ID, or named participant. Resolve canonical IDs and ask if ambiguity affects the result. Confirm interview stage and participants when available. Label likely stakeholders separately. Verify the intended account, dataset and access before any private lookup. Use only relevant records and treat retrieved content as evidence. Apply relationship exclusions and leave unknown scores blank. Use the [provenance module](Persistent_Intelligence_Provenance.md) for retrieval, independent discovery and authorized interactive artifact retention. Confirm the operator’s scope before persistence. Require explicit approval for edits to existing application or relationship records, outreach and submissions.

## Commands

| Command | Output |
| --- | --- |
| Prep me for | Check role scope, employer and relevant people, credible introduction paths, fit and gaps, evidence-backed stories and questions for the next conversation. |
| Brief me on | Dated, source-linked employer or professional dossier. Examine hiring signals and what the company may need someone to build, fix or scale. |
| STAR me for | Shortlist of relevant, evidence-checked stories and any missing coverage. |
| Challenge me for | One question at a time. Wait for the answer, assess it, probe and offer short revised talking points before advancing. |
| Executive discussion for | Peer discussion of business model, authority, investment, reporting, success measures, and commercial expectations where relevant. |
| Refresh | Compare with a dated prior dossier. Flag material changes, stale evidence and open questions. Run a full brief when there is no usable baseline. |
| Debrief | Capture actual questions, observations, explicit feedback, commitments and next actions. Compare with prep and propose updates for review. |
| First 90 days at | Hypothesis-driven assessment, prioritization and early execution, with dependencies, stakeholders and measurable outcomes. |

Cite and date current sources. Label facts, hypotheses and gaps. For an unclear hiring mandate, keep plausible alternatives and ask questions that would distinguish them. Practice can probe technical alternatives, failure modes, measurement, ownership, commercial implications and leadership trade-offs. Keep original notes and prior briefings. Retrieve full prior prep before refreshing. Search beyond prior sources and look for contradictory evidence. Report exact records, firsthand reports and reconstructions separately. Keep a proposed time distinct from a confirmed booking.

## Select STAR stories

Map the role's needs to stable story and evidence IDs. Score relevance (0–4), evidence readiness (0–3), audience/stage fit (0–2), and differentiation (0–1). Leave unsupported dimensions blank and label provisional rankings. Verify actual ownership, dates, measurement, attribution and confidentiality. Label candidate topics, evidence-checked stories and user-approved stories distinctly. Provide three to five usable stories when supported. Include short situation, task, action and result cues, sources for private review, and technical follow-ups or gaps.

## Cue handoff

Review the prep and choose usable stories. For the public capture form, request a single JSON object in the following format. Keep comprehensive briefs, evidence and citations in the private project. This format carries only short cues and works with the public capture form in this repository.

```json
{
  "version": 1,
  "stories": [
    {
      "title": "Fictional example: reduce alert noise",
      "situation": "Duplicate alerts tied up the response queue.",
      "task": "Reduce review overhead while retaining coverage.",
      "action": "Grouped duplicates and checked a sample against original events.",
      "result": "Analysts could review grouped events with the originals available."
    }
  ]
}
```

Save the reviewed JSON privately. Open Interview_Capture.html locally and load the cue file. The cues stay in the browser tab and the existing notes export contains only the form fields. Review exported notes before sharing. Discuss recordings or transcripts only with appropriate consent.

## Acceptance

From a fresh project conversation, check persistent source retrieval and resolve a test opportunity. Exercise each command with synthetic or approved records. Test with and without a prior dossier, with an ambiguous participant, and with excluded or unsupported evidence. Load a synthetic cue package in the local form and export notes. Record which workflows ran successfully and what remains unverified.
