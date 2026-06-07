import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="container">
      <div className="counter-card">

        <h1>🚀 Counter Application</h1>

        <h2>Current Count: {count}</h2>

        <div className="count-circle">
          {count}
        </div>

        <div className="buttons">

          <button
            className="increment"
            onClick={increment}
          >
            +
          </button>

          <button
            className="decrement"
            onClick={decrement}
          >
            -
          </button>

          <button
            className="reset"
            onClick={reset}
          >
            Reset
          </button>

        </div>

      </div>
    </div>
  );
}

export default App;