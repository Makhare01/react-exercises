import { useState } from "react";
import { ChildComponent } from "./child-component";
import "./example-2.css";

export const Example2 = () => {
  const [showFirstChild, setShowFirstChild] = useState(false);
  const [showSecondChild, setShowSecondChild] = useState(false);
  const [showThirdChild, setShowThirdChild] = useState(false);

  return (
    <div className="example3-container">
      <h1>Props Lifting Example</h1>
      <p className="example3-description">
        This example demonstrates how state is "lifted up" to the parent
        component and shared with child components through props.
      </p>

      <div className="toggle-buttons-container">
        <button
          onClick={() => setShowFirstChild(!showFirstChild)}
          className={`toggle-button ${showFirstChild ? "active" : ""}`}
        >
          {showFirstChild ? "Hide" : "Show"} First Child
        </button>

        <button
          onClick={() => setShowSecondChild(!showSecondChild)}
          className={`toggle-button ${showSecondChild ? "active" : ""}`}
        >
          {showSecondChild ? "Hide" : "Show"} Second Child
        </button>

        <button
          onClick={() => setShowThirdChild(!showThirdChild)}
          className={`toggle-button ${showThirdChild ? "active" : ""}`}
        >
          {showThirdChild ? "Hide" : "Show"} Third Child
        </button>
      </div>

      <ChildComponent
        isVisible={showFirstChild}
        title="First Child Component"
        content="This child component is controlled by the parent's state. The visibility is managed through props lifting."
      />

      <ChildComponent
        isVisible={showSecondChild}
        title="Second Child Component"
        content="Another child component that receives its visibility state from the parent component via props."
      />

      <ChildComponent
        isVisible={showThirdChild}
        title="Third Child Component"
        content="The parent component lifts the state up and shares it with all child components through props."
      />
    </div>
  );
};
