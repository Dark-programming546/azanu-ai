import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Chat from "./components/Chat";

function App() {
  const [chats, setChats] = useState([
    {
      id: 1,
      title: "Chat 1",
      messages: [
        { role: "ai", text: "Hello! How can I help you?" },
      ],
    },
  ]);

  const [currentChatId, setCurrentChatId] = useState(1);

  // 🔍 Get current chat safely
  const currentChat =
    chats.find((chat) => chat.id === currentChatId) ||
    chats[0];

  // ➕ Create new chat
  const createNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: `Chat ${chats.length + 1}`,
      messages: [],
    };

    setChats((prev) => [newChat, ...prev]);
    setCurrentChatId(newChat.id);
  };

  // 📤 Send message
  const sendMessage = (text) => {
    if (!currentChat) return; // 🔒 Safety check

    const userMessage = { role: "user", text };

    // Add user message
    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === currentChatId
          ? {
              ...chat,
              messages: [...chat.messages, userMessage],
            }
          : chat
      )
    );

    // 🤖 Fake AI response
    setTimeout(() => {
      const aiMessage = {
        role: "ai",
        text: "Demo AI response 🤖",
      };

      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat.id === currentChatId
            ? {
                ...chat,
                messages: [...chat.messages, aiMessage],
              }
            : chat
        )
      );
    }, 1000);
  };

  return (
    <div className="flex h-screen">

      {/* 📌 Sidebar */}
      <Sidebar
        chats={chats}
        onNewChat={createNewChat}
        onSelectChat={setCurrentChatId}
        currentChatId={currentChatId}
      />

      {/* 💬 Chat */}
      <Chat
        messages={currentChat.messages}
        onSend={sendMessage}
      />

    </div>
  );
}

export default App;

