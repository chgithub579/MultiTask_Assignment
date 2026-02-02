import { useState } from "react";

const names = ["Manjula", "Rohit", "Sumanth", "Anjali", "Raman"];

export default function SearchList() {
  const [q, setQ] = useState("");

  const filtered = names.filter(n =>
    n.toLowerCase().includes(q.toLowerCase())
  );

  const highlight = (text) =>
    text.split(new RegExp(`(${q})`, "gi")).map((p,i) =>
      p.toLowerCase() === q.toLowerCase()
        ? <b key={i}>{p}</b>
        : p
    );

  return (
    <div>
      <input onChange={e=>setQ(e.target.value)} />
      <p>Results: {filtered.length}</p>

      {filtered.length === 0 && <p>No matches found</p>}
      {filtered.map(n => <div key={n}>{highlight(n)}</div>)}
    </div>
  );
}
