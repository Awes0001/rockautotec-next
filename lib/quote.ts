export const QUOTE_SECTION_ID = "check-availability";
export const BUSINESS_PHONE_DISPLAY = "1-844-408-3004";
export const BUSINESS_PHONE_TEL = "tel:+18444083004";
export const BUSINESS_SMS_HREF = "sms:+18444083004";

export function quotePartValue(name: string, sku?: string): string {
  const trimmedName = name.trim();
  const trimmedSku = sku?.trim() ?? "";
  if (trimmedName && trimmedSku) return `${trimmedName} (SKU: ${trimmedSku})`;
  return trimmedName || trimmedSku;
}

export function quoteHref(options: {
  name: string;
  sku?: string;
  year?: string;
  make?: string;
  model?: string;
}): string {
  const params = new URLSearchParams();
  if (options.name.trim()) params.set("part", options.name.trim());
  if (options.sku?.trim()) params.set("sku", options.sku.trim());
  if (options.year?.trim()) params.set("year", options.year.trim());
  if (options.make?.trim()) params.set("make", options.make.trim());
  if (options.model?.trim()) params.set("model", options.model.trim());
  const query = params.toString();
  return query ? `/?${query}#${QUOTE_SECTION_ID}` : `/#${QUOTE_SECTION_ID}`;
}
