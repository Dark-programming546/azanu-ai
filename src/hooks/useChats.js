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

  const currentChat = chats.find(
    (chat) => chat.id === currentChatId
  );

  const createNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: `Chat ${chats.length + 1}`,
      messages: [],
    };
    setChats([newChat, ...chats]);
    setCurrentChatId(newChat.id);
  };

  const sendMessage = (text) => {
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === currentChatId
          ? {
              ...chat,
              messages: [
                ...chat.messages,
                { role: "user", text },
              ],
            }
          : chat
      )
    );

    setTimeout(() => {
      setChats((prev) =>
        prev.map((chat) =>
          chat.id === currentChatId
            ? {
                ...chat,
                messages: [
                  ...chat.messages,
                  { role: "ai", text: "AI response 🤖" },
                ],
              }
            : chat
        )
      );
    }, 1000);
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
