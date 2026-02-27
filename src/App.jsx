import { useState } from "react";

function UserCard({ name, role }) {
  return (
    <>
      <h2>{name}</h2>
      <p>{role}</p>
    </>
  );
}

function App() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    setCount(count - 1);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>React Week 6 Task</h1>

      <h3>Counter Example</h3>
      <p>Count: {count}</p>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease} style={{ marginLeft: "10px" }}>
        Decrease
      </button>

      <hr />

      <h3>User Card Component</h3>
      <UserCard name="Idara Ubong" role="Frontend Intern" />
    </div>
  );
}

export default App;