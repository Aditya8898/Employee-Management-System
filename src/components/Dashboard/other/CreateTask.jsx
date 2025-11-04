import React, { useState, useContext } from "react";
import { AuthContext } from "../../../context/AuthProvider";

const CreateTask = () => {
  const { userData, setUserData } = useContext(AuthContext); // ✅ fixed destructuring

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [taskCategory, setTaskCategory] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!userData || !userData.employees) {
      alert("⚠️ Employee data not loaded yet!");
      return;
    }

    const newTaskObj = {
      taskTitle,
      taskDescription,
      taskDate,
      taskCategory,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    };

    const data = JSON.parse(localStorage.getItem("employees")) || [];

    data.forEach((elem) => {
      if (assignTo === elem.firstName) {
        elem.tasks.push(newTaskObj);
        elem.taskCounts.newTask = elem.taskCounts.newTask + 1;
      }
    });

    localStorage.setItem("employees", JSON.stringify(data));
    setUserData({ employees: data });
    console.log("✅ Updated employees:", data);

    // clear form fields
    setTaskTitle("");
    setTaskCategory("");
    setTaskDate("");
    setTaskDescription("");
    setAssignTo("");
  };

  return (
    <div className="mt-10">
      <form
        onSubmit={submitHandler}
        className="flex flex-wrap bg-[#2A2A2A] p-6 rounded-xl gap-6 justify-between"
      >
        {/* Left Side */}
        <div className="w-full md:w-[48%] space-y-4">
          {/* Task Title */}
          <div>
            <h3 className="text-sm text-gray-300 mb-1">Task Title</h3>
            <input
              className="text-sm py-2 px-3 w-full rounded-md outline-none bg-transparent border border-gray-500"
              type="text"
              placeholder="Make a UI design"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
            />
          </div>

          {/* Date */}
          <div>
            <h3 className="text-sm text-gray-300 mb-1">Date</h3>
            <input
              className="text-sm py-2 px-3 w-full rounded-md outline-none bg-transparent border border-gray-500"
              type="date"
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
            />
          </div>

          {/* Assign To */}
          <div>
            <h3 className="text-sm text-gray-300 mb-1">Assign To</h3>
            <input
              className="text-sm py-2 px-3 w-full rounded-md outline-none bg-transparent border border-gray-500"
              type="text"
              placeholder="Employee name"
              value={assignTo}
              onChange={(e) => setAssignTo(e.target.value)}
            />
          </div>

          {/* Category */}
          <div>
            <h3 className="text-sm text-gray-300 mb-1">Category</h3>
            <input
              className="text-sm py-2 px-3 w-full rounded-md outline-none bg-transparent border border-gray-500"
              type="text"
              placeholder="design, dev, etc"
              value={taskCategory}
              onChange={(e) => setTaskCategory(e.target.value)}
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full md:w-[48%] flex flex-col">
          <h3 className="text-sm text-gray-300 mb-1">Description</h3>
          <textarea
            className="flex-1 p-3 rounded-md outline-none bg-transparent border border-gray-500 resize-none text-sm"
            rows="10"
            placeholder="Enter task details..."
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
          ></textarea>
        </div>

        {/* Submit Button */}
        <div className="w-full flex justify-end mt-4">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-md text-sm font-semibold text-white transition-all"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
