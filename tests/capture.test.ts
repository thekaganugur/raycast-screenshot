import assert from "node:assert/strict";
import test from "node:test";

import { screencaptureArguments } from "../src/capture.js";

test("prepares an interactive area capture for the clipboard", () => {
  assert.deepEqual(screencaptureArguments("area", "clipboard"), ["-i", "-s", "-c"]);
});

test("prepares a window capture as a PNG file", () => {
  assert.deepEqual(screencaptureArguments("window", "save", "/Screenshots/example.png"), [
    "-i",
    "-w",
    "-t",
    "png",
    "/Screenshots/example.png",
  ]);
});
