const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const duplicateProductCanonicalSlugs: Record<string, string> = {
  "elie-saab-girl-of-now-shine-women": "elie-saab-girl-of-now-shine",
  "penhaligons-the-coveted-duchess-rose-women": "penhaligons-duchess-rose",
  "jean-paul-gaultier-so-scandal": "jean-paul-gaultier-so-scandal-edp",
};

export function canonicalProductSlug(slug: string): string {
  return duplicateProductCanonicalSlugs[slug] ?? slug;
}

export function isCanonicalProductSlug(slug: string): boolean {
  return !Object.hasOwn(duplicateProductCanonicalSlugs, slug);
}

export function removeStoreSuffix(title: string, storeName: string): string {
  const suffix = new RegExp(
    `\\s*(?:\\||—|-)\\s*${escapeRegExp(storeName)}\\s*$`,
    "i",
  );

  return title.trim().replace(suffix, "").trim();
}
