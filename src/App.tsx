
import './App.css';
import { TreeView, KanbanBoard } from './components';


function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-10 px-2">
      <div className="flex flex-col md:flex-row gap-10 max-w-6xl mx-auto">
        <section className="flex-1 bg-white rounded-xl shadow-lg p-6 border-t-8 border-blue-400">
          <h2 className="text-2xl font-bold text-blue-600 mb-4 text-center">Tree View Demo</h2>
          <TreeView />
        </section>
        <section className="flex-1 bg-white rounded-xl shadow-lg p-6 border-t-8 border-green-400">
          <h2 className="text-2xl font-bold text-green-600 mb-4 text-center">Kanban Board Demo</h2>
          <KanbanBoard />
        </section>
      </div>
    </div>
  );
}

export default App;
