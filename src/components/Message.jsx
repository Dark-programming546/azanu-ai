export default function Message({ role, text }) {
  return (
    <div
      className={`max-w-xl px-4 py-3 rounded-2xl text-sm ${
        role === "user"
          ? "bg-blue-600 ml-auto"
          : "bg-gray-700 mr-auto"
      }`}
    >
      {text}
    </div>
  );
}
