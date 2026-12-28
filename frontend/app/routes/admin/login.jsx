import { useState } from "react";
import { useNavigate } from "react-router";
import { api } from "../../services/api";
import Button from "../../components/ui/Button";
import Logo from "../../components/layout/Logo";
import { adminMeta as meta, errorText } from "./shared";
export { meta };

export default function Login() {
  const [state, setState] = useState({});
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    setState({ busy: true });
    api.post("/auth/login", Object.fromEntries(new FormData(e.target)))
      .then(() => navigate("/admin"))
      .catch((err) => setState({ error: errorText(err) }));
  };
  return (
    <main className="grid min-h-dvh place-items-center bg-navy p-5">
      <form method="post" onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8">
        <Logo />
        <h1 className="text-2xl font-extrabold">Admin sign in</h1>
        <label className="block">Email<input className="input" name="email" type="email" autoComplete="username" required /></label>
        <label className="block">Password<input className="input" name="password" type="password" autoComplete="current-password" maxLength="72" required /></label>
        {state.error && <p role="alert" className="text-red-700">{state.error}</p>}
        <Button type="submit" className="w-full" disabled={state.busy}>{state.busy ? "Signing in…" : "Sign in"}</Button>
      </form>
    </main>
  );
}
