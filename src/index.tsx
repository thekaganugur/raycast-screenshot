import { join } from "node:path";

import {
  Action,
  ActionPanel,
  closeMainWindow,
  getPreferenceValues,
  Icon,
  List,
  openExtensionPreferences,
  showToast,
  Toast,
} from "@raycast/api";
import { execa } from "execa";

import { type CaptureTarget, type Result, type ScreenshotFormat, screencaptureArguments } from "./capture";

const screencapture = "/usr/sbin/screencapture";
const millisecondsWidth = 3;
const alternateResults: Record<Result, Result> = { clipboard: "save", save: "clipboard" };
const resultTitles: Record<Result, string> = {
  clipboard: "Copy Screenshot to Clipboard",
  save: "Save Screenshot",
};

interface Preferences {
  defaultResult: Result;
  format: ScreenshotFormat;
  saveFolder?: string;
}

const targets: Array<{ target: CaptureTarget; title: string; icon: Icon }> = [
  { target: "area", title: "Area", icon: Icon.Crop },
  { target: "window", title: "Window", icon: Icon.AppWindow },
  { target: "screen", title: "Whole Screen", icon: Icon.Monitor },
];

function screenshotFileName(format: ScreenshotFormat, now = new Date()): string {
  const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join("-");
  const time = [now.getHours(), now.getMinutes(), now.getSeconds()]
    .map((part) => String(part).padStart(2, "0"))
    .join(".");
  return `Screenshot ${date} at ${time}.${String(now.getMilliseconds()).padStart(millisecondsWidth, "0")}.${format}`;
}

async function takeScreenshot(target: CaptureTarget, result: Result, preferences: Preferences) {
  if (result === "save" && !preferences.saveFolder) {
    await showToast({
      style: Toast.Style.Animated,
      title: "Choose a Save Folder in preferences",
    });
    await openExtensionPreferences();
    return;
  }

  let file: string | undefined;
  if (result === "save" && preferences.saveFolder) {
    file = join(preferences.saveFolder, screenshotFileName(preferences.format));
  }

  await closeMainWindow();

  try {
    await execa(screencapture, screencaptureArguments(target, result, file, preferences.format));
  } catch (error) {
    let message = String(error);
    if (error instanceof Error) {
      const { message: errorMessage } = error;
      message = errorMessage;
    }
    await showToast({ style: Toast.Style.Failure, title: "Screenshot failed", message });
  }
}

function CaptureActions({ target, preferences }: { target: CaptureTarget; preferences: Preferences }) {
  const alternateResult = alternateResults[preferences.defaultResult];

  return (
    <ActionPanel>
      <Action
        title={resultTitles[preferences.defaultResult]}
        onAction={() => takeScreenshot(target, preferences.defaultResult, preferences)}
      />
      <Action
        title={resultTitles[alternateResult]}
        onAction={() => takeScreenshot(target, alternateResult, preferences)}
      />
    </ActionPanel>
  );
}

export default function Command() {
  const preferences = getPreferenceValues<Preferences>();

  return (
    <List searchBarPlaceholder="Choose what to capture">
      {targets.map(({ target, title, icon }) => (
        <List.Item
          key={target}
          title={title}
          icon={icon}
          actions={<CaptureActions target={target} preferences={preferences} />}
        />
      ))}
    </List>
  );
}
