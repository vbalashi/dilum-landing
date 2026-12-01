# 2000nl public access

Work reference: this execution record, 2026-12-01.

Start: isolated branch from origin/main (4b960f1). No open site PRs or overlapping active claims found. Unrelated edits in the reference checkout and the private preview worktree are preserved. Scope covers the 2000nl landing, its localized copy and catalog status, the homepage status, and retirement of the site waitlist intake. The historical D1 table and cleanup schedule remain managed separately. The legacy Pages alias is coordinated in the standalone landing repository. Production publication awaits owner authorization.

Checkpoint: both production and preview build/content checks passed across all ten product locales. Translation, journal translation, and endpoint tests passed. Local Pages POST returned 410. Mobile browser rendering showed both direct app links and no form or horizontal overflow. Existing journal anchors continue to reach the lower button. No editorial drafts or application runtime changes are part of this candidate.

Handoff: review branch codex/2000nl-open-access. Merge to main deploys Dilum via the existing GitHub Actions workflow. After explicit production authorization, verify both localized and English CTA links and the retired endpoint on dilum.io before rolling out the legacy redirect.

Resume, 2026-12-01: owner reports the public app offers a full Dutch learner’s dictionary and 100 words each for English, German, and French. Reuse PR #18 and its isolated worktree. Refine the existing landing, catalog, homepage, and metadata claims in all active locales. No overlapping review or dirty changes observed within the claimed scope.

Checkpoint: the hero, FAQ, and metadata distinguish the full Dutch dictionary from the 100-word starter sets in English, German, and French. The catalog and homepage show four languages. Both build modes, the translation registry and unit tests, and waitlist endpoint test passed. The updated copy is ready for review in PR #18 and local preview. Production publication still awaits owner authorization.

Resume, 2026-12-01: owner asks for language-count-independent copy focused on starting with 100 words, adding personal words, and ongoing dictionary updates. Reuse PR #18 and its clean isolated worktree. The application source includes the personal-word feature, so remove the obsolete roadmap claim that users can only create their own entries in the future.

Checkpoint: all ten locales now position 2000nl as vocabulary practice across languages. The hero invites learners to start with 100 words, add their own, and expect growing dictionaries. The FAQ gives stable context about Dilum Nederlands. Both build and content modes, translation checks, and endpoint tests passed. Candidate remains in PR #18 and local preview pending production authorization.
