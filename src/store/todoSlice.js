import { createSlice } from "@reduxjs/toolkit";

// Load from localStorage
const savedTodos = localStorage.getItem("todos")
    ? JSON.parse(localStorage.getItem("todos"))
    : [];

const todoSlice = createSlice({
    name: "todos",
    initialState: savedTodos,
    reducers: {
        addTodo(state, action) {
            state.push({
                id: Date.now(),
                text: action.payload,
                completed: false,
            });

            localStorage.setItem("todos", JSON.stringify(state));
        },

        toggleTodo(state, action) {
            const todo = state.find((t) => t.id === action.payload);
            if (todo) todo.completed = !todo.completed;

            localStorage.setItem("todos", JSON.stringify(state));
        },

        deleteTodo(state, action) {
            const updated = state.filter((t) => t.id !== action.payload);

            localStorage.setItem("todos", JSON.stringify(updated));
            return updated;
        },
    },
});

export const { addTodo, toggleTodo, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;
