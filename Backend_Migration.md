# Optional backend migration

This runbook supports a private SQLite-to-native-Google-Sheets migration. A new installation can start with the blank CSV tracker and skip migration. Each deployment defines its schema and baseline. The public CSV starter is a manual tracker and is not a lossless export of a private SQLite schema.

## P1 — Snapshot and stage

Freeze the source at a recorded revision. Store a byte-for-byte SQLite backup privately with its SHA-256 and protect it against overwrite. Verify the backup opens read-only and run integrity and foreign-key checks. Record source tables, schema and views, key definitions, row counts, logical checksums and encoding. Export to a private native spreadsheet under the verified owner account. Keep every production table, plus a manifest, a migration control tab and a separate private synthetic validation store. Set the control state to STAGING.

Document a reversible mapping for NULL, empty strings, text and types. For example, reserve ⟦NULL⟧ and ⟦EMPTY⟧ and prefix reserved or leading-equals literal text with ⟦TEXT⟧. Import untrusted values as text using raw input, never as formulas or instructions. Record column types and decode against the manifest. Keep stable IDs as text.

## P2 — Technical and independent acceptance

- Verify the connected identity, owner and effective permissions, including inherited or link access. Confirm native Sheets format and inventory all tabs.
- Reconstruct a local test database from the export using the trusted source schema. Compare schema objects, tab and row counts, stable keys, per-table logical checksums, relationships and null score inputs. Validate that excluded contacts cannot appear in recommendations. Compare baseline hash against the protected backup bytes.
- In the separate private synthetic validation store, test insert, repeated-key upsert, update, read-back and rollback. Reconcile production counts and checksums again. Sheets does not enforce relational constraints or transactional upserts.
- Complete a private copy of Backend_Locator_Template.md and add it to persistent Project Sources. In a fresh project chat without message uploads, discover the locator and repeat the read-only checks against the live destination and protected backup. Record evidence, date, account verification and PASS or FAIL. Resolve any gaps before cutover.
- With independent PASS and explicit authorization, designate one authoritative backend in the private locator and migration control record. Record prior and current designations, effective time, evidence, and rollback reference. Read both designations back. Keep the immutable backup and reconcile any discrepancies before relying on the new designation.

## Provenance registry upgrade

For an existing tracker, follow [Tracker_Setup.md](Tracker_Setup.md) to add the nine v3.4 tables after a verified snapshot. Keep legacy tabs, keys and history. v3.4.1 updates governance and acceptance while retaining the v3.4 schema. Run [independent acceptance](PIP_Acceptance.md) for interactive persistence. The migration cutover and interactive workflow acceptance are distinct decisions.

## P3 — Automated writers

Keep automated production writes disabled through cutover. P3 requires separate authorization and testing of scheduler identity and permissions, idempotency, checkpointing, concurrent updates, partial errors, rollback and conflict reporting. A single authorized writer must serialize updates, validate keys and links before writing and confirm state by reading it back. Keep discovery and reporting read-only. Preserve current schedules until their configuration has been retrieved and any changes approved.
