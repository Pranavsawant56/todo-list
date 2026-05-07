"use client";

import React from "react";
import { useState } from "react"

export default function Form() {
    const [todo, setTodo] = useState('');
    const [todos, setTodos] = useState([]);
    const handlesubmit = (e) => {
        e.preventDefault();
        setTodos([...todos, todo]);
        setTodo('');
    }
    return (
        <div className="flex justify-center">

            <div>
                <h1 className="text-2xl my-4 font-bold bg-blue-300 inline-block py-2 px-6 rounded-lg shadow-lg hover:bg-blue-400 transition-colors">create todos</h1>
                <form className="border border-black " onSubmit={handlesubmit}>
                    <input placeholder="add todos" value={todo} onChange={(e) => setTodo(e.target.value)} />
                    <button type="submit">add todos</button>
                </form>
            </div>
        </div >
    );
}