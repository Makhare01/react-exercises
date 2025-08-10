import React, { useState } from "react";
import { ChildLevel1 } from "./child-level-1";
import "./props-drilling.css";

export const Parent = () => {
  const [userName, setUserName] = useState("John Doe");

  const updateUserName = (newName) => {
    setUserName(newName);
  };

  return (
    <div className="parent-container">
      <h2>🏠 Parent Component</h2>

      <ChildLevel1 userName={userName} updateUserName={updateUserName} />
    </div>
  );
};
