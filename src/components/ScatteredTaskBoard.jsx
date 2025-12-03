import React, { useMemo } from "react";

export default function ScatteredTaskBoard({ tasks }) {
  // Generate random positions once
  const scatteredTasks = useMemo(() => {
    return tasks.map((task) => ({
      ...task,
      top: Math.random() * 400 + 20, // Increased range: 20px to 420px
      left: Math.random() * 80 + 5, // Increased range: 5% to 85%
      rotation: Math.random() * 40 - 20, // Increased rotation: -20deg to 20deg
    }));
  }, [tasks]);

  return (
    <div className="scattered-board">
      {scatteredTasks.map((task) => (
        <div
          key={task.id}
          className="task-card scattered-card"
          style={{
            top: `${task.top}px`,
            left: `${task.left}%`,
            transform: `rotate(${task.rotation}deg)`,
          }}
        >
          <h3>{task.title}</h3>
        </div>
      ))}
    </div>
  );
}
