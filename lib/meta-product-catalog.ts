export type MetaCatalogProduct = {
  id: string;
  title: string;
  description: string;
  price: string;
  salePrice?: string;
  linkPath: string;
  imageUrl: string;
};

function toHttpsUrl(value: string, baseUrl: string): string | null {
  try {
    const base = new URL(baseUrl);
    base.protocol = "https:";
    const url = new URL(value, base);

    if (url.protocol === "http:") url.protocol = "https:";
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export function escapeXml(value: string): string {
  return value
    .replace(/[^\u0009\u000a\u000d\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function tag(name: string, value: string): string {
  return `<g:${name}>${escapeXml(value)}</g:${name}>`;
}

export function buildMetaProductCatalogXml(
  products: MetaCatalogProduct[],
  siteUrl: string,
): string {
  const normalizedSiteUrl = toHttpsUrl("/", siteUrl);
  if (!normalizedSiteUrl) throw new Error("Invalid catalog site URL");

  const productItems = products.flatMap((product) => {
    const link = toHttpsUrl(product.linkPath, normalizedSiteUrl);
    const imageLink = toHttpsUrl(product.imageUrl, normalizedSiteUrl);
    if (!link || !imageLink) return [];

    const tags = [
      tag("id", product.id),
      tag("title", product.title),
      tag("description", product.description),
      tag("availability", "in stock"),
      tag("condition", "new"),
      tag("price", `${product.price} EGP`),
      tag("link", link),
      tag("image_link", imageLink),
      tag("brand", "Wasama Perfume"),
    ];

    if (product.salePrice) tags.push(tag("sale_price", `${product.salePrice} EGP`));
    return [`<item>${tags.join("")}</item>`];
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">',
    "<channel>",
    "<title>Wasama Perfume Product Catalog</title>",
    `<link>${escapeXml(normalizedSiteUrl)}</link>`,
    "<description>Active products from Wasama Perfume</description>",
    ...productItems,
    "</channel>",
    "</rss>",
  ].join("");
}
