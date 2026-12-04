# business-card-studio
AI Business Card Designer

Template pairs follow the user's numbered artboard sheet: 01–02, 03–04,
05–06, 07–08, 09–10, 11–12, 22–23, 24–25, 26–27, 28–29, 30–31,
32–33, 34–35, 36–37, and 38–39. Brand sides and editable information
sides share a pair ID, and their reference numbers remain internal metadata.

After changing `assets/editable-templates.js`, `assets/template-editor.js`,
or `assets/template-editor.css`, run `python3 scripts/version-template-assets.py`
before deploying. It publishes content-named copies and updates the HTML so
browsers/CDNs cannot reuse an earlier template release. Check the pair manifest
with `node tests/template-pairs.cjs`.

AI artwork display normalizes enclosed card surfaces before image requests and
before displaying results. It removes surrounding presentation scenes and joins
paired preview tiles onto a continuous card canvas. Full-canvas images and portrait
panels are left unchanged. Mockup images do not enter this normalization path.
Run `node tests/artwork-normalizer.cjs` to check region detection.
