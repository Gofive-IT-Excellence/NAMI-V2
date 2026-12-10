# Single design and prompt editing

The frontend uses POST `/webhook/business-card-ai-v84` and GET `/webhook/business-card-ai-v84-result?jobId=...`.

The workflow creates one front/back artwork pair and one premium mockup. `userPrompt` is applied to the supplied complete card images. Prompt edits use the currently selected design; a fresh generation uses the editor cards. Every completed response contains exactly one entry in `designs`.

The exported workflow intentionally contains a placeholder in **Magnific Config V14**. Configure the existing Magnific key within n8n before testing or publishing. Never add a live key to GitHub or the static frontend. The previous V83 workflow and endpoints can remain available for older clients during rollout.

Prompt policy `v88-single-side-full-bleed` builds the front/back edit requests in **Prepare Step2 Raster V14**. Explicit edits override preservation of the affected content; unchanged parts are preserved. Thai/English requests to remove a photo background receive silhouette/compositing guidance, including keeping the card background and removing the rectangular photo panel. The mockup uses only the final generated artwork pair.

Image readiness: the three result requests poll the same task at 10-second intervals, stopping on a terminal result or after 30 responses. Download expressions select a valid completed image from the result items and throw a readable error when no URL exists. Result/download nodes execute once to avoid multiplying requests when polling returns several items. Run `node n8n/tests/image-readiness.cjs` from the repository root to check pending, completed, failed and exhausted cases.

Gray portrait removal also accepts short prompts such as `ลบพื้นหลังสีเทา` and `เอาพื้นสีเทาออก`. A targeted removal request uses only the current side as its image reference to avoid borrowing decorations from the opposite side, and explicitly requests localized inpainting. Negated requests and explicit card-background edits do not enter this portrait-removal branch.

Artwork isolation: front/back generation and edit requests each receive only their own side image. Each result must be one flat card surface filling all four image edges; inset scenes, presentation frames and split tiles are excluded. Mockup generation remains a separate downstream request using the completed artwork pair. Run `node n8n/tests/full-bleed-artwork.cjs` to verify this contract for generation and edits.

## Template Mockup only

`template-mockup.json` mirrors the separate published workflow `ukzYtpoBAAGW64oz`.
POST `/webhook/business-card-template-mockup-v1` accepts `jobId`, `frontPreviewImage`, and `backPreviewImage`. Poll GET `/webhook/business-card-template-mockup-v1-result?jobId=...` for `designs[0].mockupImage`.
The ten inherited artwork-generation nodes are disabled passthroughs. The aggregate node sends the supplied card PNGs directly to the Mockup model. The browser always retains its original front/back PNGs; only the returned Mockup is displayed alongside them. Credentials remain configured in n8n and are not shipped to the browser.


2026-12-10 editable Magnific flow: `safe-background-v1` now requests separate light-front and navy-back flat graphic surfaces using blank per-side references; no customer text or hex labels are included in these model prompts. The browser preserves original editable text/asset geometry with `assets/editable-magnific.js`, normalizes the rear to navy, then requests a matched Mockup from the final rasters. A failed photographic Mockup falls back to a clearly flat two-side preview without discarding the editable cards. The OpenAI art-director draft is superseded and remains unpublished.
