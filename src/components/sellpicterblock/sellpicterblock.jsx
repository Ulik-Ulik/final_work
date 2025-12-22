import React from "react";
import "./sellblock.css";

function SellBlock({ title, text, imgsrc, bgColor }) {
  return (
    <div className="extra-block" style={{ backgroundColor: bgColor }}>
      <div className="extra-text">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <div className="extra-img">
        <img src={imgsrc} alt="" />
      </div>
    </div>
  );
}

export default SellBlock;