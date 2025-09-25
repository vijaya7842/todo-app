import React, { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import {
  FaClipboardList,
  FaPlusCircle,
  FaInbox,
  FaSun,
  FaUser,
  FaBriefcase,
  FaTrash,
  FaEdit,
} from "react-icons/fa";
import ContextTask from "../context/ContextTask";

function App() {
  const [view, setView] = useState("categories");
  const [completed, setCompleted] = useState({});
  const [editing, setEditing] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [inboxFilter, setInboxFilter] = useState("all");

  const context = useContext(ContextTask);
  const { getTasks, tasks, setTasks, addTask, deleteTask, editTask } = context;

  const formatTasksByCategory = (taskArray) => {
    const categories = { today: [], personal: [], work: [], misc: [] };
    taskArray.forEach((task) => {
      const cat = task.category.toLowerCase();
      if (categories[cat]) {
        categories[cat].push({ ...task });
      }
    });
    return categories;
  };

  useEffect(() => {
    const fetchTasks = async () => {
      await getTasks();
    };
    fetchTasks();
  }, []);

  useEffect(() => {
    if (tasks && Array.isArray(tasks)) {
      setTasks(formatTasksByCategory(tasks));
    }
  }, [tasks]);

  const toggleComplete = (category, index) => {
    const key = `${category}-${index}`;
    setCompleted((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderInboxCards = () => {
    const allTasks = [];
    Object.keys(tasks).forEach((cat) => {
      const catTasks = tasks[cat];
      if (!Array.isArray(catTasks)) return;
      catTasks.forEach((task, index) => {
        const key = `${cat}-${index}`;
        const isCompleted = completed[key] || task.status;

        if (
          (inboxFilter === "completed" && !isCompleted) ||
          (inboxFilter === "pending" && isCompleted)
        )
          return;

        allTasks.push({ category: cat, task, index, isCompleted });
      });
    });

    if (allTasks.length === 0) return <p>No tasks found.</p>;

    return (
      <div className="d-flex flex-column gap-3">
        {allTasks.map(({ category, task, index, isCompleted }) => {
          const key = `${category}-${index}`;
          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02, boxShadow: "0 8px 20px rgba(0,0,0,0.2)" }}
              transition={{ duration: 0.3 }}
              className="card shadow-sm border-0 inbox-card"
              style={{ borderRadius: "12px", backgroundColor: "#FFF2CC" }}
            >
              <div className="card-body d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
                <div className="mb-2 mb-md-0 d-flex align-items-center gap-2">
                  <div
                    className={`custom-checkbox ${isCompleted ? "checked" : ""}`}
                    onClick={() => toggleComplete(category, index)}
                  />
                  <p className="mb-0">{task.title}</p>
                </div>
                <div className="d-flex gap-2 mt-2 mt-md-0">
                  <button
                    className="btn btn-dark btn-sm"
                    onClick={() => {
                      setEditing({
                        category,
                        index,
                        value: task.title,
                        _id: task._id,
                        status: task.status,
                      });
                      setShowModal(true);
                    }}
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="btn btn-dark btn-sm"
                    onClick={async () => {
                      await deleteTask(task._id);
                      await getTasks();
                    }}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="d-flex flex-column vh-100 position-relative">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            TODO
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <span
                  className={`nav-link ${view === "categories" ? "active fw-bold" : ""}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => setView("categories")}
                >
                  <FaClipboardList className="me-1" />
                  Categories
                </span>
              </li>
              <li className="nav-item">
                <span
                  className={`nav-link ${view === "inbox" ? "active fw-bold" : ""}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => setView("inbox")}
                >
                  <FaInbox className="me-1" />
                  Inbox
                </span>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-grow-1 overflow-auto p-3">
        {view === "categories" && (
          <>
            <h4 className="mb-4">Categories</h4>
            <div className="row g-4">
              {Object.entries(tasks).map(([cat, catTasks]) => (
                <div key={cat} className="col-12 col-md-6 col-lg-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{
                      scale: 1.02,
                      boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                    }}
                    transition={{ duration: 0.3 }}
                    className="card shadow-sm border-0 category-card"
                    style={{ borderRadius: "12px", backgroundColor: "#FFF2CC" }}
                  >
                    <div className="card-body rounded">
                      <h5 className="card-title d-flex align-items-center">
                        {cat === "today" && <FaSun className="me-2" />}
                        {cat === "personal" && <FaUser className="me-2" />}
                        {cat === "work" && <FaBriefcase className="me-2" />}
                        {cat === "misc" && <FaClipboardList className="me-2" />}
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </h5>
                      <ul className="list-unstyled mt-3">
                        {Array.isArray(catTasks) &&
                          catTasks.map((task, idx) => (
                            <li key={idx} className="mb-2 d-flex align-items-center gap-2">
                              <div
                                className={`custom-checkbox ${
                                  completed[`${cat}-${idx}`] || task.status ? "checked" : ""
                                }`}
                                onClick={() => toggleComplete(cat, idx)}
                              />
                              <span>{task.title}</span>
                            </li>
                          ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </>
        )}

        {view === "inbox" && (
          <>
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h4 className="mb-0">Inbox</h4>
              <div className="d-flex gap-2 align-items-center">
                <label className="mb-0 fw-bold">Filter:</label>
                <select
                  className="form-select w-auto"
                  value={inboxFilter}
                  onChange={(e) => setInboxFilter(e.target.value)}
                >
                  <option value="all">All</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
            {renderInboxCards()}
          </>
        )}

        {/* Floating Add Button */}
        {view === "categories" && (
          <button
            className="btn btn-dark rounded-circle shadow-lg"
            style={{
              position: "fixed",
              bottom: "30px",
              right: "30px",
              width: "60px",
              height: "60px",
              fontSize: "28px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1100,
            }}
            onClick={() => {
              setEditing(null);
              setShowModal(true);
            }}
          >
            <FaPlusCircle />
          </button>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}
        >
          <div
            className="card p-4 shadow-sm border-0"
            style={{ borderRadius: "12px", backgroundColor: "#FFF2CC", width: "400px" }}
          >
            <h4 className="mb-3 text-center">{editing ? "Edit Task" : "Add New Task"}</h4>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const title = e.target.title.value;
                const category = e.target.category.value;
                if (!title || !category) return;

                try {
                  if (editing && editing._id) {
                    await editTask(editing._id, title, category, editing.status || false);
                  } else {
                    await addTask(title, category);
                  }

                  await getTasks();
                  setShowModal(false);
                  setEditing(null);
                } catch (error) {
                  console.error("Error saving task:", error);
                  alert("Something went wrong while saving the task.");
                }
              }}
            >
              <div className="mb-3">
                <input
                  type="text"
                  name="title"
                  className="form-control"
                  placeholder="Task Title"
                  defaultValue={editing ? editing.value : ""}
                />
              </div>
              <div className="mb-3">
                <select
                  name="category"
                  className="form-select"
                  defaultValue={editing ? editing.category : ""}
                >
                  <option value="">Select Category</option>
                  <option value="today">Today</option>
                  <option value="personal">Personal</option>
                  <option value="work">Work</option>
                  <option value="misc">Miscellaneous</option>
                </select>
              </div>
              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setShowModal(false);
                    setEditing(null);
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-success">
                  {editing ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .category-card, .inbox-card { cursor: pointer; }
        .custom-checkbox {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 2px solid #333;
          display: inline-block;
          position: relative;
          cursor: pointer;
        }
        .custom-checkbox.checked { background-color: #333; }
      `}</style>
    </div>
  );
}

export default App;
