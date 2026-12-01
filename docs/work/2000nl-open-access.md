# 2000nl public access

Work reference: this execution record, 2026-12-01.

Start: isolated branch from origin/main (4b960f1). No open site PRs or overlapping active claims found. Unrelated edits in the reference checkout and the private preview worktree are preserved. Scope covers the 2000nl landing, its localized copy and catalog status, the homepage status, and retirement of the site waitlist intake. The historical D1 table and cleanup schedule remain managed separately. The legacy Pages alias is coordinated in the standalone landing repository. Production publication awaits owner authorization.

Checkpoint: both production and preview build/content checks passed across all ten product locales. Translation, journal translation, and endpoint tests passed. Local Pages POST returned 410. Mobile browser rendering showed both direct app links and no form or horizontal overflow. Existing journal anchors continue to reach the lower button. No editorial drafts or application runtime changes are part of this candidate.

Handoff: review branch codex/2000nl-open-access. Merge to main deploys Dilum via the existing GitHub Actions workflow. After explicit production authorization, verify both localized and English CTA links and the retired endpoint on dilum.io before rolling out the legacy redirect.
