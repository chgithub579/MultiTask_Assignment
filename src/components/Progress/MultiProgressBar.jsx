import { useState } from "react";

export default function MultiProgressBar() {
  const [values, setValues] = useState([0, 0, 0]);

  const update = (i, v) => {
    const val = Math.min(100, Math.max(0, Number(v)));
    const copy = [...values];
    copy[i] = val;
    setValues(copy);
  };

  const avg = values.reduce((a,b)=>a+b,0) / values.length;

  return (
    <div>
      {values.map((v,i)=>(
        <input key={i} type="number" value={v} onChange={e=>update(i,e.target.value)} />
      ))}

      <div style={{ width:"100%", background:"#ddd" }}>
        <div
          style={{
            width:`${avg}%`,
            height:20,
            background: avg < 40 ? "red" : avg > 70 ? "green" : "orange"
          }}
        />
      </div>

      {values.map((v,i)=>(
        <div key={i} style={{ width:`${v}%`, background:"blue", height:8 }} />
      ))}
    </div>
  );
}
