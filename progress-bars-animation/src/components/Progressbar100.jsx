import React, { useEffect, useState } from "react";

const Progressbar100 = ({ progress }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count < 100) {
      const timer = setTimeout(() => setCount(count + 1), 100);
      return () => clearInterval(timer);
    }
  }, [count]);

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
        {count}%
      </div>
    </div>
  );
};

export default Progressbar100;
