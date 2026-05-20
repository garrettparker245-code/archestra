import type { UIMessage } from "ai";
import { describe, expect, test } from "vitest";
import { isAwaitingAssistantAfterStreamReload } from "./chat-stream-reload-state";

const userMessage = { id: "user-1", role: "user", parts: [] } as UIMessage;
const assistantMessage = {
  id: "assistant-1",
  role: "assistant",
  parts: [],
} as UIMessage;

describe("isAwaitingAssistantAfterStreamReload", () => {
  test("returns true when a loaded conversation ends with a persisted user message and the local chat session is idle", () => {
    expect(
      isAwaitingAssistantAfterStreamReload({
        conversationId: "conversation-1",
        status: "ready",
        persistedMessages: [userMessage],
      }),
    ).toBe(true);
  });

  test("returns false while the local chat session is already streaming", () => {
    expect(
      isAwaitingAssistantAfterStreamReload({
        conversationId: "conversation-1",
        status: "streaming",
        persistedMessages: [userMessage],
      }),
    ).toBe(false);
  });

  test("returns false once the assistant response has been persisted", () => {
    expect(
      isAwaitingAssistantAfterStreamReload({
        conversationId: "conversation-1",
        status: "ready",
        persistedMessages: [userMessage, assistantMessage],
      }),
    ).toBe(false);
  });

  test("returns false before a conversation has been selected", () => {
    expect(
      isAwaitingAssistantAfterStreamReload({
        status: "ready",
        persistedMessages: [userMessage],
      }),
    ).toBe(false);
  });
});
