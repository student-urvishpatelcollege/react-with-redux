const initialState = {
    todos: [],
    search: "",
    filter: "all", // all | active | completed
};

export const todoReducer = (state = initialState, action) => {
    switch (action.type) {
        case "ADD_TODO":
            return {
                ...state,
                todos: [...state.todos, { id: Date.now(), text: action.payload, completed: false }],
            };

        case "DELETE_TODO":
            return {
                ...state,
                todos: state.todos.filter((t) => t.id !== action.payload),
            };

        case "EDIT_TODO":
            return {
                ...state,
                todos: state.todos.map((t) =>
                    t.id === action.payload.id ? { ...t, text: action.payload.text } : t
                ),
            };

        case "TOGGLE_TODO":
            return {
                ...state,
                todos: state.todos.map((t) =>
                    t.id === action.payload ? { ...t, completed: !t.completed } : t
                ),
            };

        case "SET_SEARCH":
            return { ...state, search: action.payload };

        case "SET_FILTER":
            return { ...state, filter: action.payload };

        default:
            return state;
    }
};
