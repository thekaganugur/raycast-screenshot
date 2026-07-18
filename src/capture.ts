type CaptureTarget = "area" | "window" | "screen";
type Result = "clipboard" | "save";
type ScreenshotFormat = "png" | "jpg";

const targetArguments: Record<CaptureTarget, string[]> = {
  area: ["-i", "-s"],
  window: ["-i", "-w"],
  screen: [],
};

function screencaptureArguments(
  target: CaptureTarget,
  result: Result,
  file?: string,
  format: ScreenshotFormat = "png",
): string[] {
  if (result === "clipboard") {
    return [...targetArguments[target], "-c"];
  }

  if (!file) {
    throw new Error("A file is required when saving a screenshot");
  }

  return [...targetArguments[target], "-t", format, file];
}

export type { CaptureTarget, Result, ScreenshotFormat };
export { screencaptureArguments };
