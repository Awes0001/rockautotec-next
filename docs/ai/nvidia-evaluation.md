# AI features: NVIDIA evaluation and what is built

Checked December 10, 2026. Re-check NVIDIA's terms before any production use; they change.

## What NVIDIA offers, and the licensing catch

| Need | NVIDIA option | License / cost for production |
| --- | --- | --- |
| Catalog content | [Retail Catalog Enrichment blueprint](https://build.nvidia.com/nvidia/retail-catalog-enrichment): Nemotron Nano Omni (image analysis), Nemotron 3 Nano 30B-A3B (text), FLUX.1-Kontext-dev (images), TRELLIS (3D) | Blueprint code Apache 2.0. Built around **product photos**; FLUX.1-Kontext-dev is **non-commercial** (commercial terms only from Black Forest Labs). |
| Support chat | [Enterprise RAG blueprint](https://build.nvidia.com/nvidia/build-an-enterprise-rag-pipeline): Nemotron LLM + Nemotron embedding/reranking NIMs | Blueprint Apache 2.0; models under the NVIDIA Nemotron Open Model License / Llama community licenses. Running it needs GPUs (Docker/Kubernetes), not Vercel. |
| SEO help | Any Nemotron text model through the hosted API | Same as below. |
| Hosted API (`integrate.api.nvidia.com`) | Free developer access, about 40 requests per minute | **Development, testing and evaluation only.** NVIDIA: "Using NIM in production requires an NVIDIA AI Enterprise license" ([NIM FAQ](https://forums.developer.nvidia.com/t/nvidia-nim-faq/300317), [General FAQ](https://docs.api.nvidia.com/nim/docs/product)). AI Enterprise has a 90-day free evaluation, then a paid subscription. |

Open Nemotron *weights* may be used commercially under the Nemotron Open Model License, but only when we
host them ourselves (GPU servers) or through a paid provider that hosts them. There is no free, legal
way to serve NVIDIA models to website visitors in production.

## What is built (all behind flags; production unchanged until the owner turns a flag on)

| Feature | How it works | Cost | Flag |
| --- | --- | --- | --- |
| Support assistant (`/api/assistant`, `components/support-assistant.tsx`) | Deterministic retrieval over our own published pages (`lib/support/`). Fitment, price, stock and delivery questions get fixed, reviewed replies and a quote/call button; never a figure or a fitment promise. Optional LLM rewording only with a licensed provider, checked by `lib/ai/guardrails.ts`, falls back on any doubt. | $0 | `AI_SUPPORT_ASSISTANT=on` (production). On by default in Vercel previews; `AI_SUPPORT_LLM=on` for rewording. |
| SEO assistant (`scripts/seo-audit.mts`) | Crawls the sitemap and checks status, canonical, robots, title, description, H1, JSON-LD, thin pages, duplicates, near-duplicates, orphans, broken links; optional Search Console CSV for striking-distance queries; optional AI title/description drafts. | $0 (AI drafts need a key) | `AI_SEO_ASSISTANT=on` for `--ai` |
| Catalog assistant (`scripts/catalog-drafts.mts`) | Review-only drafts for owner-confirmed brand lines from verified facts; duplicate check; optional AI rewording with guardrails. | $0 (AI needs a key) | `AI_CATALOG_DRAFTS=on` for `--ai` |

### Licensing guard in code

`lib/ai/config.ts` refuses the NVIDIA trial endpoint on a Vercel production deployment unless
`AI_PRODUCTION_LICENSE=confirmed` is set, and requires the same confirmation for any other provider.
Set it only after a production license or a paid provider agreement is in place.

### Environment variables (server-side only; never `NEXT_PUBLIC_`)

- `NVIDIA_API_KEY` (or `AI_API_KEY`): key from build.nvidia.com → API Keys. For local or preview evaluation.
- `AI_BASE_URL`: default `https://integrate.api.nvidia.com/v1` (OpenAI-compatible).
- `AI_MODEL`: default `nvidia/nemotron-3-nano-30b-a3b`. Confirm the exact id on the model's page.
- `AI_PRODUCTION_LICENSE=confirmed`: only with a production license.

### Running the tools

```
node scripts/seo-audit.mts https://www.rockautotec.com            # audit only
node scripts/seo-audit.mts http://localhost:3000 --gsc queries.csv  # with Search Console export
AI_SEO_ASSISTANT=on NVIDIA_API_KEY=... node scripts/seo-audit.mts http://localhost:3000 --ai
node scripts/catalog-drafts.mts                                    # drafts to reports/
```

Reports go to `reports/` (not committed). Nothing is published automatically.

## Why catalog enrichment is limited today

The duplicate check on the 23 owner-confirmed lines flags all 253 pairs of template drafts as
near-duplicates (53–82% shared wording). Useful, non-duplicate product content needs supplier data we do not have yet: part numbers,
vehicle applications, specifications and warranty terms per line. With a supplier feed, the catalog
assistant can draft from that data; without it, more product pages would be thin duplicates.
