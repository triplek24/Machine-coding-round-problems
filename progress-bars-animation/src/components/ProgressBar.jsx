import React, { useEffect, useState } from "react";

const ProgressBar = ({ progress }) => {
  console.log(progress, "UYUYU");
  const [count, setCount] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setCount(progress);
    }, 100);
  }, [progress]);

  return (
    <div className="progress-bar">
      <div
        className="inner"
        style={{
          color: `${count > 5 ? "white" : "black"}`,
          transform: `translateX(${count - 100}%)`,
        }}
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemax={100}
        aria-valuemin={0}
      >
        {progress}%
      </div>
    </div>
  );
};

export default ProgressBar;
