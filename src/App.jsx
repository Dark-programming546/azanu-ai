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

  // Get current chat
  const currentChat = chats.find(
    (chat) => chat.id === currentChatId
  );

  // Add new chat
  const createNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: `Chat ${chats.length + 1}`,
      messages: [],
    };
    setChats([newChat, ...chats]);
    setCurrentChatId(newChat.id);
  };

  // Send message
  const sendMessage = (text) => {
    setChats((prevChats) =>
      prevChats.map((chat) =>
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

    // Fake AI response
    setTimeout(() => {
      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat.id === currentChatId
            ? {
                ...chat,
                messages: [
                  ...chat.messages,
                  {
                    role: "ai",
                    text: "Demo AI response 🤖",
                  },
                ],
              }
            : chat
        )
      );
    }, 1000);
  };

  return (
    <div className="flex">
      <Sidebar
        chats={chats}
        onNewChat={createNewChat}
        onSelectChat={setCurrentChatId}
      />

      <Chat
        messages={currentChat.messages}
        onSend={sendMessage}
      />
    </div>
  );
}

export default App;

