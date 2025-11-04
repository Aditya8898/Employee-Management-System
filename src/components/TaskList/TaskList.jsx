import React, { useContext } from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";
import { AuthContext } from "../../context/AuthProvider";

const TaskList = ({ data }) => {
  const { userData, setUserData } = useContext(AuthContext); // ✅ fixed destructuring

  const handleAccept = (task) => {
    const updatedTasks = data.tasks.map((t) =>
      t === task ? { ...t, newTask: false, active: true } : t
    );
    const updatedEmployee = {
      ...data,
      tasks: updatedTasks,
      taskCounts: {
        ...data.taskCounts,
        newTask: data.taskCounts.newTask - 1,
        active: data.taskCounts.active + 1,
      },
    };
    const updatedEmployees = userData.employees.map((emp) =>
      emp.id === data.id ? updatedEmployee : emp
    );
    setUserData({ employees: updatedEmployees });
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
  };

  const handleComplete = (task) => {
    const updatedTasks = data.tasks.map((t) =>
      t === task ? { ...t, active: false, completed: true } : t
    );
    const updatedEmployee = {
      ...data,
      tasks: updatedTasks,
      taskCounts: {
        ...data.taskCounts,
        active: data.taskCounts.active - 1,
        completed: data.taskCounts.completed + 1,
      },
    };
    const updatedEmployees = userData.employees.map((emp) =>
      emp.id === data.id ? updatedEmployee : emp
    );
    setUserData({ employees: updatedEmployees });
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
  };

  const handleFail = (task) => {
    const updatedTasks = data.tasks.map((t) =>
      t === task ? { ...t, active: false, failed: true } : t
    );
    const updatedEmployee = {
      ...data,
      tasks: updatedTasks,
      taskCounts: {
        ...data.taskCounts,
        active: data.taskCounts.active - 1,
        failed: data.taskCounts.failed + 1,
      },
    };
    const updatedEmployees = userData.employees.map((emp) =>
      emp.id === data.id ? updatedEmployee : emp
    );
    setUserData({ employees: updatedEmployees });
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
  };

  return (
    <div
      id="tasklist"
      className="h-[55%] py-5 w-full overflow-x-auto flex items-center justify-start gap-5 flex-nowrap mt-10"
    >
      {data.tasks.map((elem, idx) => {
        if (elem.active) {
          return (
            <AcceptTask
              key={idx}
              data={elem}
              onComplete={handleComplete}
              onFail={handleFail}
            />
          );
        }
        if (elem.newTask) {
          return <NewTask key={idx} data={elem} onAccept={handleAccept} />;
        }
        if (elem.completed) {
          return <CompleteTask key={idx} data={elem} />;
        }
        if (elem.failed) {
          return <FailedTask key={idx} data={elem} />;
        }
        return null; // ✅ fallback
      })}
    </div>
  );
};

export default TaskList;
