import { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hello! How can I help you?" },
  ]);

  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessages = [
      ...messages,
      { role: "user", text: input },
    ];

    setMessages(newMessages);
    setInput("");

    // Fake AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "This is a demo response 🤖" },
      ]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-screen w-full bg-black text-white">

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`max-w-lg p-3 rounded-2xl ${
              msg.role === "user"
                ? "bg-blue-600 ml-auto"
                : "bg-gray-700 mr-auto"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Advanced Input Box */}
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center bg-gray-800 rounded-2xl px-3 py-2">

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
            className={`p-2 rounded-full ${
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


