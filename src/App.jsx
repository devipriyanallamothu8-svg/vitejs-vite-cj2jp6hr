import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
    const [task, setTask] = useState("");

      const addTask = () => {
          if (!task) return;

              setTasks([...tasks, { id: Date.now(), text: task }]);
                  setTask("");
                    };

                      const deleteTask = (id) => {
                          setTasks(tasks.filter((t) => t.id !== id));
                            };

                              return (
                                  <div style={{ padding: "20px" }}>
                                        <h1>Task Manager</h1>

                                              <input
                                                      value={task}
                                                              onChange={(e) => setTask(e.target.value)}
                                                                      placeholder="Enter task"
                                                                            />

                                                                                  <button onClick={addTask}>Add Task</button>

                                                                                        {tasks.map((t) => (
                                                                                                <div key={t.id}>
                                                                                                          {t.text}
                                                                                                                    <button onClick={() => deleteTask(t.id)}>
                                                                                                                                Delete
                                                                                                                                          </button>
                                                                                                                                                  </div>
                                                                                                                                                        ))}
                                                                                                                                                            </div>
                                                                                                                                                              );
                                                                                                                                                              }
