export default function Sidebar({ chats, onNewChat, onSelectChat }) {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-4">
      
      {/* New Chat */}
      <button
        onClick={onNewChat}
        className="w-full bg-blue-600 p-2 rounded-lg mb-4"
      >
        + New Chat
      </button>

      <h2 className="text-gray-400 mb-2">Your Chats</h2>

      {chats.map((chat) => (
        <div
          key={chat.id}
          onClick={() => onSelectChat(chat.id)}
          className="flex justify-between items-center p-2 hover:bg-gray-700 rounded-lg cursor-pointer group"
        >
          <span>{chat.title}</span>
          <span className="hidden group-hover:block">⋯</span>
        </div>
      ))}
    </div>
  );
}


