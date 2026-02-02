import { useEffect, useState } from "react";

export default function CountdownTimer() {
  const [time, setTime] = useState(10);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let id;
    if (running && time > 0) {
      id = setInterval(() => setTime(t => t - 0.01), 10);
    }
    return () => clearInterval(id);
  }, [running, time]);

  return (
    <div>
      <input disabled={running} value={time.toFixed(2)} />
      <p>{running ? "Running" : time === 0 ? "Completed" : "Paused"}</p>

      <button onClick={()=>setRunning(true)} disabled={running || time===0}>Start</button>
      <button onClick={()=>setRunning(false)}>Pause</button>
      <button onClick={()=>{setTime(10);setRunning(false)}}>Reset</button>

      {time <= 0 && <h3>Time's up!</h3>}
    </div>
  );
}
