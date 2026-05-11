import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', remember: false });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <>
      <main className="page">
        <div className="form-container">
          <h2 className="text-center mb-2">Welcome Back</h2>
          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                required
                placeholder="admin@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                required
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <div className="form-row">
              <label className="text-sm-400">
                <input
                  type="checkbox"
                  className="w-auto mr-5"
                  checked={form.remember}
                  onChange={(e) => setForm({ ...form, remember: e.target.checked })}
                />
                {' '}Remember me
              </label>
              <a href="#" className="text-sm">Forgot Password?</a>
            </div>
            <button type="submit" className="lg-button">Sign In</button>
          </form>
          <p className="text-center mt-2">
            Don't have an account? <Link to="/signup">Sign up here</Link>
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Login;
