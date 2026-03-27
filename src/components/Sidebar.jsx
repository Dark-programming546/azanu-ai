export default function Sidebar({ chats, onNewChat, onSelectChat, currentChatId }) {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-4 flex flex-col">
      
      {/* New Chat */}
      <button
        onClick={onNewChat}
        className="w-full bg-blue-600 p-2 rounded-lg mb-4 hover:bg-blue-700 transition"
      >
        + New Chat
      </button>

      {/* Title */}
      <h2 className="text-gray-400 mb-2 text-sm">Your Chats</h2>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto space-y-1">
        {chats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => onSelectChat(chat.id)}
            className={`flex justify-between items-center p-2 rounded-lg cursor-pointer group transition
              ${currentChatId === chat.id ? "bg-gray-700" : "hover:bg-gray-700"}
            `}
          >
            <span className="truncate">{chat.title}</span>

            {/* 3 dots */}
            <span className="hidden group-hover:block px-2 py-1 hover:bg-gray-600 rounded">
              ⋯
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}



