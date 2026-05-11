import Footer from '../components/Footer';

function Services() {
  return (
    <>
      <main className="page">
        <div className="page-header">
          <h1>Our Services</h1>
          <p>Discover how our AI-powered features can transform your hiring process.</p>
        </div>

        <div className="card-container">
          <div className="card" id="screening">
            <div className="card-icon">📄</div>
            <h3>Resume Screening</h3>
            <p>
              Our core NLP engine extracts skills, experience, and education from thousands of resumes
              simultaneously, ranking them against your job description.
            </p>
          </div>

          <div className="card" id="interviews">
            <div className="card-icon">🤖</div>
            <h3>AI Initial Interviews</h3>
            <p>
              Conduct automated chat or voice-based preliminary interviews to assess basic competencies and
              cultural fit before a human recruiter steps in.
            </p>
          </div>

          <div className="card">
            <div className="card-icon">📈</div>
            <h3>Predictive Analytics</h3>
            <p>
              Forecast candidate success and retention rates based on historical data and advanced machine
              learning models.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Services;
