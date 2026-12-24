import { readJsonList, writeJsonList } from "./json-store";
import type { FeedbackItem } from "./types";

export type { FeedbackItem };

const BLOB_PATH = "dushu/feedback.json";
const LOCAL_FILE = "data/feedback.json";
const MAX_MESSAGE = 2000;
const MAX_NAME = 40;
const MAX_CONTACT = 80;
const MAX_ITEMS = 500;

function clean(text: string, max: number): string {
  return text.replace(/\s+/g, " ").trim().slice(0, max);
}

export async function listFeedback(): Promise<FeedbackItem[]> {
  const data = await readJsonList<FeedbackItem>(BLOB_PATH, LOCAL_FILE);
  return data
    .slice()
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function addFeedback(input: {
  name?: string;
  contact?: string;
  message: string;
}): Promise<FeedbackItem> {
  const message = clean(input.message || "", MAX_MESSAGE);
  if (message.length < 2) {
    throw new Error("MESSAGE_TOO_SHORT");
  }

  const item: FeedbackItem = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: clean(input.name || "", MAX_NAME) || "访客",
    contact: clean(input.contact || "", MAX_CONTACT),
    message,
    createdAt: new Date().toISOString(),
  };

  const list = await listFeedback();
  const next = [item, ...list].slice(0, MAX_ITEMS);
  await writeJsonList(BLOB_PATH, LOCAL_FILE, next);
  return item;
}
