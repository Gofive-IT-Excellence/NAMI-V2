> Superseded: customer selected Magnific on 2026-12-10. Do not enable this OpenAI draft. Production b9c5333 uses the existing Magnific Seedream workflow for full front/back artwork and mockup. Live smoke job job-1796885487412-2v5kkpns returned done in about 122 seconds. Outputs are raster artwork; editable typography and strict flat-back quality are not guaranteed.

# AI layout planner (draft, not connected to production UI)

Workflow: https://n8n.tks.co.th/workflow/Tttb6qSOC2qxQi0j
Name: [OE] NAMI — AI Layout Art Director
Webhook: POST business-card-layout-v1

The new workflow asks a language model to author both sides' geometry, typography,
colors and decorations as a JSON plan. Text and uploaded asset URLs are bound by
`assets/layout-plan.js`, never accepted as model-generated copy or images.

Current blocker: the only credential selectable in this Personal workflow,
`OpenAi account 26`, returned HTTP 401 (incorrect API key). The llm-gateway
credential listed in OE could not be loaded, and other OE credentials are not
selectable here. No credential values were changed. The draft was unpublished
after the failed simulated request. The existing website remains on the clean
reference layout, not falsely labeled as model-authored layout.

To finish:
1. Connect a valid dedicated OpenAI-compatible credential to AI Art Director.
2. Run two contrasting simulated briefs and inspect returned plans.
3. Add `/api/nami/business-card-layout-v1` to same-origin proxy config.
4. Render compiled layers with existing raster/export functions; preserve uploaded
   image aspect ratios and support baseline/alignment/multiline text.
5. Replace the fixed layout route only after integration and visual tests pass.
6. Keep validation failures explicit; retry once with validator feedback, never
   silently substitute the fixed design and call it AI design.

Validation test: `node tests/layout-plan.cjs`.
