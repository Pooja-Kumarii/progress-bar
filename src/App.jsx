import { useState, useEffect } from "react";

const App = () => {
  // useState to manage percentage
  const [percentage, setPercentage] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  // useEffect to handle progression logic
  useEffect(() => {
    // Only run when isRunning is true and not yet complete
    if (!isRunning || isComplete) return;

    // If already at 100, mark complete
    if (percentage >= 100) {
      setIsComplete(true);
      setIsRunning(false);
      return;
    }

    // setInterval increments percentage every 60ms
    const interval = setInterval(() => {
      setPercentage((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 60);

    // Cleanup: clear interval when effect re-runs or component unmounts
    return () => clearInterval(interval);

  }, [isRunning, percentage, isComplete]); // dependencies

  // Start button
  const handleStart = () => {
    if (isComplete) return;
    setIsRunning(true);
  };

  // Reset button
  const handleReset = () => {
    setPercentage(0);
    setIsRunning(false);
    setIsComplete(false);
  };

  return (
    <div className="card">
      <h1>📊 Progress Bar</h1>
      <p>Watch the progress go from 0% to 100%</p>

      {/* Progress Bar Track */}
      <div className="progress-track">
        <div
          className={`progress-fill ${isComplete ? "complete" : ""}`}
          style={{ width: `${percentage}%` }}
        >
          {percentage > 10 && (
            <span className="progress-fill-text">{percentage}%</span>
          )}
        </div>
      </div>

      {/* Percentage Number */}
      <div className="percentage">{percentage}%</div>

      {/* Status: Loading or Complete */}
      <div className={`status ${isComplete ? "complete" : ""}`}>
        {isComplete ? "✅ Complete!" : isRunning ? "⏳ Loading..." : "Click Start"}
      </div>

      {/* Buttons */}
      <div className="btn-row">
        <button
          className="btn btn-start"
          onClick={handleStart}
          disabled={isRunning || isComplete}
        >
          Start
        </button>
        <button
          className="btn btn-reset"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default App;
