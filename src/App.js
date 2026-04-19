import { useState, useEffect } from "react";

function App() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // 🔹 Load data from localStorage (first time)
  useEffect(() => {
    const savedData = localStorage.getItem("todos");
    if (savedData) {
      setList(JSON.parse(savedData));
    }
  }, []);

  // 🔹 Save data whenever list changes
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(list));
  }, [list]);

  // 🔹 Add / Update Task
  const addTask = () => {
    if (task === "") return;

    if (editIndex !== null) {
      const updatedList = [...list];
      updatedList[editIndex].text = task;
      setList(updatedList);
      setEditIndex(null);
    } else {
      setList([...list, { text: task, completed: false }]);
    }

    setTask("");
  };

  // 🔹 Delete Task
  const deleteTask = (index) => {
    const newList = list.filter((_, i) => i !== index);
    setList(newList);
  };

  // 🔹 Toggle Complete
  const toggleComplete = (index) => {
    const newList = [...list];
    newList[index].completed = !newList[index].completed;
    setList(newList);
  };

  // 🔹 Edit Task
  const editTask = (index) => {
    setTask(list[index].text);
    setEditIndex(index);
  };

  // 🔹 Clear All Tasks
  const clearAll = () => {
    setList([]);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>To-Do App 📝</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <button onClick={clearAll} style={{ marginLeft: "10px" }}>
        Clear All
      </button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {list.map((item, index) => (
          <li key={index} style={{ margin: "10px" }}>
            
            {/* Checkbox */}
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => toggleComplete(index)}
            />

            {/* Task Text */}
            <span
              style={{
                textDecoration: item.completed ? "line-through" : "none",
                margin: "0 10px",
              }}
            >
              {item.text}
            </span>

            {/* Edit */}
            <button onClick={() => editTask(index)}>Edit</button>

            {/* Delete */}
            <button onClick={() => deleteTask(index)}>Delete</button>

          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;