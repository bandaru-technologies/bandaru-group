import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register, loading, error } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [done, setDone] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const ok = await register(username, password);
    if (ok) {
      setDone(true);
      setTimeout(() => navigate('/login'), 1200);
    }
  }

  return (
    <div className="mx-auto max-w-sm px-4 py-16">
      <h1 className="text-center text-2xl font-bold text-gray-800">Create Account</h1>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <input
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#065f46] focus:outline-none"
        />
        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#065f46] focus:outline-none"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        {done && <p className="text-sm text-green-600">Account created! Redirecting to login…</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-[#065f46] py-2.5 font-semibold text-white disabled:opacity-60"
        >
          {loading ? 'Creating…' : 'Register'}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-500">
        Already have an account? <Link to="/login" className="text-[#065f46] underline">Login</Link>
      </p>
    </div>
  );
}
