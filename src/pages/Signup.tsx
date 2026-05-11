import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullname: '', company: '', email: '', password: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <>
      <main className="page">
        <div className="form-container">
          <h2 className="text-center mb-2">Create an Account</h2>
          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="fullname">Full Name</label>
              <input
                type="text"
                id="fullname"
                required
                placeholder="John Doe"
                value={form.fullname}
                onChange={(e) => setForm({ ...form, fullname: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="company">Company Name</label>
              <input
                type="text"
                id="company"
                placeholder="Acme Corp"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                required
                placeholder="john@example.com"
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
                placeholder="Create a strong password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <button type="submit" className="lg-button">Register</button>
          </form>
          <p className="text-center mt-2">
            Already have an account? <Link to="/login">Sign in here</Link>
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Signup;
