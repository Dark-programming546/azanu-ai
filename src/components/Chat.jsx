import { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hello! How can I help you?" },
  ]);

  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const newMessages = [
      ...messages,
      { role: "user", text: input },
    ];

    setMessages(newMessages);
    setInput("");

    // Fake AI response (for now)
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
            className={`max-w-lg p-3 rounded-xl ${
              msg.role === "user"
                ? "bg-blue-600 ml-auto"
                : "bg-gray-700 mr-auto"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input Box */}
      <div className="p-4 border-t border-gray-700 flex items-center gap-2">
        
        {/* + Button */}
        <button className="bg-gray-700 p-2 rounded-full">
          +
        </button>

        {/* Input */}
        <input
          type="text"
          placeholder="Type your message..."
          className="flex-1 bg-gray-800 p-2 rounded-lg outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />

        {/* Send Button */}
        <button
          onClick={handleSend}
          className="bg-blue-600 p-2 rounded-lg"
        >
          ➤
        </button>
      </div>
    </div>
  );
}

