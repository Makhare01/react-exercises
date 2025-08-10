import { useEffect, useState } from "react";

export const LifecycleDemo = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("🟢 Component mounted (equivalent to componentDidMount)");

    return () => {
      console.log(
        "🔴 Component unmounted (equivalent to componentWillUnmount)"
      );
    };
  }, []);

  useEffect(() => {
    console.log("🟡 Component updated - count changed to:", count);
  }, [count]);

  useEffect(() => {
    console.log("🟣 Component rendered (runs on every render)");
  });

  return (
    <div
      style={{
        padding: "20px",
        border: "2px solid #333",
        borderRadius: "8px",
        margin: "20px",
      }}
    >
      <h2>useEffect Lifecycle Demo</h2>

      <div style={{ marginBottom: "20px" }}>
        <p>
          Current count: <strong>{count}</strong>
        </p>
        <button
          onClick={() => setCount(count + 1)}
          style={{
            padding: "8px 16px",
            marginRight: "10px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Increment Count
        </button>
      </div>

      <div
        style={{
          backgroundColor: "#f8f9fa",
          padding: "15px",
          borderRadius: "4px",
        }}
      >
        <h3>Component is mounted!</h3>
        <p>Check the browser console to see lifecycle logs:</p>
        <ul style={{ textAlign: "left" }}>
          <li>
            🟢 <strong>Mount:</strong> Runs once when component first appears
          </li>
          <li>
            🟡 <strong>Update:</strong> Runs when count state changes
          </li>
          <li>
            🟣 <strong>Render:</strong> Runs on every render
          </li>
          <li>
            🔴 <strong>Unmount:</strong> Runs when component is removed (click
            "Unmount Component" button above)
          </li>
        </ul>
      </div>

      <UseEffectFetch />
    </div>
  );
};
