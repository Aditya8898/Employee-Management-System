import React from "react";

const TaskListNumber = ({ data }) => {
    if (!data || !data.taskCounts) {
        return (
            <div className="text-white text-lg mt-10">
                Loading task summary...
            </div>
        );
    }

    return (
        <div className="flex mt-10 justify-between gap-5 screen">
            <div className="p-10 rounded-xl py-6 px-9 w-1/2 bg-red-400">
                <h2 className="text-3xl font-semibold">{data.taskCounts.newTask}</h2>
                <h3 className="text-xl font-medium">New Task</h3>
            </div>

            <div className="p-10 rounded-xl py-6 px-9 w-1/2 bg-blue-400">
                <h2 className="text-3xl font-semibold">{data.taskCounts.completed}</h2>
                <h3 className="text-xl font-medium">Completed Task</h3>
            </div>

            <div className="p-10 rounded-xl py-6 px-9 w-1/2 bg-green-400">
                <h2 className="text-3xl font-semibold">{data.taskCounts.failed}</h2>
                <h3 className="text-xl font-medium">Failed Task</h3>
            </div>

            <div className="p-10 rounded-xl py-6 px-9 w-1/2 bg-yellow-400">
                <h2 className="text-3xl font-semibold">{data.taskCounts.active}</h2>
                <h3 className="text-xl font-medium">Active Task</h3>
            </div>
        </div>
    );
};

export default TaskListNumber;
