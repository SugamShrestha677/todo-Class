import React, { useState } from "react";
import { MdDelete } from "react-icons/md";
const Todo = () => {
  const [task, setTask] = useState("");
  const [showTask, setShowTask] = useState([]);
  const handleSubmit = (e) => {
    e.preventDefault();
    setShowTask([...showTask, task]);
    setTask("");
  };
  const handleClear = () => {
    setShowTask([]);
  };
  return (
    <>
      <div>
        <h1 className="font-bold text-3xl">Todo List</h1>
        <div className="h-fit bg-white border border-black px-10 py-6">
          <form action="" onSubmit={handleSubmit} className="flex gap-x-7">
            <input
              type="text"
              placeholder="Enter Task "
              value={task}
              onChange={(e) => setTask(e.target.value)}
              className="py-3 px-10 w-2xl border border-black rounded-xl"
            />
            <button type="submit" className="bg-blue-500 px-3 py-1 rounded-lg">
              Enter
            </button>
            <button
              className="bg-red-500 text-white px-3 py-1 rounded-lg"
              onClick={handleClear}
            >
              Clear
            </button>
          </form>
          <div className="flex flex-col text-xl font-semibold justify-between">
            {showTask.map((item, index) => (
              <li
                key={index}
                className="flex justify-between items-center border-b py-2"
              >
                {item}
                <MdDelete className="text-red-500 cursor-pointer" />
              </li>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Todo;
