/**
 * Replace {day} tokens in Sanity copy with the current webinar day-of-week.
 * Keeps editors free to write copy like "Claim Your Spot for {day}" in the CMS.
 */
export function withTokens(text: string, tokens: Record<string, string>): string {
  if (!text) return text
  return text.replace(/\{(\w+)\}/g, (match, key: string) => tokens[key] ?? match)
}
