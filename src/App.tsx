import KanbanBoard from "./components/KanbanBoard";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Todo Board - Drag & Drop
      </h1>
      <KanbanBoard />
    </div>
  );
}

export default App;
