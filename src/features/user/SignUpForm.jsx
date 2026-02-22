import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
const apiUrl = import.meta.env.VITE_API;

export default function SignUpForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      // Backend expects: { email, firstName, lastName, password }
      // Returns: { token }
      const { data } = await axios.post(`${apiUrl}/api/signup`, {
        email, firstName, lastName, password,
      });
      if (data?.token) {
        localStorage.setItem('token', data.token);
        toast.success("Account created! Welcome 📓");
        navigate("/");
      } else {
        toast.error("Signup failed — no token received.");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed. Try again.");
    } finally {
      setLoading(false);
    }
  }

  const Field = ({ label, type = "text", value, onChange, placeholder, autoComplete }) => (
    <div className="space-y-0.5">
      <label className="font-hand text-base font-semibold text-inkFaint">{label}</label>
      <input
        type={type}
        required
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="auth-input"
      />
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Title */}
      <div>
        <h2 className="font-hand text-3xl font-bold text-ink">Create Account</h2>
        <div className="mt-1.5 h-0.5 w-20 rounded-full" style={{ background: 'var(--margin)' }} />
      </div>

      <Field label="Email address" type="email" value={email} onChange={e => setEmail(e.target.value)}
        placeholder="your@email.com" autoComplete="email" />

      <div className="grid grid-cols-2 gap-3">
        <Field label="First name" value={firstName} onChange={e => setFirstName(e.target.value)}
          placeholder="John" autoComplete="given-name" />
        <Field label="Last name" value={lastName} onChange={e => setLastName(e.target.value)}
          placeholder="Doe" autoComplete="family-name" />
      </div>

      <Field label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)}
        placeholder="••••••••" autoComplete="new-password" />

      <button type="submit" disabled={loading} className="btn-accent w-full py-3 rounded-xl text-base">
        {loading
          ? <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Creating account…
          </span>
          : 'Sign Up →'
        }
      </button>

      <p className="font-hand text-lg text-center text-inkFaint">
        Already have an account?{' '}
        <Link to="/login" className="text-accent font-bold hover:underline">Login</Link>
      </p>
    </form>
  );
}
