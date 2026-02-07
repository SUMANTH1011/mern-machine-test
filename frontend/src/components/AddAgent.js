import { useState } from "react";
import axios from "axios";

export default function AddAgent() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });

  const token = localStorage.getItem("token");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:5000/api/agents/add",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Agent Added");
      setForm({ name: "", email: "", mobile: "", password: "" });
    } catch (err) {
      alert("Error Adding Agent");
    }
  };

  return (
    <div className="card shadow p-4">
      <h5 className="mb-3">Add Agent</h5>
      <form onSubmit={submit}>
        <input className="form-control mb-2" placeholder="Name" required
          value={form.name}
          onChange={(e)=>setForm({...form,name:e.target.value})}
        />
        <input className="form-control mb-2" placeholder="Email" required
          value={form.email}
          onChange={(e)=>setForm({...form,email:e.target.value})}
        />
        <input className="form-control mb-2" placeholder="Mobile (+91...)" required
          value={form.mobile}
          onChange={(e)=>setForm({...form,mobile:e.target.value})}
        />
        <input type="password" className="form-control mb-3" placeholder="Password" required
          value={form.password}
          onChange={(e)=>setForm({...form,password:e.target.value})}
        />
        <button className="btn btn-success w-100">Add Agent</button>
      </form>
    </div>
  );
}
