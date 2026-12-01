# GitHub Repository Cleanup Plan

This document records the non-destructive review of the current ZeroFluxAI repositories.

## Repositories to retain

| Repository | Decision | Reason |
|---|---|---|
| TaleemAI | Keep active | Core AI / machine-learning project. |
| DualSync | Keep active | Explicitly requested to retain. Repository is currently empty. |
| Portfolio | Keep active | Hosts the GitHub Pages portfolio at https://zerofluxai.github.io/Portfolio/. Archiving it would disrupt the portfolio's deployment. |

## Repositories marked for archival review

The owner previously requested that repositories other than TaleemAI and DualSync be archived. Portfolio is treated as an operational exception while it serves the public portfolio website.

| Repository | Root-level inspection | Proposed action |
|---|---|---|
| Portfolio-Pro | README.txt, index.html, script.js, style.css | Archive after comparing any unique content with the active Portfolio site. |
| EventEase-Blazor-App | Blazor app structure including Components, Pages, Models, Services, Program.cs, and project file | Archive if no longer maintained; preserve its history. |
| UserManagementApi | ASP.NET API structure including Controllers, Middleware, Models, Program.cs, and project file | Archive if no longer maintained; preserve its history. |
| InventoryHub | README plus backend and frontend directories | Archive if no longer maintained; preserve its history. |
| SafeVault-Security-Enhancements | ASP.NET project structure including Controllers, DTOs, Data, Middleware, Services, src, and tests | Archive only after confirming this is not the active SafeVault project the owner still wants to develop. |

## Safety and scope

- No repository has been deleted or archived by this plan.
- Root-level inspection confirms that several candidates contain source-code structures; it does not establish build status, test status, deployment status, or whether the owner still uses them.
- Archiving preserves repository contents and history but makes the repository read-only.
- Do not archive the active Portfolio repository while it is the GitHub Pages source.
- Do not delete repositories as part of this cleanup.

## Next administrative step

The connected GitHub actions currently available to this workflow do not expose repository creation or repository archival. The profile README draft is stored at `PROFILE_README.md` in the Portfolio repository. To activate it as the GitHub profile README, create a public repository named exactly `ZeroFluxAI` and place its contents in the root `README.md`.
