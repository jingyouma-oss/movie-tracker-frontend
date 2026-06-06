"use client";

import { useState } from "react";

type ChatMode = "chat" | "recommend";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const modeConfig: Record<
  ChatMode,
  { label: string; endpoint: string; helper: string }
> = {
  chat: {
    label: "General Chat",
    endpoint: "/ai/chat",
    helper:
      "Ask about movies, genres, directors, or what to watch on a certain mood.",
  },
  recommend: {
    label: "Movie Recommendations",
    endpoint: "/ai/recommend",
    helper:
      "Get recommendations based on the movies and reviews already saved in your tracker.",
  },
};

export default function ChatPage() {
  const [mode, setMode] = useState<ChatMode>("chat");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSending) return;

    const nextUserMessage: ChatMessage = { role: "user", content: trimmed };
    const nextMessages = [...messages, nextUserMessage];

    setMessages(nextMessages);
    setInput("");
    setIsSending(true);
    setError(null);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}${modeConfig[mode].endpoint}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: trimmed,
            conversation_history: messages,
          }),
        },
      );

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || "Failed to get AI response");
      }

      setMessages(data.updated_history);
    } catch (err) {
      setMessages(messages);
      setInput(trimmed);
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsSending(false);
    }
  }

  function switchMode(nextMode: ChatMode) {
    setMode(nextMode);
    setMessages([]);
    setInput("");
    setError(null);
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-700">
            AI Assistant
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">Movie Chat</h1>
          <p className="mt-2 max-w-2xl text-sm text-stone-600">
            Talk with an AI movie assistant or ask for personalized
            recommendations based on the films already saved in your tracker.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {(Object.keys(modeConfig) as ChatMode[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => switchMode(key)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                mode === key
                  ? "bg-cyan-600 text-white"
                  : "border border-stone-300 bg-white text-stone-700 hover:border-cyan-500 hover:text-cyan-700"
              }`}
            >
              {modeConfig[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200">
        <p className="text-sm text-stone-600">{modeConfig[mode].helper}</p>

        <div className="mt-5 h-[26rem] overflow-y-auto rounded-3xl bg-stone-50 p-4 ring-1 ring-stone-200">
          {messages.length === 0 ? (
            <div className="flex h-full items-center justify-center text-center text-sm text-stone-500">
              Start the conversation. In recommendation mode, the assistant
              will use your saved movies and reviews as context.
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-3xl px-4 py-3 text-sm leading-6 ${
                      message.role === "user"
                        ? "bg-cyan-600 text-white"
                        : "bg-stone-200 text-stone-800"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
              {isSending ? (
                <div className="flex justify-start">
                  <div className="rounded-3xl bg-stone-200 px-4 py-3 text-sm text-stone-700">
                    Thinking...
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {error ? (
          <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={
              mode === "chat"
                ? "Ask about a movie, genre, or director..."
                : "Ask for a personalized recommendation..."
            }
            className="flex-1 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm outline-none transition focus:border-cyan-500"
          />
          <button
            type="submit"
            disabled={isSending}
            className="rounded-full bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:bg-cyan-300"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
