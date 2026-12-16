import React from "react";
import "./Loader.css";

const Loader = ({
  fullScreen = false,
  text = "Creating something beautiful...",
  size = "medium",
}) => {
  return (
    <div
      className={`kr-loader-wrapper ${fullScreen ? "kr-loader-fullscreen" : ""}`}
    >
      <div className={`kr-loader ${size}`}>
        <div className="kr-loader-ring">
          <span></span>
        </div>

        <div className="kr-loader-brand">KR</div>
      </div>

      {text && <p className="kr-loader-text">{text}</p>}
    </div>
  );
};

export default Loader;
