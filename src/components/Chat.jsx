import { useState, useEffect, useRef } from "react";
import Message from "./Message";

export default function Chat({ messages, onSend }) {
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  // 📤 Send message
  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    onSend(trimmed);
    setInput("");
  };

  // ⌨️ Handle Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  // 🔽 Auto scroll to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col h-screen w-full bg-black text-white">

      {/* 💬 Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">

        {messages.length === 0 ? (
          // 🟡 Empty State
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <h2 className="text-xl mb-2">Start a new conversation</h2>
            <p>Ask anything about coding, math, or engineering</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <Message
              key={index}
              role={msg.role}
              text={msg.text}
            />
          ))
        )}

        {/* 🔽 Scroll anchor */}
        <div ref={chatEndRef} />
      </div>

      {/* ⌨️ Input Area */}
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center bg-gray-800 rounded-2xl px-4 py-3 shadow-md">

          {/* ➕ Upload */}
          <label className="cursor-pointer p-2 hover:bg-gray-700 rounded-full transition">
            +
            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  console.log("Uploaded:", file);
                }
              }}
            />
          </label>

          {/* 📝 Input */}
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 bg-transparent text-white outline-none px-2 placeholder-gray-400"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          {/* 🚀 Send */}
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className={`p-2 rounded-full transition ${
              input.trim()
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-gray-600 cursor-not-allowed"
            }`}
          >
            ➤
          </button>

        </div>
      </div>
    </div>
  );
}






