# Local release checklist

- Use npm ci with the lockfile. Run npm run verify, then test the synthetic fixture with PAPER_FILE=skills/academic-project-page/references/example.json in an isolated copy.
- Run npm run showcase and npm run preview:showcase. Check /readme/, /#examples and both case URLs on a fresh load. Change an outfit and an emotion before following each link. Check the subtitle and source notes.
- Run node scripts/check-showcase.mjs against the local preview and a repository subpath. Test media on a server with byte range support. Check the fallback for unsupported WebGL and verify the keyboard focus and reduced motion settings.
- Check rendered heading hierarchy, long names, byline order, alt text and social metadata. Compare the publisher record with the figure source. Test QR or external links independently.
- Review [NOTICES](../NOTICES.md), pending authorizations and distribution terms for both source and builds. Do not treat a passing test run as clearance to publish.
- Keep the ordinary dist and optional dist-showcase separate. Review any changes to deployment destinations explicitly before release.
