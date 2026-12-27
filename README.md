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

Build the static site with `npm run build`. Run `npm run lint` before submitting. Edit tutorials in [CfSharp](https://github.com/mirrorpulse/cfsharp) and the [Adapter SDK](https://github.com/mirrorpulse/adapter-sdk). Their workflows replace generated bundles.

[Contribute](https://github.com/mirrorpulse/.github/blob/main/CONTRIBUTING.md) · [Support](https://github.com/mirrorpulse/mirrorpulse.github.io/issues) · [Security](https://github.com/mirrorpulse/MirrorPulse/security/advisories/new)

Site source is licensed under [Apache 2.0](LICENSE). Generated documentation
and third-party assets retain their original licenses. Trademark rights remain
with their owners.

## Deployment

`.github/workflows/pages.yml` builds the React site, copies the generated documentation to
`dist/cfsharp/` and `dist/adapter/`, verifies both bundles, and deploys the static output to GitHub Pages.
