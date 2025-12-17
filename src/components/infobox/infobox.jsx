import React from "react";
function Block({ title, text, imgsrc, bgColor }) {
  return (
    <section
      className="block"
      style={{ backgroundColor: bgColor }}
    >
    <div>
        <div>
            <h2>{title}</h2>
            <p>{text}</p>
        </div>
        <div>
            <img src="{imgsrc}"></img>
        </div>

       
    </div>
     </section>

  )
}
export default Block