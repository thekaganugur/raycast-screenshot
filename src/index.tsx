import { randomUUID } from "node:crypto";
import { homedir } from "node:os";
import { Action, ActionPanel, closeMainWindow, List } from "@raycast/api";

import { execa } from "execa";

const screencapture = "/usr/sbin/screencapture";

const clipboard = "c";
const mail = "M";
const preview = "P";

const interactive = "i";
const window = "W";

const path = `${homedir()}/Desktop/Screen Shot ${randomUUID()}.jpg`;
const wholeScreen: string[] = [];
const selectedPortion = [`-${interactive}`];
const selectedWindow = [`-${window}`];

interface ActionSubmitProps {
  instantArguments: string[];
  mode: string;
}

async function capture(arguments_: string[]) {
  await closeMainWindow();
  await execa(screencapture, arguments_);
}

function ActionSubmit(props: ActionSubmitProps) {
  return (
    <ActionPanel>
      <Action.SubmitForm title="Instant" onSubmit={() => capture([...props.instantArguments, path])} />
      <Action.SubmitForm title="Clipboard" onSubmit={() => capture([`-${clipboard}${props.mode}`])} />
      <Action.SubmitForm title="Mail" onSubmit={() => capture([`-${mail}${props.mode}`])} />
      <Action.SubmitForm title="Preview" onSubmit={() => capture([`-${preview}${props.mode}`])} />
    </ActionPanel>
  );
}

export default function Command() {
  return (
    <List>
      <List.Item
        actions={
          <ActionPanel>
            <Action.SubmitForm title="Open" onSubmit={() => undefined} />
          </ActionPanel>
        }
        title="Open screenshot tool"
      />
      <List.Item actions={<ActionSubmit instantArguments={wholeScreen} mode="" />} title="Whole screen" />
      <List.Item
        actions={<ActionSubmit instantArguments={selectedPortion} mode={interactive} />}
        title="Selected Portion"
      />
      <List.Item actions={<ActionSubmit instantArguments={selectedWindow} mode={window} />} title="Selected Window" />
    </List>
  );
}
