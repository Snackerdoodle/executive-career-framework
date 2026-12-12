/* Public generic prompt catalog. No private records. */
window.EASY_BUTTONS_CATALOG = {
  "version": "1.0",
  "framework": "3.4.1",
  "guard": "Follow the installed Project_Instructions.txt, relevant Operating_Playbook.md modules, Interview_Intelligence.md where applicable, and Persistent_Intelligence_Provenance.md. Resolve the target and verify source access, private account identity and authority before private retrieval. Retrieve actual prior work before regeneration. Label evidence, gaps and unknowns. Retain and register complete artifacts only within the owner's authorized interactive scope and verify readback. If authority or storage cannot be verified, fail closed on private access or writes and disclose the limitation. No unauthorized changes to existing records, outreach, applications, mail, schedules or permissions. P3 automated production and checkpoint writes remain prohibited without separate acceptance and authorization.",
  "groups": [
    {
      "name": "Discovery and portfolio",
      "commands": [
        {
          "id": "find",
          "label": "Find qualified jobs",
          "modules": "M02 M03 M08",
          "target": "optional",
          "prompt": "Find current opportunities matching my approved profile. Verify original postings, hard gates, scope, compensation and hiring risks. Score qualification, competitive fit and strategic alignment separately. Deduplicate against my tracker and recommend next actions.",
          "status": "active"
        },
        {
          "id": "evaluate",
          "label": "Evaluate opportunity",
          "modules": "M02 M04 M08",
          "target": "required",
          "prompt": "Evaluate this opportunity using the complete original job description and approved career evidence. Separate qualification, competitive fit and strategic alignment; identify gates, uncertainty, role scope and pursue/defer/pass rationale.",
          "status": "active"
        },
        {
          "id": "portfolio",
          "label": "Review portfolio",
          "modules": "M08 M07",
          "target": "optional",
          "prompt": "Review my current opportunity portfolio, verified stages, priorities, aging and evidenced follow-ups. Separate unknowns from negative outcomes. Propose actions without modifying existing records.",
          "status": "active"
        },
        {
          "id": "relationships",
          "label": "Relationship paths",
          "modules": "M03 M05",
          "target": "required",
          "prompt": "Identify credible professional introduction paths. Verify identity and relationship evidence, apply exclusions first, distinguish direct, first-degree, verified mutual, overlap and inferred paths, and preserve unknown scores. Do not contact anyone.",
          "status": "active"
        }
      ]
    },
    {
      "name": "Employer and people intelligence",
      "commands": [
        {
          "id": "quick",
          "label": "Quick Brief",
          "modules": "M04 M05 M06",
          "target": "required",
          "prompt": "Produce a concise dated evidence-linked employer or professional brief. Retrieve prior work; validate material facts and seek new or contradictory evidence with a narrow search. Explain role implications and gaps.",
          "status": "active"
        },
        {
          "id": "deep",
          "label": "Deep Intelligence",
          "modules": "M04 M05 M06",
          "target": "required",
          "prompt": "Produce a detailed employer or professional dossier. Retrieve complete prior work, validate material claims, and independently investigate beyond known people, sources and questions. Seek disconfirming evidence, separate observed facts from hypotheses, and report role implications, provenance, gaps and composition.",
          "status": "active"
        },
        {
          "id": "brief",
          "label": "Brief me on",
          "modules": "M04 M05 M06",
          "target": "required",
          "prompt": "Brief me on the target using Interview_Intelligence.md. Provide a dated source-linked dossier with hiring signals, role implications, evidence confidence and open questions.",
          "status": "active"
        },
        {
          "id": "refresh",
          "label": "Refresh",
          "modules": "M04 M05 M06",
          "target": "required",
          "prompt": "Refresh the target using the dated prior dossier or preparation asset. Retrieve the complete baseline; identify material changes, new or contradictory evidence, stale facts and open questions. If no usable baseline exists, say so and produce a full brief.",
          "status": "active"
        }
      ]
    },
    {
      "name": "Applications and correspondence",
      "commands": [
        {
          "id": "resume",
          "label": "Tailor resume",
          "modules": "M01 M02 M09",
          "target": "required",
          "prompt": "Retrieve my actual approved career history and appropriate resume master, verify the full original job description and tailor a role-specific resume. Preserve factual scope, master designation and exact versions. Perform relevance, evidence and formatting QA. Do not submit.",
          "status": "active"
        },
        {
          "id": "outreach",
          "label": "Draft outreach",
          "modules": "M03 M05 M09",
          "target": "required",
          "prompt": "Draft audience-appropriate outreach in my approved voice using verified professional context and relationship evidence. Distinguish supported facts from inferred interests. Do not send.",
          "status": "active"
        },
        {
          "id": "mail",
          "label": "Check correspondence",
          "modules": "M07 M08",
          "target": "optional",
          "prompt": "Verify the dedicated recruitment mailbox identity independently before reading. Review recruitment correspondence read-only; distinguish exact messages, reported events, pending events and unknowns. Reconcile against the tracker and propose changes for review. Do not send, alter mail or update existing tracker records.",
          "status": "active"
        }
      ]
    },
    {
      "name": "Interview preparation and follow-up",
      "commands": [
        {
          "id": "prep",
          "label": "Prep me for",
          "modules": "M06",
          "target": "required",
          "prompt": "Prep me for the target using Interview_Intelligence.md. Resolve role, stage and participants; retrieve prior work and approved evidence; assess fit, mandate, introduction paths, evidence-backed stories and questions.",
          "status": "active"
        },
        {
          "id": "star",
          "label": "STAR me for",
          "modules": "M06 M01",
          "target": "required",
          "prompt": "STAR me for the target using Interview_Intelligence.md. Rank relevant evidence-checked candidate stories; distinguish approved stories, identify gaps and offer natural talking points.",
          "status": "active"
        },
        {
          "id": "executive",
          "label": "Executive discussion for",
          "modules": "M06",
          "target": "required",
          "prompt": "Executive discussion for the target using Interview_Intelligence.md. Prepare peer-level discussion of mandate, business model, authority, investment, reporting, trade-offs and success measures. Label hypotheses.",
          "status": "active"
        },
        {
          "id": "challenge",
          "label": "Challenge me for",
          "modules": "M06",
          "target": "required",
          "prompt": "Challenge me for the target using Interview_Intelligence.md. Ask one interview question at a time, wait for my response, assess it against evidence, probe and offer concise revised talking points before advancing.",
          "status": "active"
        },
        {
          "id": "mock",
          "label": "Mock interview",
          "modules": "M06",
          "target": "required",
          "prompt": "Run a mock interview for the target using the Challenge me for workflow in Interview_Intelligence.md. Ask one question at a time, wait for my response, evaluate it, probe and provide feedback before continuing.",
          "status": "active"
        },
        {
          "id": "ninety",
          "label": "First 90 days at",
          "modules": "M06 M04",
          "target": "required",
          "prompt": "First 90 days at the target using Interview_Intelligence.md. Build a hypothesis-driven 30/60/90-day plan covering discovery, prioritization, stakeholders, dependencies, trade-offs and measurable outcomes. Do not invent mandate or access.",
          "status": "active"
        },
        {
          "id": "debrief",
          "label": "Debrief",
          "modules": "M06 M08",
          "target": "required",
          "prompt": "Debrief the target using Interview_Intelligence.md. Capture actual questions, observations, explicit feedback and commitments. Compare against prior preparation, distinguish pending from confirmed events, and propose next actions and tracker changes for approval.",
          "status": "active"
        }
      ]
    }
  ]
};
