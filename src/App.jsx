import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center px-4 py-6">

      {/* Main App Container */}
      <div className="w-full max-w-3xl bg-white/90 shadow-xl rounded-2xl overflow-hidden flex flex-col min-h-[80vh]">

        {/* Header */}
        <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 text-center">
          <h1 className="text-3xl font-bold tracking-wide">My Todo List</h1>
          <p className="text-sm text-white/80 mt-1">
            Stay organized. Stay productive.
          </p>
        </header>

        {/* Input Section */}
        <section className="p-5 border-b border-gray-200 bg-white">
          <TodoInput />
        </section>

        {/* Todo List Section */}
        <main className="flex-1 p-5 bg-gray-50 overflow-y-auto">
          <TodoList />
        </main>

        {/* Footer */}
        <footer className="p-4 text-center text-xs text-gray-500 bg-white border-t">
          Made with ❤️ by Urvish
        </footer>
      </div>
    </div>
  );
}
