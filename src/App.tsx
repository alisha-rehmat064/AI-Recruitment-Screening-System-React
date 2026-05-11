import { Routes, Route, Link } from 'react-router-dom';
import './index.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import heroBg from './assets/hero-bg.jpg';
import About from './pages/About';
import Candidates from './pages/Candidates';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';
import Jobs from './pages/Jobs';
import Login from './pages/Login';
import Services from './pages/Services';
import Signup from './pages/Signup';

// Home page rendered inline in App since it's the root page
function Home() {
  return (
    <>
      <main className="page">
        <section className="hero-section">
          <h1>The Future of Hiring is Here</h1>
          <p>
            Leverage artificial intelligence to screen candidates instantly and accurately. Say goodbye to manual
            resume parsing.
          </p>
          <div className="hero-actions">
            <Link to="/signup" className="link-button lg-button">Get Started Now</Link>
            <Link to="/services" className="border-button lg-button">Learn More</Link>
          </div>
          <div className="hero-image-wrapper">
            <img src={heroBg} alt="AI Recruitment Illustration" />
          </div>
        </section>

        <h2 className="text-center">Why Choose AI Recruiter?</h2>

        <div className="card-container">
          <div className="card">
            <div className="card-icon">⚡</div>
            <h3>Instant Screening</h3>
            <p>Our algorithms analyze thousands of resumes in seconds, ranking candidates based on role requirements.</p>
            <div className="card-actions">
              <Link to="/services">Explore Feature →</Link>
            </div>
          </div>

          <div className="card">
            <div className="card-icon">🎯</div>
            <h3>High Accuracy</h3>
            <p>Reduce bias and human error. Our AI matches candidates with high precision using NLP techniques.</p>
            <div className="card-actions">
              <Link to="/services">Explore Feature →</Link>
            </div>
          </div>

          <div className="card">
            <div className="card-icon">📊</div>
            <h3>Actionable Insights</h3>
            <p>View detailed analytics and visualizations of your candidate pool on an intuitive dashboard.</p>
            <div className="card-actions">
              <Link to="/dashboard">View Dashboard →</Link>
            </div>
          </div>
        </div>
      </main>

      <Footer full />
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/candidates" element={<Candidates />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/services" element={<Services />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </>
  );
}

export default App;
