import React, { useState } from "react";
import ContextTask from "./ContextTask";

const StateTask = ({ children }) => {
  const host = "http://localhost:5000" 
  const token = localStorage.getItem("token");

  const [tasks, setTasks] = useState([]);

  // Fetch tasks
  const getTasks = async () => {
    try {
      const res = await fetch(`${host}/api/gettask`, { // Correct route
        method: "GET",
        headers: { 
          "Content-Type": "application/json", 
          Authorization: `Bearer ${token}` 
        },
      });
      const json = await res.json();
      if (json.success) {
        setTasks(json.data );
        console.log(json.data)
      }
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
    }
  };

  // Add task
const addTask = async (title, category) => {
  try {
    const res = await fetch(`${host}/api/addtask`, { 
      method: "POST",
      headers: { 
        "Content-Type": "application/json", 
        Authorization: `Bearer ${token}` 
      },
      body: JSON.stringify({ title, category }),
    });
    const json = await res.json();
    if (json.success) {
      // category in lowercase to match your tasks state keys
      const cat = category.toLowerCase();
      setTasks((prev) => ({
        ...prev,
        [cat]: [...(prev[cat] || []), json.data], // add new task to correct category array
      }));
    }
  } catch (err) {
    console.error("Failed to add task:", err);
  }
};


  // Delete task
  const deleteTask = async (id) => {
  try {
    const res = await fetch(`${host}/api/deletetask/${id}`, {
      method: "DELETE",
      headers: { 
        "Content-Type": "application/json", 
        Authorization: `Bearer ${token}` 
      },
    });
    const json = await res.json();

    if (json.success) {
      // Update tasks grouped by category
      setTasks((prev) => {
        const newTasks = { ...prev };
        Object.keys(newTasks).forEach((cat) => {
          newTasks[cat] = newTasks[cat].filter((task) => task._id !== id);
        });
        return newTasks;
      });
    }
  } catch (err) {
    console.error("Failed to delete task:", err);
  }
};


  // Edit task
const editTask = async (id, title, category, status) => {
  try {
    const res = await fetch(`${host}/api/updatetask/${id}`, {
      method: "PUT",
      headers: { 
        "Content-Type": "application/json", 
        Authorization: `Bearer ${token}` 
      },
      body: JSON.stringify({ title, category, status }),
    });
    const json = await res.json();

    if (json.success) {
      setTasks((prev) => {
        const newTasks = { ...prev };
        Object.keys(newTasks).forEach((cat) => {
          newTasks[cat] = newTasks[cat].map((task) =>
            task._id === id ? json.task : task
          );
        });
        return newTasks;
      });
    }
  } catch (err) {
    console.error("Failed to edit task:", err);
  }
};


  return (
    <ContextTask.Provider value={{ tasks, getTasks, addTask, deleteTask, editTask , setTasks}}>
      {children}
    </ContextTask.Provider>
  );
};

export default StateTask;
