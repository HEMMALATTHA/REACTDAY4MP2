import React from "react";

// Functional Component with props
function TaskList({ tasks }) {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>My Task List</h2>
      <ul>
        {tasks.map((task, index) => (
          <li key={index} style={{ marginBottom: "8px" }}>
            {task}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
