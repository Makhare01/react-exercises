import { useState } from "react";

export const DeepestChild = ({ userName, updateUserName }) => {
  const [inputValue, setInputValue] = useState("");

  const handleNameChange = () => {
    if (inputValue.trim()) {
      updateUserName(inputValue);
      setInputValue("");
    }
  };

  return (
    <div className="deepest-child">
      <h6>🎯 Deepest Child (Level 4)</h6>
      <p>
        <strong>Received userName:</strong> {userName}
      </p>

      <div className="interactive-controls">
        <h6>🔧 Interactive Control:</h6>

        <div className="input-group">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter new name"
            className="name-input"
          />
          <button onClick={handleNameChange} className="update-button">
            Update Name
          </button>
        </div>
      </div>
    </div>
  );
};
