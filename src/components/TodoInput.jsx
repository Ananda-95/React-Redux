// src/components/TodoInput.jsx
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../store/todoSlice";

function TodoInput() {
    const [text, setText] = useState("");
    const dispatch = useDispatch();

    const handleAdd = () => {
        if (text.trim() !== "") {
            dispatch(addTodo(text));
            setText("");
        }
    };

    return (
        <div className="d-flex gap-2 mb-3">
            <input
                type="text"
                className="form-control"
                placeholder="Enter todo"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <button className="btn btn-primary" onClick={handleAdd}>
                Add
            </button>
        </div>
    );
}

export default TodoInput;
