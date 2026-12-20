/**
 * Vendored from developer-docs/lib/partner-surface.mjs. developer-docs is
 * authoritative; refresh this copy when that rule changes.
 *
 * Which API operations are for partners and portfolios only: the one rule the
 * spec build (scripts/build-specs.mjs, which splits each Tenanted release into a
 * public and a partner-gated half), the changelog (lib/changelog-links.ts) and
 * the tests all use, so they cannot drift apart.
 *
 * An operation is partner-only when its tag or any segment of its path names a
 * partner concept: portfolio, reseller, partner or white-label (in any of its
 * spellings: whitelabel, white_label, whiteLabel). The platform's tags alone are
 * not enough: "White-Label Hosts (Public)" is public to a partner's white-label
 * console, not to everyone, and a new partner feature may get a tag of its own.
 *
 * Descriptions are deliberately not read. Shared endpoints (organizations,
 * users, addresses, connections) mention partners and portfolios in their access
 * rules, and hiding them would take core endpoints out of the public reference.
 *
 * Plain JavaScript, so the Node build scripts and the TypeScript app share it.
 */

/** The partner concepts, as normalized words. */
export const PARTNER_TERMS = ["portfolio", "reseller", "partner", "white-label"];

const TERM = /(?:^|-)(?:portfolios?|resellers?|partners?|white-labels?)(?:-|$)/;

/** A name as lowercase words joined by hyphens: "whiteLabel", "White_Label",
 * "Portfolio Reseller" become "white-label", "white-label", "portfolio-reseller".
 * "whitelabel" gains its hyphen too. */
function normalize(name) {
  return String(name)
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase()
    .replace(/whitelabel/g, "white-label")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Whether one tag or path segment names a partner concept. */
export function namesPartnerConcept(name) {
  return TERM.test(normalize(name));
}

/**
 * Whether an operation is partner-only, from its path and tags.
 * @param {{ path: string, tags?: readonly string[] }} operation
 * @returns {boolean}
 */
export function isPartnerSurface({ path, tags = [] }) {
  return tags.some(namesPartnerConcept) || path.split("/").some((segment) => segment && namesPartnerConcept(segment));
}
