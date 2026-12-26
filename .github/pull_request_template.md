## Summary
<!-- Describe the intent of this PR and link the OpenSpec change ID or capability spec(s). -->

## PR Type
- [ ] Spec proposal only (`openspec/changes/<change-id>/` — no generated code edits)
- [ ] Spec implementation & archive (`openspec/specs/**`, `src/**`, `tests/**`, `openspec/spec-lock.json`)
- [ ] Pure bugfix regeneration (`Generated-By:` + `Spec-Regenerate-Reason:` trailers present)
- [ ] Repository tooling / documentation only

## Spec-as-Source Checklist
- [ ] Humans edited only `openspec/**` (all edits under `src/**` and `tests/**` were performed by a coding agent).
- [ ] Every canonical spec requirement has a unique `[REQ-XXX]` ID, uses `SHALL`/`MUST`, and includes `#### Scenario:` with `WHEN`/`THEN`.
- [ ] All generated non-binary files contain `GENERATED FROM SPEC: openspec/specs/<capability>/spec.md` in the first 20 lines.
- [ ] Every `[REQ-XXX]` is referenced in at least one linked `@test` file.
- [ ] Active OpenSpec change deltas are merged into `openspec/specs/` and archived (if shipping code edits).
- [ ] `openspec-guard lock --agent "$SPEC_AGENT"` and `openspec-guard verify --strict` pass with zero drift.
- [ ] `openspec-guard run-tests` passes.

<!-- platenic-commercial-legal-checklist:start -->
## Commercial, Legal & Licensing Checklist

- [ ] `platenic commercial-check --repo-root .` passes locally
- [ ] License & IP boundaries preserved (`LICENSE` matches repo role)
- [ ] Third-party OSS / bundled ML attributions (`THIRD_PARTY_NOTICES.md` + in-app notices) updated if applicable
- [ ] Privacy manifests (`PrivacyInfo.xcprivacy` on app & extensions), `isExcludedFromBackup`, and outbound host disclosures remain accurate
- [ ] Security, permissions, `ITSAppUsesNonExemptEncryption`, and no hardcoded `DEVELOPMENT_TEAM` verified
- [ ] Disclaimers, required URLs (including `/terms`), and Scheme 1 naming remain accurate
<!-- platenic-commercial-legal-checklist:end -->
