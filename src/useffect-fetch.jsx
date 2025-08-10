import { useEffect, useState } from "react";

export const UseEffectFetch = () => {
  const [data, setData] = useState(null);
  const [todoId, setTodoId] = useState(1);

  useEffect(() => {
    console.log("fetching data");
    const fetchData = async () => {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/todos/${todoId}`
      );
      const result = await response.json();
      setData(result);
    };
    fetchData();
    setTodoId(2);
  }, [todoId]);

  useEffect(() => {
    console.log("todoId changed to", todoId);
  }, [todoId]);

  return (
    <div>
      <p>{JSON.stringify(data)}</p>

      <button
        onClick={() => {
          setTodoId(2);
        }}
      >
        Get new todo
      </button>
    </div>
  );
};
