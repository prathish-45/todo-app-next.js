"use client"; 

import { useState } from "react";

export default function TodoApp() {
  const [tasks, setTasks] = useState(["Learn Next.js", "Buy Coffee"]);
  const [inputValue, setInputValue] = useState("");

  const addTask = () => {
    if (inputValue.trim() === "") return;
    setTasks([...tasks, inputValue]); 
    setInputValue("");
  };

  const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg border">
 
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
          className="text-gray-700 flex-1 border p-2 rounded focus:outline-blue-500"
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button
          onClick={addTask}
          className="bg-blue-600 text-white px-4 py-2 rounded font-bold hover:bg-blue-700"
        >
          Add
        </button>
      </div>

      <ul className="space-y-3">
        {tasks.map((task, index) => (
          <li 
            key={index} 
            className="text-gray-700 flex justify-between items-center bg-gray-50 p-3 rounded hover:bg-gray-100"
          >
            <span>{task}</span>
            <button
              onClick={() => deleteTask(index)}
              className="text-red-500 hover:text-red-700 text-sm font-bold"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      
      {tasks.length === 0 && (
        <p className="text-gray-400 text-center mt-4">No tasks yet. Relax! 🏖️</p>
      )}
    </div>
  );
}