import { useState } from "react";
import "./App.css";
import { Example1 } from "./components/example 1/example-1";
import { Example2 } from "./components/example 2/example-2";
import { Example3 } from "./components/example 3/example-3";
import { Parent } from "./components/props-drilling/props-drilling";

function App() {
  const [activeTab, setActiveTab] = useState("example1");

  const tabs = [
    { id: "props-drilling", label: "Props Drilling", component: Parent },
    { id: "example1", label: "Shared State Example", component: Example1 },
    { id: "example2", label: "Example 2", component: Example2 },
    { id: "example3", label: "Shopping Cart", component: Example3 },
  ];

  const ActiveComponent = tabs.find((tab) => tab.id === activeTab)?.component;

  return (
    <div className="App app-container">
      <div className="app-content">
        <h1 className="app-title">React Examples</h1>

        <div className="tabs-container">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab-button ${activeTab === tab.id ? "active" : ""}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {ActiveComponent && <ActiveComponent />}
        </div>
      </div>
    </div>
  );
}

export default App;
