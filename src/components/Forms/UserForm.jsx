import { useState } from "react";

export default function UserForm() {
  const [form, setForm] = useState({ name:"", email:"", id:"", password:"" });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const [submitted, setSubmitted] = useState(null);

  const validate = () => {
    let e = {};
    if (!form.name) e.name = "Required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    if (!form.id) e.id = "Required";
    if (!form.password) e.password = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = e => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(form);
    setForm({ name:"", email:"", id:"", password:"" });
  };

  return (
    <form onSubmit={submit}>
      {["name","email","id"].map(f => (
        <div key={f}>
          <input
            placeholder={f}
            value={form[f]}
            onChange={e => setForm({...form,[f]:e.target.value})}
          />
          {errors[f]}
        </div>
      ))}

      <input
        type={show ? "text" : "password"}
        value={form.password}
        onChange={e => setForm({...form,password:e.target.value})}
      />
      <button type="button" onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>

      <button>Submit</button>

      {submitted && <pre>{JSON.stringify(submitted, null, 2)}</pre>}
    </form>
  );
}
