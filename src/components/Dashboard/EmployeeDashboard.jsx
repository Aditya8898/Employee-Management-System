import React from "react";
import Header from "./other/Header";
import TaskListNumber from "./other/TaskListNumber";
import TaskList from "../TaskList/TaskList";

const EmployeeDashboard = (props) => {
    const data = props.data;

    if (!data) {
        return <div className="text-white p-10">Loading employee data...</div>;
    }

    return (
        <div className="p-10 bg-[#1C1C1C] h-screen">
            <Header changeUser={props.changeUser} data={props.data} />
            <TaskListNumber data={props.data} />
            <TaskList data={props.data} />
        </div>
    );
};

export default EmployeeDashboard;
