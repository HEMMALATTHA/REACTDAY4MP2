import React from "react";
import TaskList from "./TaskList";

function App() {
  const myTasks = [
    "Finish React assignment",
    "Read about props & state",
    "Practice Git & GitHub",
    "Deploy app to Vercel"
  ];

  return (
    <div>
      <TaskList tasks={myTasks} />
    </div>
  );
}

export default App;
