import Footer from '../components/Footer';

const jobs = [
  { title: 'Senior Frontend Developer', dept: 'Engineering', location: 'Remote', applicants: 42, buttonClass: 'sm-button' },
  { title: 'Marketing Director', dept: 'Marketing', location: 'New York, NY', applicants: 18, buttonClass: 'sm-button border-button' },
  { title: 'Data Scientist', dept: 'AI Labs', location: 'San Francisco, CA', applicants: 89, buttonClass: 'sm-button border-button' },
];

function Jobs() {
  return (
    <>
      <main className="page">
        <div className="page-header">
          <h1>Active Job Postings</h1>
          <p>Manage the roles you are currently hiring for.</p>
        </div>

        <div className="card-container">
          {jobs.map((job) => (
            <div className="card job-card" key={job.title}>
              <div className="flex-between">
                <div>
                  <h3>{job.title}</h3>
                  <p className="mb-0">Department: {job.dept} | {job.location}</p>
                </div>
                <button className={job.buttonClass}>View Applicants ({job.applicants})</button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-2">
          <button className="lg-button success-button">Create New Job Post</button>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Jobs;
