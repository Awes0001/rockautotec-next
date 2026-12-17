// Image-to-product rules. Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { PART_TYPE_PHOTOS, isImageUrl, photosFirst, uniqueImages } from "../lib/part-images.ts";
import { HERO_IMAGES, MAKE_LOGO_CREDITS, PART_PHOTO_CREDITS, VEHICLE_PHOTO_CREDITS } from "../lib/image-credits.ts";

const publicFile = (url: string) => new URL(`../public${url}`, import.meta.url);

test("every part photo is assigned to exactly one part type and exists on disk", () => {
  const photos = Object.values(PART_TYPE_PHOTOS).filter((p): p is string => p !== null);
  assert.equal(new Set(photos).size, photos.length, "a photo is reused for more than one part type");
  for (const p of photos) assert.ok(existsSync(publicFile(p)), `missing file ${p}`);
});

test("product photos never use general workshop/category images", () => {
  for (const p of Object.values(PART_TYPE_PHOTOS)) {
    if (p) assert.ok(p.startsWith("/images/parts/"), `${p} is not a part photo`);
  }
});

test("every credited image has an allowed license (no NC/ND), a source, and exists on disk", () => {
  const allowed = /^(CC0|Public domain|Unsplash License|Pexels License|CC BY(-SA)? [0-9.]+( [a-z]{2})?)$/;
  for (const c of [...HERO_IMAGES, ...PART_PHOTO_CREDITS, ...MAKE_LOGO_CREDITS, ...VEHICLE_PHOTO_CREDITS]) {
    assert.match(c.license, allowed, `${c.file}: ${c.license}`);
    assert.match(c.source, /^https:\/\/(commons\.wikimedia\.org|www\.flickr\.com|unsplash\.com|www\.pexels\.com)\//, c.file);
    assert.ok(c.author.length > 0, c.file);
    assert.ok(existsSync(publicFile(c.file)), `missing file ${c.file}`);
  }
  const used = new Set(Object.values(PART_TYPE_PHOTOS));
  for (const c of PART_PHOTO_CREDITS) assert.ok(used.has(c.file), `${c.file} is credited but not used`);
});

test("uniqueImages shows each photo at most once per grid", () => {
  const items = [{ images: ["/a.webp"] }, { images: ["/b.webp"] }, { images: ["/a.webp"] }, { images: ["placeholder-1"] }];
  const out = uniqueImages(items).map((i) => i.images[0]);
  assert.deepEqual(out, ["/a.webp", "/b.webp", "placeholder-1", "placeholder-1"]);
  assert.equal(isImageUrl("placeholder-1"), false);
});

test("photosFirst is stable and puts photographed listings first", () => {
  const items = [{ id: 1, images: ["placeholder-1"] }, { id: 2, images: ["/x.webp"] }, { id: 3, images: ["placeholder-1"] }, { id: 4, images: ["/y.webp"] }];
  assert.deepEqual(photosFirst(items).map((i) => i.id), [2, 4, 1, 3]);
});

test("every vehicle make in the photo carousel has a credited photo", async () => {
  const { VEHICLE_MAKES } = await import("../lib/home-content.ts");
  const credited = new Set(VEHICLE_PHOTO_CREDITS.map((c) => c.file));
  for (const m of VEHICLE_MAKES) {
    const file = `/images/vehicles/${m.slug}.webp`;
    assert.ok(existsSync(publicFile(file)), `missing ${file}`);
    assert.ok(credited.has(file), `${file} has no credit`);
  }
});
