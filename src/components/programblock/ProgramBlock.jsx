import React from "react";
import "./programblock.css";

function ProgramBlock({ title, text, imgsrc, items, bgColor }) {
  return (
    <div className="program-block" style={{ backgroundColor: bgColor }}>
      <div className="program-text">
        <h2>{title}</h2>
        <p>{text}</p>
        <ul className="program-items">
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="program-img">
        <img src={imgsrc} alt="" />
      </div>
    </div>
  );
}

export default ProgramBlock;