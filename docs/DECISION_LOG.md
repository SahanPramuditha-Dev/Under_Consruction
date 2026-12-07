# Decision log

Decisions are based on the supplied master requirements and inspected current code. New evidence may supersede them through a dated entry.

| ID | Date | Decision | Rationale / consequence |
| --- | --- | --- | --- |
| DEC-001 | 2026-12-02 | `MASTER_SPECIFICATION.md` is normative; older prompts, changelog snapshots, and audit reports are historical evidence. | Prevents incompatible feature prompts and stale validation counts from competing. |
| DEC-002 | 2026-12-02 | Preserve the static vanilla ESM page, Three.js renderer, model assets, current settings/contact integrations, and Cloudflare services. | The ask is controlled reconciliation, not replacement. |
| DEC-003 | 2026-12-02 | Keep one renderer and one managed scene frame loop; keep `main.js` as the composition root. | Avoids competing animation loops and unnecessary architecture/framework changes. |
| DEC-004 | 2026-12-02 | Treat live time, simulated time, animation elapsed time, construction elapsed time, and UI transitions as separate domains. | Prevents mode changes or manual time selection from fast-forwarding unrelated state. |
| DEC-005 | 2026-12-02 | Time-lapse retains provider weather when available; the clock and weather freshness are labeled independently. | Matches current implementation and earlier confirmed requirements; no synthetic weather is presented as live. |
| DEC-006 | 2026-12-02 | Use the new target activity schedule with preparation and midday reduced activity; current simpler schedule is a gap, not an alternative requirement. | The current master specification takes precedence over earlier schedule-only wording. |
| DEC-007 | 2026-12-02 | Resolve environmental visual targets centrally and give each shared Three.js property one writer. | Current shadow eligibility has competing writers; weather/lighting must remain coherent. |
| DEC-008 | 2026-12-02 | Keep actual website milestones independent from all simulated construction state and reset operations. | `developmentStatus` is the source of truth; no fake percentage or animation-driven advancement. |
| DEC-009 | 2026-12-02 | Cloudflare native Email Sending and Turnstile remain separate from static Pages; do not deploy or send real mail during this reconciliation. | External resources are already configured by the owner; production variables are incomplete and real delivery was not authorized. |
| DEC-010 | 2026-12-02 | Existing `WindSystem` empty-target finding is stale and closed. | Source inspection shows populated instanced tree/trunk/grass and pennant targets. |
| DEC-011 | 2026-12-02 | Do not run a build as part of this documentation-only phase because the generated `dist/` output is tracked and already has user changes. | Preserve worktree. The preceding implementation task already regenerated and validated the output. |
| DEC-012 | 2026-12-07 | Open on the settled live framing scene; make Planning → Foundation → Framing an optional replay gated by the same schedule and weather eligibility as site work. | Keeps the first impression honest and ensures workers, equipment, and staged construction never imply conflicting conditions. Replay pauses in place during restrictions and can resume or skip to framing. |
