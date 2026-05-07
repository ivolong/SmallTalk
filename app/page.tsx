"use client"

import { useEffect, useState, useRef } from "react"

import { Typewriter } from "@/components/typewriter"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { processPrompt } from "@/lib/model"

export default function Page() {
  const [messages, setMessages] = useState<
    { isMine?: boolean; content: string }[]
  >([])
  const [input, setInput] = useState("")

  const bottomRef = useRef<HTMLDivElement | null>(null)

  function scrollToBottom() {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  function handleSubmitMessage() {
    if (input.length === 0) {
      return
    }

    setMessages((prev) => [...prev, { isMine: true, content: input }])

    const prompt = input
    setInput("")

    const response = processPrompt(prompt)
    setMessages((prev) => [...prev, { content: response }])
  }

  return (
    <div className="flex h-screen flex-col bg-neutral-950 text-white">
      <div className="mx-auto w-full max-w-3xl flex-1 space-y-4 overflow-y-auto px-4 py-6">
        {messages.length === 0 && (
          <div className="flex h-full items-center justify-center text-lg text-neutral-400">
            What will you say to &quot;SmallTalk&quot;?
          </div>
        )}

        {messages.map((message, i) => (
          <div
            key={i}
            className={`flex ${message.isMine ? "justify-end" : "justify-start"}`}
          >
            <Card
              className={`w-[60%] border-neutral-800 bg-neutral-900 p-4 ${
                message.isMine
                  ? "ml-auto bg-black text-white"
                  : "mr-auto bg-neutral-800"
              }`}
            >
              {!message.isMine && i + 1 === messages.length ? (
                <Typewriter text={message.content} onUpdate={scrollToBottom} />
              ) : (
                <span>{message.content}</span>
              )}
            </Card>
          </div>
        ))}

        {messages.length > 0 && <div ref={bottomRef} />}
      </div>

      <div className="border-t border-neutral-800 p-4">
        <div className="mx-auto flex max-w-3xl items-center gap-2">
          <Input
            placeholder="Say anything"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyUp={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                handleSubmitMessage()
              }
            }}
            className="border-neutral-800 bg-neutral-900 text-white placeholder:text-neutral-500"
          />
          <Button variant="secondary" onClick={handleSubmitMessage}>
            Send
          </Button>
        </div>
      </div>
    </div>
  )
}
