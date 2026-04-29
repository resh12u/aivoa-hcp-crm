import InteractionForm from "./components/InteractionForm";
import AIChatPanel from "./components/AIChatPanel";

function App() {
  return (
    <div className="min-h-screen bg-[#f4f6f8]">
      <div className="bg-white shadow-sm px-6 py-4 flex justify-between items-center border-b">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Aivoa HCP CRM Module</h1>
          <p className="text-sm text-gray-500">AI-First Log Interaction Dashboard</p>
        </div>

        <div className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
          LangGraph Agent Active
        </div>
      </div>

      <div className="p-4 grid grid-cols-12 gap-4 h-[92vh]">
        <div className="col-span-8">
          <InteractionForm />
        </div>
        <div className="col-span-4">
          <AIChatPanel />
        </div>
      </div>
    </div>
  );
}

export default App;