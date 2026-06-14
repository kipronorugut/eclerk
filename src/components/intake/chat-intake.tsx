"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { processIntakeMessage } from "@/lib/ai/intakeEngine";
import type { DraftFilingOrder } from "@/lib/types/intake";

export interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  body: string;
  createdAt: string;
}

export function ChatIntake({
  draft,
  onDraftChange,
  initialAssistantMessage,
}: {
  draft: DraftFilingOrder;
  onDraftChange: (draft: DraftFilingOrder) => void;
  initialAssistantMessage: string;
}) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "m0",
      role: "assistant",
      body: initialAssistantMessage,
      createdAt: new Date().toISOString(),
    },
  ]);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  function pushMessage(m: ChatMessage) {
    setMessages((prev) => [...prev, m]);
    requestAnimationFrame(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }));
  }

  function handleSend() {
    const trimmed = input.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: "user",
      body: trimmed,
      createdAt: new Date().toISOString(),
    };
    pushMessage(userMsg);
    setInput("");
    const result = processIntakeMessage(trimmed, draft);
    onDraftChange(result.draft);
    const assistantMsg: ChatMessage = {
      id: `a_${Date.now()}`,
      role: "assistant",
      body: result.assistantReply,
      createdAt: new Date().toISOString(),
    };
    pushMessage(assistantMsg);
    if (result.nextQuestion) {
      pushMessage({
        id: `q_${Date.now()}`,
        role: "assistant",
        body: result.nextQuestion,
        createdAt: new Date().toISOString(),
      });
    }
  }

  return (
    <div className="flex h-full min-h-[520px] flex-col rounded-lg border border-border/70 bg-card shadow-none">
      <div className="border-b border-border/80 px-5 py-4">
          <p className="text-sm font-medium text-foreground">Intake</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Short answers are enough. We translate them into a structured filing order.
          </p>
      </div>
      <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={
                m.role === "assistant"
                  ? "mr-10 rounded-lg border border-border/80 bg-muted/25 px-4 py-3 text-sm leading-relaxed text-foreground"
                  : "ml-10 rounded-lg border border-border/80 bg-background px-4 py-3 text-sm leading-relaxed text-foreground"
              }
            >
              {m.body}
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>
      <div className="border-t border-border/80 bg-muted/10 p-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your answer…"
            rows={3}
            className="min-h-[88px] resize-none bg-background"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <Button type="button" className="sm:h-[88px] sm:px-4" onClick={handleSend}>
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}
