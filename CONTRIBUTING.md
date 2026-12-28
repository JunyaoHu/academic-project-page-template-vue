# Contributing

For bugs, include the browser, viewport, URL path, expected and observed behavior, and a minimal non-confidential example. Keep private papers and tokens out of issues, screenshots and Playwright traces.

For a change, create a topic branch. Use Node 22.12+, npm ci and npx playwright install chromium. Run npm run verify. Test both the gallery and a separate paper manifest using PAPER_FILE. Include the command results, relevant mobile and desktop screenshots and any untested cases.

For new widgets, supply an accessible name, keyboard controls, touch behavior, reduced motion and a dark appearance. Pause media on deactivation. Register the widget and its assets in the manifest loader, document its input contract and add a failure case and a browser assertion. Check the output under a repository subpath. Use only redistributable fixtures and document provenance.

Keep pull requests focused. Do not include generated builds, private source files or unrelated lockfile changes. Maintainers should inspect the Pages artifact before merging to main.
