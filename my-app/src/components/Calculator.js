import React, { useState } from "react";
import "./Calculator.css";

export default function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleEqual = () => {
    try {
      setInput(eval(input).toString()); // Simple eval (sirf learning ke liye)
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calc-container">
      <div className="calc-screen">{input || "0"}</div>
      <div className="calc-buttons">
        <button className="btn btn-clear" onClick={handleClear}>C</button>
        <button className="btn" onClick={() => handleClick("/")}>÷</button>
        <button className="btn" onClick={() => handleClick("*")}>×</button>
        <button className="btn" onClick={() => handleClick("-")}>−</button>

        <button className="btn" onClick={() => handleClick("7")}>7</button>
        <button className="btn" onClick={() => handleClick("8")}>8</button>
        <button className="btn" onClick={() => handleClick("9")}>9</button>
        <button className="btn" onClick={() => handleClick("+")}>+</button>

        <button className="btn" onClick={() => handleClick("4")}>4</button>
        <button className="btn" onClick={() => handleClick("5")}>5</button>
        <button className="btn" onClick={() => handleClick("6")}>6</button>
        <button className="btn btn-equal" onClick={handleEqual}>=</button>

        <button className="btn" onClick={() => handleClick("1")}>1</button>
        <button className="btn" onClick={() => handleClick("2")}>2</button>
        <button className="btn" onClick={() => handleClick("3")}>3</button>

        <button className="btn zero" onClick={() => handleClick("0")}>0</button>
        <button className="btn" onClick={() => handleClick(".")}>.</button>
      </div>
    </div>
  );
}
