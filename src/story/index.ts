import type { Story } from "../core/engine";
import { act1 } from "./act1";
import { act2 } from "./act2";
import { act3 } from "./act3";
import { act4 } from "./act4";
import { act5 } from "./act5";
import { endings } from "./endings";

const byId = <T extends { id: string }>(list: T[]): Record<string, T> => Object.fromEntries(list.map((x) => [x.id, x]));

export const scenes = [...act1, ...act2, ...act3, ...act4, ...act5];
export const story: Story = { start: "intro", scenes: byId(scenes), endings: byId(endings) };
