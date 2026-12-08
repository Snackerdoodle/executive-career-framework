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
