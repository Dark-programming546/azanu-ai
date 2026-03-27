import { useState } from "react";

export default function Sidebar() {
  const [chats, setChats] = useState(["Chat 1"]);

  const createNewChat = () => {
    const newChat = `Chat ${chats.length + 1}`;
    setChats([newChat, ...chats]);
  };

  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-4">
      
      {/* New Chat Button */}
      <button
        onClick={createNewChat}
        className="w-full bg-blue-600 p-2 rounded-lg mb-4"
      >
        + New Chat
      </button>

      {/* Chat List */}
      <div>
        <h2 className="text-gray-400 mb-2">Your Chats</h2>

        {chats.map((chat, index) => (
          <div
            key={index}
            className="flex justify-between items-center p-2 hover:bg-gray-700 rounded-lg cursor-pointer group"
          >
            <span>{chat}</span>

            {/* 3 dots (hidden until hover) */}
            <span className="hidden group-hover:block cursor-pointer">
              ⋯
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

