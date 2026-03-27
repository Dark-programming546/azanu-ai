import { useState, useEffect, useRef } from "react";

export default function Chat({ messages, onSend }) {
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  // ✅ Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col h-screen w-full bg-black text-white">

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">

        {/* ✅ Empty Chat Screen */}
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <h2 className="text-xl mb-2">Start a new conversation</h2>
            <p>Ask anything about coding, math, or engineering</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`max-w-xl px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-blue-600 ml-auto"
                  : "bg-gray-700 mr-auto"
              }`}
            >
              {msg.text}
            </div>
          ))
        )}

        {/* ✅ Auto scroll anchor */}
        <div ref={chatEndRef}></div>
      </div>

      {/* Input Box */}
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center bg-gray-800 rounded-2xl px-4 py-3 shadow-md">

          {/* ➕ Upload */}
          <label className="cursor-pointer p-2 hover:bg-gray-700 rounded-full">
            +
            <input
              type="file"
              className="hidden"
              onChange={(e) => console.log(e.target.files[0])}
            />
          </label>

          {/* Input */}
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 bg-transparent text-white outline-none px-2 placeholder-gray-400"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />

          {/* ➤ Send */}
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





