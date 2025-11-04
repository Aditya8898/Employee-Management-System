import React from "react";
import Header from "./other/Header";
import CreateTask from "./other/CreateTask";
import AllTask from "./other/AllTask";

const AdminDashboard = (props) => {
  return (
    <div className="min-h-screen w-full bg-[#1C1C1C] text-white p-10">
      <Header changeUser={props.changeUser} />
      <CreateTask />
      <AllTask />

    </div>
  );
};

export default AdminDashboard;
