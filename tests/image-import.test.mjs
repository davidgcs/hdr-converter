import assert from "node:assert/strict";
import test from "node:test";
import { hasImageDrag, readImportImages } from "../src/image-import.js";

test("the drag hint accepts image files and browsers that hide the file type", () => {
  for (const transfer of [
    { items: [{ kind: "file", type: "image/png" }] },
    { items: [{ kind: "file", type: "" }] },
    { items: [], types: ["Files"] }
  ]) {
    assert.equal(hasImageDrag(transfer), true);
  }
  assert.equal(hasImageDrag({ items: [{ kind: "file", type: "text/plain" }], types: ["Files"] }), false);
  assert.equal(hasImageDrag({ items: [{ kind: "string", type: "text/uri-list" }] }), false);
});

test("imports every image once, preserving order and ignoring nonimages and empty files", () => {
  const png = new File(["first"], "screenshot.png", { type: "image/png" });
  const heic = new File(["second"], "photo.HEIC", { type: "application/octet-stream" });
  const text = new File(["text"], "notes.txt", { type: "text/plain" });
  const empty = new File([], "empty.png", { type: "image/png" });
  assert.deepEqual(readImportImages({
    files: [png, text, heic, empty],
    items: [{ kind: "file", getAsFile: () => png }]
  }), [png, heic]);
});

test("reads clipboard file items when the clipboard files list is empty", () => {
  const image = new File(["pixels"], "image.png", { type: "image/png" });
  assert.deepEqual(readImportImages({
    files: [],
    items: [
      { kind: "string", type: "text/html" },
      { kind: "file", getAsFile: () => null },
      { kind: "file", getAsFile: () => image }
    ]
  }), [image]);
  assert.deepEqual(readImportImages({ types: ["text/plain"] }), []);
});
