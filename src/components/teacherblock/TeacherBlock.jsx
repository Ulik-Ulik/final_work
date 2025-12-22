import React from "react";
import "./teacherblock.css";

function TeacherBlock({ name, bio, imgsrc, bgColor }) {
  return (
    <div className="teacher-block" style={{ backgroundColor: bgColor }}>
      <div className="teacher-img">
        <img src={imgsrc} alt={name} />
      </div>
      <div className="teacher-info">
        <h2>{name}</h2>
        <p>{bio}</p>
      </div>
    </div>
  );
}

export default TeacherBlock;