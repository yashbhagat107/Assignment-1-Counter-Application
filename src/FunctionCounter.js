import react, { useState } from 'react';

function FunctionCounter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => {
    if (count > 0) setCount(count - 1);
  };

  return (
    <div className="counter-box">
      <h2>Function Component</h2>
      <button onClick={increment}>+</button>
      <span className="count">{count}</span>
      <button onClick={decrement} disabled={count === 0}>-</button>
    </div>
  );
}

export default FunctionCounter;
