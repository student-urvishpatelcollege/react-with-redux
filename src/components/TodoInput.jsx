import { useState } from "react";
import { useDispatch } from "react-redux";
import { FiPlus } from "react-icons/fi";

export default function TodoInput() {
    const [text, setText] = useState("");
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        dispatch({ type: "ADD_TODO", payload: text });
        setText("");
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 shadow-lg focus-within:ring-2 focus-within:ring-indigo-400 transition"
        >
            {/* Input field */}
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add a new task..."
                className="flex-1 bg-transparent outline-none 
                           text-white placeholder-white/70 
                           text-base sm:text-lg px-2 
                           focus:placeholder-white/40 
                           focus:text-indigo-400 
                           transition"
            />

            {/* Add button */}
            <button
                type="submit"
                disabled={!text.trim()}
                className={`flex items-center gap-1 px-5 py-2 rounded-full font-medium 
                           text-sm sm:text-base shadow-md transform transition-all
                           ${text.trim()
                        ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:scale-105 hover:shadow-xl hover:brightness-110"
                        : "bg-white/10 text-gray-400 cursor-not-allowed"
                    }`}
            >
                <FiPlus size={18} />
                <span className="hidden sm:inline">Add</span>
            </button>
        </form>
    );
}
