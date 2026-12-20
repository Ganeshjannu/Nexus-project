import React, { useState } from "react";
import { supabase } from "../lib/supabase";

export default function AuthScreen({ configured }) {
  const [mode, setMode] = useState("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");
    if (!configured || !supabase) return;
    setBusy(true);
    try {
      if (mode === "signup") {
        const { data, error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: name.trim() } },
        });
        if (authError) throw authError;
        if (!data.session) {
          setNotice("Account created. Check your email to confirm your address, then sign in.");
        } else {
          setNotice("Your account is ready.");
        }
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
        if (authError) throw authError;
      }
    } catch (err) {
      setError(err.message || "Authentication failed. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#f7f8fb" }}>
      <section style={{ width: "min(100%, 440px)", background: "#fff", border: "1px solid #e5e7eb", borderRadius: 18, padding: 32, boxShadow: "0 16px 48px rgba(15,23,42,.08)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
          <span style={{ width: 36, height: 36, display: "grid", placeItems: "center", borderRadius: 11, background: "#155eef", color: "#fff", fontWeight: 700 }}>N</span>
          <strong style={{ fontSize: 20, color: "#111827" }}>Nexus</strong>
        </div>
        <h1 style={{ fontSize: 26, margin: "0 0 8px", color: "#111827" }}>{mode === "signin" ? "Welcome back" : "Create your account"}</h1>
        <p style={{ color: "#667085", margin: "0 0 24px", lineHeight: 1.5 }}>Sign in to access your workspace and projects.</p>
        {!configured ? (
          <div style={{ padding: 14, background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 10, color: "#9a3412", lineHeight: 1.5 }}>
            Supabase environment variables are missing. Copy <code>.env.example</code> to <code>.env.local</code>, then restart the Vite development server.
          </div>
        ) : (
          <form onSubmit={submit} style={{ display: "grid", gap: 14 }}>
            {mode === "signup" && <label style={{ display: "grid", gap: 6, color: "#344054", fontSize: 13, fontWeight: 600 }}>Full name<input required value={name} onChange={e => setName(e.target.value)} autoComplete="name" style={fieldStyle}/></label>}
            <label style={{ display: "grid", gap: 6, color: "#344054", fontSize: 13, fontWeight: 600 }}>Email<input required type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" style={fieldStyle}/></label>
            <label style={{ display: "grid", gap: 6, color: "#344054", fontSize: 13, fontWeight: 600 }}>Password<input required minLength={8} type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete={mode === "signin" ? "current-password" : "new-password"} style={fieldStyle}/></label>
            {error && <p role="alert" style={{ margin: 0, color: "#b42318", fontSize: 13 }}>{error}</p>}
            {notice && <p role="status" style={{ margin: 0, color: "#067647", fontSize: 13 }}>{notice}</p>}
            <button disabled={busy} type="submit" style={{ border: 0, borderRadius: 9, background: "#155eef", color: "#fff", padding: "12px 16px", fontWeight: 600, cursor: busy ? "wait" : "pointer" }}>{busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}</button>
          </form>
        )}
        {configured && <button type="button" onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setError(""); setNotice(""); }} style={{ marginTop: 18, border: 0, background: "transparent", color: "#155eef", fontWeight: 600, cursor: "pointer" }}>
          {mode === "signin" ? "New to Nexus? Create an account" : "Already have an account? Sign in"}
        </button>}
      </section>
    </main>
  );
}

const fieldStyle = {
  border: "1px solid #d0d5dd",
  borderRadius: 8,
  padding: "11px 12px",
  font: "inherit",
  color: "#101828",
  outlineColor: "#155eef",
};
