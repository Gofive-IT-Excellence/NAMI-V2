# Single design and prompt editing

The frontend uses POST `/webhook/business-card-ai-v84` and GET `/webhook/business-card-ai-v84-result?jobId=...`.

The workflow creates one front/back artwork pair and one premium mockup. `userPrompt` is applied to the supplied complete card images. Prompt edits use the currently selected design; a fresh generation uses the editor cards. Every completed response contains exactly one entry in `designs`.

The exported workflow intentionally contains a placeholder in **Magnific Config V14**. Configure the existing Magnific key within n8n before testing or publishing. Never add a live key to GitHub or the static frontend. The previous V83 workflow and endpoints can remain available for older clients during rollout.
