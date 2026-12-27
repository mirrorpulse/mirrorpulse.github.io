# MirrorPulse

**Mirror files in rhythm — one pulse at a time**

[MirrorPulse](https://mirrorpulse.github.io/) is the public home of the Windows sync app, Adapter SDK and CfSharp.

The site is a deliberately independent React application. Generated project documentation lives
under `content/<project>/` and is copied into the matching URL during the Pages build. The main site
does not import generated documentation source, so either side can evolve and roll back on its own.

## Local development

Use Git and Node.js 22 with npm on Windows, Linux or macOS. The deployment workflow runs on Linux.

```powershell
git clone https://github.com/mirrorpulse/mirrorpulse.github.io.git site
cd site
npm ci
npm run dev
```

Build the static site with `npm run build`. Run `npm run lint` before submitting. Edit help in [MirrorPulse](https://github.com/mirrorpulse/MirrorPulse) and tutorials in [CfSharp](https://github.com/mirrorpulse/cfsharp) and the [Adapter SDK](https://github.com/mirrorpulse/adapter-sdk). Their workflows replace generated bundles.

[Contribute](https://github.com/mirrorpulse/.github/blob/main/CONTRIBUTING.md) · [Support](https://github.com/mirrorpulse/mirrorpulse.github.io/issues) · [Security](https://github.com/mirrorpulse/MirrorPulse/security/advisories/new)

Site source is licensed under [Apache 2.0](LICENSE). Generated documentation
and third-party assets retain their original licenses. Trademark rights remain
with their owners.

## Deployment

`.github/workflows/pages.yml` builds the React site, copies the generated documentation to
`dist/mp/`, `dist/cfsharp/` and `dist/adapter/`, verifies all three bundles, and deploys the static output to GitHub Pages.

Run `npm run build`, `npm run verify:bundle`, `node scripts/check-links.mjs` and
`node scripts/test-bundles.mjs` in that order. Build again before repeating the
copy step. Each documentation commit must touch one content root only. Use the
source project's workflow to regenerate the complete directory. Inspect Pages
after each publication, including the public manifest and older deep links.

For incident recovery start from the latest main, select a verified ancestor
and restore only the affected directory with `git restore --source=<sha> --staged --worktree -- content/mp`.
Check the staged paths, compare the other two tree IDs, run the checks above and
use the subject `Restore mp from <sha>` with the full 40-character revision.
Substitute the appropriate project key for the other documentation sites.
Use a normal push and repeat against fresh main on a race. Check the public
manifest and sample files again before resuming the producer.
