import React from "react";
import "./infobox.css";
function Block({ title, text, imgsrc, bgColor, direction }) {
  return (
    <div className="block" style={{ backgroundColor: bgColor}}>
          <div>
              <h2>{title}</h2>
              <p>{text}</p>
          </div>
          <div>
              <img src={imgsrc}></img>
          </div>
    </div>

  )
}
export default Block