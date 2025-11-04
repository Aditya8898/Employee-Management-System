import React from "react";

const CompleteTask = ({ data }) => {
  return (
    <div
      id="taskList"
      className="h-full w-72 flex-none p-5 bg-blue-400 rounded-xl shadow-lg"
    >
      <div className="flex justify-between items-center">
        <h3 className="bg-blue-600 px-3 py-1 rounded text-sm text-white">
          {data.category}
        </h3>
        <h4 className="text-sm">{data.taskDate}</h4>
      </div>

      <h2 className="mt-5 text-2xl font-semibold">{data.taskTitle}</h2>

      <p className="text-sm mt-2">{data.taskDescription}</p>

      <div className="mt-4">
        <button
          className="w-full bg-blue-700 hover:bg-blue-800 text-white font-medium py-2 rounded-lg transition-all duration-200 shadow-md"
        >
          Completed
        </button>
      </div>
    </div>
  );
};

export default CompleteTask;
