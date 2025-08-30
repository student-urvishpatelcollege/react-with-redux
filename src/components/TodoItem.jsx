import { useState } from "react";
import { useDispatch } from "react-redux";
import { FiEdit2, FiTrash2, FiSave } from "react-icons/fi";

export default function TodoItem({ todo }) {
    const dispatch = useDispatch();
    const [editing, setEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const handleSave = () => {
        if (editText.trim()) {
            dispatch({ type: "EDIT_TODO", payload: { id: todo.id, text: editText } });
            setEditing(false);
        }
    };

    return (
        <li
            className={`flex items-center justify-between px-5 py-3 rounded-xl shadow-sm transition-all duration-200 ${todo.completed
                    ? "bg-green-100 border border-green-300"
                    : "bg-white border border-gray-200 hover:bg-gray-50"
                }`}
        >
            {/* Left Section */}
            <div className="flex items-center gap-3 flex-1">
                {/* Checkbox */}
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() =>
                        dispatch({ type: "TOGGLE_TODO", payload: todo.id })
                    }
                    className="w-5 h-5 cursor-pointer accent-indigo-500"
                />

                {/* Task Text or Input */}
                {editing ? (
                    <input
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSave()}
                        onBlur={handleSave}
                        autoFocus
                        className="flex-1 px-3 py-2 rounded-lg bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                ) : (
                    <span
                        onDoubleClick={() => setEditing(true)}
                        className={`flex-1 cursor-pointer text-sm sm:text-base ${todo.completed
                                ? "line-through text-gray-500"
                                : "text-gray-800 hover:text-indigo-600"
                            }`}
                    >
                        {todo.text}
                    </span>
                )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 ml-3">
                {editing ? (
                    <button
                        onClick={handleSave}
                        className="p-2 rounded-lg bg-green-500 hover:bg-green-600 text-white transition"
                        title="Save"
                    >
                        <FiSave size={16} />
                    </button>
                ) : (
                    <button
                        onClick={() => setEditing(true)}
                        className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 text-gray-700 transition"
                        title="Edit"
                    >
                        <FiEdit2 size={16} />
                    </button>
                )}

                <button
                    onClick={() => dispatch({ type: "DELETE_TODO", payload: todo.id })}
                    className="p-2 rounded-lg bg-rose-500 hover:bg-rose-600 text-white transition"
                    title="Delete"
                >
                    <FiTrash2 size={16} />
                </button>
            </div>
        </li>
    );
}
