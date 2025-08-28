import { useState } from "react";
import { post } from "../api";
import { saveUser } from "../session";
import type { User } from "../types";


export default function SignUp() {
  const [form, setForm] = useState({ userName: "", email: "", password: "" });
  const [err, setErr] = useState<string | null>(null);
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    try {
      const r = await post<{ user: User }>("/api/auth/signup", form);
      saveUser(r.user);
      alert("Signed up: " + r.user.userName);
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || "Failed";
      setErr(msg);
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 360, margin: "40px auto", display:"grid", gap:8 }}>
      <h2>Sign Up</h2>
      <input name="userName" placeholder="Username" required onChange={onChange} />
      <input name="email" type="email" placeholder="Email" required onChange={onChange} />
      <input name="password" type="password" placeholder="Password" required minLength={4} onChange={onChange} />
      {err && <p style={{ color: "red" }}>{err}</p>}
      <button type="submit">Create</button>
    </form>
  );
}
