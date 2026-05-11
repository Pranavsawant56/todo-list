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
    const handledelete = (index) =>{
        const newtodos = [...todos];
        newtodos.splice(index,1);
        setTodos(newtodos);
    }
    const handleEdit =(index)=>{
        const newtodos = [...todos];
        const newtodo = prompt("edit todo",newtodos[index]);
        if(newtodo){
            newtodos[index] = newtodo;
            setTodos(newtodos);
        }
        
    }
    return (
        <div className="flex justify-center">

            <div className="">
                <h1 className="text-2xl my-4 font-bold bg-blue-300 inline-block py-2 px-6 rounded-lg shadow-lg hover:bg-blue-400 transition-colors">create todos</h1>
                <form className="" onSubmit={handlesubmit}>
                    <input className="border border-black rounded-lg py-2 px-4 m-2" placeholder="add todos" value={todo} onChange={(e) => setTodo(e.target.value)} required />
                    <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors" type="submit">add todos</button>
                </form>
            </div>
            <div className="p-10 bg-green-100 position-absolute top-30 right-0">

                {todos.map((t, index) => (
                    <div key={index} className="grid grid-cols-3 gap-4">
                    <li className="bg-gray-200 rounded-xl shadow-lg py-2 px-4 my-2" >{t}</li>
                    <button className="bg-red-500 text-white px-2 rounded-lg hover:bg-red-600 transition-colors" onClick={() => handledelete(index)}>Delete</button>
                    <button className="bg-green-500 text-white px-2 rounded-lg hover:bg-green-600 transition-colors" onClick={()=>handleEdit(index)}>Edit</button>
                    </div>

                ))}
            </div>
        </div >
    );
}