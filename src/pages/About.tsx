import Footer from '../components/Footer';

function About() {
  return (
    <>
      <main className="page">
        <div className="page-header">
          <h1>About AI Recruiter</h1>
          <p>We are on a mission to eliminate bias and inefficiency in hiring.</p>
        </div>

        <div className="about-card">
          <h2>Our Story</h2>
          <p>
            Founded in 2025, AI Recruiter was built by a team of HR professionals and AI engineers who saw the flaws
            in traditional resume parsing systems. We set out to create a tool that not only matches keywords but
            truly understands context and potential.
          </p>

          <h2>Our Values</h2>
          <ul>
            <li>
              <p>
                <strong>Fairness:</strong> We continuously audit our algorithms to ensure diverse and unbiased
                candidate selection.
              </p>
            </li>
            <li>
              <p>
                <strong>Efficiency:</strong> Time is money. We reduce time-to-hire by 70%.
              </p>
            </li>
            <li>
              <p>
                <strong>Security:</strong> Candidate data privacy is our top priority.
              </p>
            </li>
          </ul>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default About;
