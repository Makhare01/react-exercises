import { useState } from "react";
import "./example-1.css";

const InputA = ({ value, onChange }) => {
  return (
    <div className="example1-input-wrapper">
      <label htmlFor="inputA">Input A: </label>
      <input
        id="inputA"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type here..."
        className="example1-input"
      />
    </div>
  );
};

const InputB = ({ value, onChange }) => {
  return (
    <div className="example1-input-wrapper">
      <label htmlFor="inputB">Input B: </label>
      <input
        id="inputB"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type here..."
        className="example1-input"
      />
    </div>
  );
};

export const Example1 = () => {
  const [sharedValue, setSharedValue] = useState("");

  const handleValueChange = (newValue) => {
    setSharedValue(newValue);
  };

  return (
    <div className="example1-container">
      <h2 className="example1-title">React Shared State Example</h2>

      <div className="example1-description">
        <p className="example1-description-text">
          This example demonstrates shared state between two input components.
          When you type in either input, both inputs will show the same value.
        </p>
      </div>

      <div className="example1-input-container">
        <h3 className="example1-input-title">Synchronized Inputs</h3>

        <InputA value={sharedValue} onChange={handleValueChange} />
        <InputB value={sharedValue} onChange={handleValueChange} />

        <div className="example1-shared-value">
          <strong>Current shared value:</strong> "{sharedValue || "empty"}"
        </div>
      </div>
    </div>
  );
};
