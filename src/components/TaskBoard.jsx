import React from "react";

export default function TaskBoard({ tasks }) {
  return (
    <div className="task-board">
      {tasks.map((task) => (
        <div key={task.id} className="task-card">
          <h3>{task.title}</h3>
          <div className="task-meta">
            <span>{task.category}</span>
            <span>{task.duration}m</span>
          </div>
          {/* Debug info if needed */}
          {/* <div style={{ fontSize: "0.7em", color: "#aaa", marginTop: "5px" }}>
            Int: {task.intensity} | Enj: {task.enjoyment} | Urg: {task.urgency}
          </div> */}
        </div>
      ))}
    </div>
  );
}
