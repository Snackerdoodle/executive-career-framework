# Private tracker setup

Copy Tracker_CSV outside the repository. Import each CSV header into a separate tab named for the file. Use a private workbook or equivalent structured store. Import ID columns and external references as plain text. Choose one authoritative tracker and restrict sharing. Keep dates in ISO format with timezone for scheduled events.

- Employers, People and Opportunities hold canonical entities. Match an opportunity by employer and requisition ID, or by a verified canonical posting URL when no requisition is available.
- Applications records verified submissions and links the exact Artifacts version. Events records confirmed changes and preserves the source event ID. Dashboard summarizes verified records by period. Avoid counting a repeated message as a new event.
- Relationships keeps the v3.0 fields and adds person linkage, six rating inputs, exclusion, confidence and complete score. Filter exclusions first. Leave unknown ratings and incomplete totals blank. Introduction_Paths records separately verified links. Employment_History and Recruiter_Profiles link by person ID.
- Interview_Loops links each scheduled stage to an opportunity. Interview_Participants links to the loop and People and records confirmation. Stories and Story_Evidence link to Evidence. Sources holds dated provenance. Briefings, Leadership_Plans and Feedback link back to the opportunity and relevant stage.
- Scoring records ratings and evidence by opportunity and dimension. Weekly_Review holds the review period and conversion inputs. Use Controls to record private deployment settings, checkpoints, maturity window and timezone.

## Upgrade an existing v3.0 tracker

Back up the original and test restoration. Compare headers and add only missing columns or tabs to a private copy. Preserve existing IDs, citations and historical rows. Resolve identities before populating People links. Create Applications only from confirmed submissions. Leave newly introduced scores and facts blank unless supported. Check counts, unique IDs, foreign-key links, exclusions, unknown values and example records before designating the upgraded copy authoritative. Use Backend_Migration.md for native Sheets cutover from an existing SQLite backend.

This starter supplies headers and operating procedures. Configure formulas, validation and connector access for the selected datastore.

## Add the provenance registry

For a new tracker, import all headers. For a v3.2 or older tracker, take a versioned private snapshot, verify it against the baseline and add the nine tabs listed below. Keep existing tabs and IDs. If your tracker already uses the v3.4 headers, check them and proceed to acceptance. v3.4.1 requires no additional tables.

| Table | Key and purpose |
| --- | --- |
| PIP_Artifacts | artifact_id identifies a stable artifact, with a unique canonical_key. Keep legacy artifact links when present. |
| PIP_Versions | version_id identifies immutable content. Enforce unique artifact_id + version_label and verify parent_version_id when present. Record the exact private file reference, supported integrity check and source identity. |
| PIP_Entity_Links | link_id connects an artifact/version to a known entity or a labeled external or unresolved identity. |
| PIP_Claims | claim_id records a dated material assertion and any superseded claim or conflict group. |
| PIP_Claim_Sources | claim_source_id links a claim to an origin with source role, original availability and independence key. |
| PIP_Executions | execution_id + phase identifies observed progress and outstanding work. |
| PIP_Composition | unit_id identifies a classified substantive unit for a version and execution. |
| PIP_Recovery | recovery_id tracks recovery attempts, outcome, surviving evidence and next trigger. |
| PIP_Control | control_key records deployment and acceptance state with evidence and observation date. |

Set up an owner-only content folder. If using Drive and Sheets, check the native workbook and exact private parent IDs, owner and effective permissions, including inherited access. Open and verify the written content by exact reference. In a local setup, put the CSVs and complete artifacts in a restricted location with durable paths. Document the authoritative store and approved write scope in a private copy of [Backend_Locator_Template.md](Backend_Locator_Template.md). Keep input values as text and use the reversible encoding documented in [Backend_Migration.md](Backend_Migration.md) when storing NULL, empty strings or reserved text.

For a manual end-to-end check in an approved private sandbox, save a full synthetic dossier and record its artifact, first version and entity link. Record one dated claim, source edge and composition unit. Read the rows and open the actual file. Repeat the same request and verify there is one version. Save a revised file with a new version and parent link, then fetch both versions. Record the checks in PIP_Executions and run the full [independent acceptance protocol](PIP_Acceptance.md) before marking interactive operation accepted.
