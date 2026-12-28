import assert from "node:assert/strict";
import test from "node:test";
import { buildMetaProductCatalogXml } from "../lib/meta-product-catalog.ts";

test("builds escaped RSS items with HTTPS links and conditional sale price", () => {
  const xml = buildMetaProductCatalogXml(
    [
      {
        id: "perfume-1",
        title: 'Rose & "Amber"',
        description: "Soft <rose> & oud's warmth",
        price: "1200.00",
        salePrice: "1500.00",
        linkPath: "/products/rose-amber?ref=feed&lang=ar",
        imageUrl: "http://res.cloudinary.com/wasama/image/upload/rose.jpg?x=1&y=2",
      },
      {
        id: "perfume-2",
        title: "Citrus",
        description: "Fresh citrus",
        price: "500.00",
        linkPath: "/products/citrus",
        imageUrl: "/images/citrus.jpg",
      },
    ],
    "http://wasamaperfume-eg.store/",
  );

  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(xml, /<g:title>Rose &amp; &quot;Amber&quot;<\/g:title>/);
  assert.match(xml, /<g:description>Soft &lt;rose&gt; &amp; oud&apos;s warmth<\/g:description>/);
  assert.match(xml, /<g:price>1200\.00 EGP<\/g:price>/);
  assert.match(xml, /<g:sale_price>1500\.00 EGP<\/g:sale_price>/);
  assert.match(xml, /<g:availability>in stock<\/g:availability>/);
  assert.match(xml, /<g:condition>new<\/g:condition>/);
  assert.match(xml, /<g:link>https:\/\/wasamaperfume-eg\.store\/products\/rose-amber\?ref=feed&amp;lang=ar<\/g:link>/);
  assert.match(xml, /<g:image_link>https:\/\/res\.cloudinary\.com\/wasama\/image\/upload\/rose\.jpg\?x=1&amp;y=2<\/g:image_link>/);
  assert.match(xml, /<g:image_link>https:\/\/wasamaperfume-eg\.store\/images\/citrus\.jpg<\/g:image_link>/);
});

test("omits sale price unless it is higher than the current price", () => {
  const xml = buildMetaProductCatalogXml(
    [{
      id: "perfume-1",
      title: "Perfume",
      description: "Description",
      price: "1200.00",
      linkPath: "/products/perfume",
      imageUrl: "/images/perfume.jpg",
    }],
    "https://wasamaperfume-eg.store",
  );

  assert.doesNotMatch(xml, /<g:sale_price>/);
});
