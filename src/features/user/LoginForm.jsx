import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../Authentication/AuthProvider";
const apiUrl = import.meta.env.VITE_API;

export default function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(`${apiUrl}/api/login`, { email, password });
      if (data?.token) {
        toast.success("Welcome back! 📓");
        login(data.token);
        navigate("/");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed. Check your credentials.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Title */}
      <div>
        <h2 className="font-hand text-3xl font-bold text-ink">Sign In</h2>
        <div className="mt-1.5 h-0.5 w-16 rounded-full" style={{ background: 'var(--margin)' }} />
      </div>

      {/* Email */}
      <div className="space-y-1">
        <label className="font-hand text-lg font-semibold text-inkFaint">Email address</label>
        <input
          type="email"
          autoComplete="username"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="auth-input"
        />
      </div>

      {/* Password */}
      <div className="space-y-1">
        <label className="font-hand text-lg font-semibold text-inkFaint">Password</label>
        <input
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="••••••••"
          className="auth-input"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="btn-accent w-full py-3 rounded-xl text-base"
      >
        {loading
          ? <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Signing in…
          </span>
          : 'Sign In →'
        }
      </button>

      {/* Register link */}
      <p className="font-hand text-lg text-center text-inkFaint">
        Don&apos;t have an account?{' '}
        <Link to="/signup" className="text-accent font-bold hover:underline">Register</Link>
      </p>
    </form>
  );
}