/// <reference types="vite/client" />

/** Metadata for a Pendo Track Agent event. */
interface PendoTrackAgentMetadata {
  agentId: string;
  conversationId: string;
  messageId: string;
  content: string;
  modelUsed?: string;
  suggestedPrompt?: boolean;
  toolsUsed?: string[];
  fileUploaded?: boolean;
}

interface Window {
  // Set by the Pendo install snippet. Absent when Pendo isn't loaded.
  pendo?: {
    trackAgent: (
      eventType: "prompt" | "agent_response" | "user_reaction",
      metadata: PendoTrackAgentMetadata,
    ) => void;
  };
}
