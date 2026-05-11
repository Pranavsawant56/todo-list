"use client";

import React from "react";
import { useState } from "react";

export default function Form() {
    const [todo, setTodo] = useState('');
    const [todos, setTodos] = useState([]);

    const handlesubmit = (e) => {
        e.preventDefault();
        if (!todo.trim()) return;
        setTodos([...todos, todo]);
        setTodo('');
    }

    const handledelete = (index) => {
        const newtodos = [...todos];
        newtodos.splice(index, 1);
        setTodos(newtodos);
    }

    const handleEdit = (index) => {
        const newtodos = [...todos];
        const newtodo = prompt("Edit task:", newtodos[index]);
        if (newtodo && newtodo.trim() !== "") {
            newtodos[index] = newtodo;
            setTodos(newtodos);
        }
    }

    return (
        <div className="max-w-xl mx-auto mt-12 px-6 pb-20">
            {/* Form Section */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl shadow-indigo-500/5 border border-slate-200/50 dark:border-slate-800/50 p-8 mb-10 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-500"></div>

                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">My Tasks</h2>
                    <p className="text-slate-500 dark:text-slate-400">Keep track of what needs to be done today.</p>
                </div>

                <form className="relative group" onSubmit={handlesubmit}>
                    <input
                        className="w-full bg-slate-50 dark:bg-slate-950 border-2 border-slate-100 dark:border-slate-800 rounded-2xl py-4 pl-5 pr-32 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-300"
                        placeholder="Add a new task..."
                        value={todo}
                        onChange={(e) => setTodo(e.target.value)}
                        required
                    />
                    <button
                        className="absolute right-2 top-2 bottom-2 bg-indigo-600 text-white px-6 rounded-xl font-semibold hover:bg-indigo-700 transition-all active:scale-95 flex items-center gap-2"
                        type="submit"
                    >
                        <span>Add</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                    </button>
                </form>
            </div>

            {/* List Section */}
            <div className="space-y-4">
                {todos.length === 0 ? (
                    <div className="text-center py-20 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
                        <div className="bg-slate-100 dark:bg-slate-900 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M12 8v8" /><path d="M8 12h8" /></svg>
                        </div>
                        <p className="text-slate-500 font-medium">No tasks yet. Start by adding one above!</p>
                    </div>
                ) : (
                    todos.map((t, index) => (
                        <div
                            key={index}
                            className="group flex items-center justify-between bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 hover:border-indigo-500/30 dark:hover:border-indigo-500/30 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300 animate-in fade-in slide-in-from-bottom-2"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-6 h-6 rounded-full border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center group-hover:border-indigo-500 transition-colors">
                                    <div className="w-2 h-2 rounded-full bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </div>
                                <span className="text-slate-700 dark:text-slate-200 font-medium">{t}</span>
                            </div>

                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    className="p-2 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 rounded-lg transition-all"
                                    onClick={() => handleEdit(index)}
                                    title="Edit Task"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>
                                </button>
                                <button
                                    className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg transition-all"
                                    onClick={() => handledelete(index)}
                                    title="Delete Task"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
