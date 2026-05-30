import React from "react";
import "./TaskItem.css";

const TaskItem = (props) => {
  return (
    <div className="task-item">
      <span
        className={props.completed ? "task-text completed" : "task-text"}
        onClick={() => props.onToggle(props.id)}
      >
        {props.text}
      </span>
      <button className="btn-delete" onClick={() => props.onDelete(props.id)}>
        Delete
      </button>
    </div>
  );
};

export default TaskItem;
