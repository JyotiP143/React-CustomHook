import "../App.css";
import { useCounter } from "../hooks/useCounter";

const Counter = () => {
  const { count, increment, decrement, reset } = useCounter(5);

  return (
    <div className="counter-card">
      <h1 className="title">Counter App</h1>

      <div className="count-display">{count}</div>

      <div className="btn-group">
        <button className="btn btn-inc" onClick={increment}>+</button>
        <button className="btn btn-dec" onClick={decrement}>-</button>
        <button className="btn btn-reset" onClick={reset}>Reset</button>
      </div>
    </div>
  );
};

export default Counter;
