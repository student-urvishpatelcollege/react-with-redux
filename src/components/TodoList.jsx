import { useSelector, useDispatch } from "react-redux";
import TodoItem from "./TodoItem";
import { FiSearch } from "react-icons/fi";

export default function TodoList() {
    const { todos, search, filter } = useSelector((s) => s);
    const dispatch = useDispatch();

    const filtered = todos.filter((t) => {
        const bySearch = t.text.toLowerCase().includes(search.toLowerCase());
        const byFilter =
            filter === "all" ||
            (filter === "active" && !t.completed) ||
            (filter === "completed" && t.completed);
        return bySearch && byFilter;
    });

    const activeCount = todos.filter((t) => !t.completed).length;
    const completedCount = todos.filter((t) => t.completed).length;

    return (
        <div className="mt-6">
            {/* Filters + Search */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/80 p-4 rounded-2xl shadow-lg">
                {/* Filter Tabs */}
                <div className="flex bg-gray-100 rounded-full overflow-hidden text-sm">
                    {["all", "active", "completed"].map((f) => (
                        <button
                            key={f}
                            onClick={() => dispatch({ type: "SET_FILTER", payload: f })}
                            className={`px-5 py-2 font-medium capitalize transition ${filter === f
                                    ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow"
                                    : "text-gray-700 hover:bg-gray-200"
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Search Box */}
                <div className="relative w-full sm:w-64">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                        value={search}
                        onChange={(e) =>
                            dispatch({ type: "SET_SEARCH", payload: e.target.value })
                        }
                        placeholder="Search tasks..."
                        className="w-full pl-10 pr-4 py-2 rounded-full bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm shadow-sm"
                    />
                </div>
            </div>

            {/* Task counters */}
            <div className="flex gap-2 mt-3">
                <span className="px-3 py-1 rounded-full text-xs bg-indigo-100 text-indigo-600">
                    Active: {activeCount}
                </span>
                <span className="px-3 py-1 rounded-full text-xs bg-green-100 text-green-600">
                    Completed: {completedCount}
                </span>
            </div>

            {/* Todo items */}
            <ul className="space-y-3 mt-4">
                {filtered.length ? (
                    filtered.map((t) => <TodoItem key={t.id} todo={t} />)
                ) : (
                    <div className="flex flex-col items-center justify-center text-center text-gray-500 py-10 bg-gray-100 rounded-xl">
                        <p className="text-lg font-medium">No tasks found</p>
                        <p className="text-sm mt-1">Start by adding something new ✍️</p>
                    </div>
                )}
            </ul>
        </div>
    );
}
