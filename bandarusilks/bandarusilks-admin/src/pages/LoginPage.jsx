import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage({ onNavigate }) {
  const { login, register, loading, error } = useAuth();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [registerMessage, setRegisterMessage] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setRegisterMessage(null);

    if (mode === 'login') {
      const ok = await login(username, password);
      if (ok) onNavigate('home');
    } else {
      const ok = await register(username, password);
      if (ok) {
        setRegisterMessage('Account created! You can log in now.');
        setMode('login');
      }
    }
  }

  return (
    <section className="mx-auto my-12 flex max-w-md flex-col justify-center rounded-2xl bg-white px-8 py-12 shadow-sm ring-1 ring-gray-100">
      <h2 className="text-center font-serif text-3xl font-semibold text-gray-900">
        {mode === 'login' ? 'Admin Login' : 'Create Account'}
      </h2>
      <p className="mt-1 text-center text-sm text-gray-500">
        Uses the existing JWT auth service running on the Spring Boot backend.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        <input
          required
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="rounded-lg border border-gray-300 px-4 py-2 focus:border-[#065f46] focus:outline-none"
        />
        <input
          required
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="rounded-lg border border-gray-300 px-4 py-2 focus:border-[#065f46] focus:outline-none"
        />

        {error && <p className="text-sm text-red-600">{error}</p>}
        {registerMessage && <p className="text-sm text-emerald-700">{registerMessage}</p>}

        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-[#065f46] px-6 py-3 font-semibold text-white hover:bg-[#047857] disabled:opacity-50"
        >
          {loading ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Register'}
        </button>
      </form>

      <button
        onClick={() => {
          setMode(mode === 'login' ? 'register' : 'login');
          setRegisterMessage(null);
        }}
        className="mt-4 text-sm text-[#065f46] underline"
      >
        {mode === 'login' ? "Don't have an account? Register" : 'Already have an account? Log in'}
      </button>
    </section>
  );
}
