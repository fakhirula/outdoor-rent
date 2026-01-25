import { useAuth } from '../../hooks/useAuth';
import { useState } from "react";
import { Navigate, useLocation } from "react-router-dom";

export default function Login() {
  const { login, token, logout, user } = useAuth();
  const location = useLocation();
  const [error, setError] = useState<string | null>(null);

  if (token) {
    const from = (location.state as any)?.from ?? "/admin";
    return <Navigate to={from} replace />;
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "");
    const password = String(fd.get("password") || "");
    try {
      await login(email, password);
      setError(null);
    } catch (e) {
      setError(String(e));
    }
  };

  return (
    <section className="mx-auto max-w-md px-4 py-8">
      <div className="card p-6">
        <h2 className="text-2xl font-semibold">Login</h2>
        <p className="text-sm text-white/60">Access your rentals, payments, atau admin dashboard.</p>
        {error && <p className="mt-3 text-gray-200">{error}</p>}
        <form onSubmit={onSubmit} className="mt-4 grid grid-cols-1 gap-3">
          <div>
            <label className="label-text">Email</label>
            <input name="email" type="email" className="input input-bordered rounded-none w-full" placeholder="you@example.com" required />
          </div>
          <div>
            <label className="label-text">Password</label>
            <input name="password" type="password" className="input input-bordered rounded-none w-full" placeholder="••••••••" required />
          </div>
          <div className="flex gap-2">
            <button className="btn btn-primary rounded-none" type="submit">Login</button>
          </div>
          {user && (
            <p className="text-xs text-white/70">Masuk sebagai {user.name} ({user.email})</p>
          )}
        </form>
      </div>
    </section>
  );
}
