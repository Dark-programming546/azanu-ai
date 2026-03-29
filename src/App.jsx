import Sidebar from "./components/Sidebar";
import Chat from "./components/Chat";
import useChats from "./hooks/useChats";

function App() {
  const {
    chats,
    currentChat,
    currentChatId,
    setCurrentChatId,
    createNewChat,
    sendMessage,
  } = useChats();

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

