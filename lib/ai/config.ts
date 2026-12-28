/**
 * Feature flags and model-provider settings for the AI features. Pure (reads a plain env object),
 * so the rules below are unit-tested.
 *
 * Every flag is OFF unless its environment variable is exactly "on". Turning a flag on is a
 * deliberate deploy-time decision; with all flags off the website behaves exactly as before.
 * One exception: the support assistant (deterministic, no model calls) is on by default in Vercel
 * *preview* deployments so it can be tried before launch; AI_SUPPORT_ASSISTANT=off turns that off.
 * Production never gets it without AI_SUPPORT_ASSISTANT=on.
 *
 * Licensing rule (checked in code, not just documented):
 * NVIDIA's hosted API at build.nvidia.com (integrate.api.nvidia.com) is a trial/developer service.
 * NVIDIA's terms allow it for development, testing and evaluation only; production use needs an
 * NVIDIA AI Enterprise license (see docs/ai/nvidia-evaluation.md). So on a Vercel *production*
 * deployment the trial endpoint is refused unless the owner has recorded a production license by
 * setting AI_PRODUCTION_LICENSE=confirmed. Any other OpenAI-compatible provider the owner has a
 * paid, commercial agreement with can be configured the same way.
 */
export type Env = Record<string, string | undefined>;

export type AiFlags = {
  /** Website support assistant (grounded answers from our own pages). */
  supportAssistant: boolean;
  /** Let the support assistant rephrase grounded answers with an LLM (needs a usable provider). */
  supportLlm: boolean;
  /** Review-only catalog draft generator (script, never publishes). */
  catalogDrafts: boolean;
  /** SEO audit assistant (script; AI recommendations need a usable provider). */
  seoAssistant: boolean;
};

const on = (v: string | undefined) => v === "on";

export function readAiFlags(env: Env): AiFlags {
  const supportAssistant =
    on(env.AI_SUPPORT_ASSISTANT) || (env.VERCEL_ENV === "preview" && env.AI_SUPPORT_ASSISTANT !== "off");
  return {
    supportAssistant,
    supportLlm: supportAssistant && on(env.AI_SUPPORT_LLM),
    catalogDrafts: on(env.AI_CATALOG_DRAFTS),
    seoAssistant: on(env.AI_SEO_ASSISTANT),
  };
}

export const NVIDIA_TRIAL_BASE_URL = "https://integrate.api.nvidia.com/v1";
/** Default text model; confirm the exact id on the model's build.nvidia.com page before use. */
export const DEFAULT_NVIDIA_MODEL = "nvidia/nemotron-3-nano-30b-a3b";

export type LlmConfig =
  | { usable: true; baseUrl: string; model: string; apiKey: string; trialEndpoint: boolean }
  | { usable: false; reason: string };

export function isNvidiaTrialEndpoint(baseUrl: string): boolean {
  try {
    return new URL(baseUrl).hostname === "integrate.api.nvidia.com";
  } catch {
    return false;
  }
}

/** Provider settings, or why no LLM may be called in this environment. Secrets are server-side only. */
export function readLlmConfig(env: Env): LlmConfig {
  const apiKey = env.AI_API_KEY ?? env.NVIDIA_API_KEY;
  if (!apiKey) return { usable: false, reason: "No AI_API_KEY / NVIDIA_API_KEY set." };
  const baseUrl = (env.AI_BASE_URL ?? NVIDIA_TRIAL_BASE_URL).replace(/\/+$/, "");
  let url: URL;
  try {
    url = new URL(baseUrl);
  } catch {
    return { usable: false, reason: "AI_BASE_URL is not a valid URL." };
  }
  if (url.protocol !== "https:") return { usable: false, reason: "AI_BASE_URL must use https." };
  const trialEndpoint = isNvidiaTrialEndpoint(baseUrl);
  const production = env.DEPLOY_ENV === "production" || env.VERCEL_ENV === "production";
  if (production && trialEndpoint && env.AI_PRODUCTION_LICENSE !== "confirmed") {
    return {
      usable: false,
      reason: "The build.nvidia.com trial API is for development and evaluation only; production needs an NVIDIA AI Enterprise license.",
    };
  }
  if (production && !trialEndpoint && env.AI_PRODUCTION_LICENSE !== "confirmed") {
    return { usable: false, reason: "Set AI_PRODUCTION_LICENSE=confirmed only after confirming the provider's commercial terms." };
  }
  return { usable: true, baseUrl, model: env.AI_MODEL ?? DEFAULT_NVIDIA_MODEL, apiKey, trialEndpoint };
}
