import assert from "node:assert/strict";
import test from "node:test";

import { createImagePreview } from "./imagePreview.js";

test("creates a local preview URL for an image file", () => {
  const file = { type: "image/png" };
  const preview = createImagePreview(file, {
    createObjectURL: () => "blob:local-preview",
  });

  assert.equal(preview, "blob:local-preview");
});

test("rejects non-image files", () => {
  assert.throws(
    () =>
      createImagePreview(
        { type: "text/plain" },
        { createObjectURL: () => "blob:invalid" },
      ),
    /请选择图片文件/,
  );
});
