import type { ChatStatus, UIMessage } from "ai";

export function isAwaitingAssistantAfterStreamReload({
  conversationId,
  status,
  persistedMessages,
}: {
  conversationId?: string;
  status: ChatStatus;
  persistedMessages: UIMessage[];
}) {
  if (!conversationId || status === "streaming" || status === "submitted") {
    return false;
  }

  return persistedMessages.at(-1)?.role === "user";
}
