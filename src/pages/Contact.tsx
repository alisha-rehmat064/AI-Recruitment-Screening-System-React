import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

function Contact() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <>
      <main className="page">
        <div className="form-container">
          <h2 className="text-center mb-2">Get in Touch</h2>
          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                required
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                required
                placeholder="jane@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="subject">Subject</label>
              <select
                id="subject"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              >
                <option value="" disabled>Select an option</option>
                <option value="sales">Sales Inquiry</option>
                <option value="support">Technical Support</option>
                <option value="billing">Billing Question</option>
              </select>
            </div>
            <div>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                required
                placeholder="How can we help you?"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>
            <button type="submit" className="lg-button">Send Message</button>
          </form>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Contact;
