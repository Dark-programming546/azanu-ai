import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-black text-white h-screen flex items-center justify-center">
        Chat Area (Coming Next 🔥)
      </div>
    </div>
  );
}

export default App;


