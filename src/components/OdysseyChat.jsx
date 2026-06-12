import { useEffect, useMemo, useState } from "react";

import { loadOdysseyProfile } from "../lib/odysseyProfile";
import { sendOdysseyMessage } from "../lib/odysseyChatClient";

export default function OdysseyChat({ career }) {
  const profile = useMemo(() => loadOdysseyProfile(), []);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Ask me anything about this career."
    }
  ]);

  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    setMessages([
      {
        role: "assistant",
        content: career
          ? `Ask me anything about ${career.label}.`
          : "Ask me anything about this career."
      }
    ]);
  }, [career?.label]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    if (isSending) return;

    const userMessage = input;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
      { role: "assistant", content: "Odyssey is thinking…" }
    ]);

    setInput("");
    setIsSending(true);

    try {
      const reply = await sendOdysseyMessage({
        careerLabel: career?.label,
        profile,
        userMessage
      });

      setMessages((prev) => {
        const next = [...prev];
        // Replace the last "thinking" message.
        const lastIdx = next.length - 1;
        if (next[lastIdx]?.role === "assistant" && next[lastIdx]?.content?.includes("thinking")) {
          next[lastIdx] = { role: "assistant", content: reply };
        } else {
          next.push({ role: "assistant", content: reply });
        }
        return next;
      });
    } finally {
      setIsSending(false);
    }
  };

  const currentCareerLabel = career?.label ? ` about ${career.label}` : "";

  return (
    <div className="mt-8">
      <h3 className="font-bold mb-3">Chat with Odyssey</h3>

      <div
        className="
          h-64
          overflow-y-auto
          bg-zinc-900
          rounded-xl
          p-4
          mb-3
        "
      >
        {messages.map((message, index) => (
          <div key={index} className="mb-3">
            <strong>
              {message.role === "user" ? "You" : "Odyssey"}: {" "}
            </strong>
            {message.content}
          </div>
        ))}

        {messages.length === 0 && (
          <div className="text-zinc-400">Start the conversation{currentCareerLabel}.</div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about this career..."
          className="
            flex-1
            bg-zinc-800
            p-3
            rounded-lg
            text-white
            outline-none
          "
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          disabled={isSending}
        />

        <button
          onClick={sendMessage}
          disabled={isSending}
          className="
            bg-white
            text-black
            px-4
            rounded-lg
            font-semibold
            disabled:opacity-60
          "
        >
          Send
        </button>
      </div>
    </div>
  );
}


