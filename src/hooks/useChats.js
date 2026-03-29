import { useState } from "react";

export default function useChats() {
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

  const currentChat =
    chats.find((chat) => chat.id === currentChatId) || chats[0];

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

  // 📤 Send message (THIS is where AI logic should go)
  const sendMessage = async (text) => {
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

    try {
      // 🔥 CALL YOUR BACKEND HERE
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: text }),
      });

      const data = await res.json();

      const aiMessage = {
        role: "ai",
        text: data.reply, // backend response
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
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return {
    chats,
    currentChat,
    currentChatId,
    setCurrentChatId,
    createNewChat,
    sendMessage,
  };
}

