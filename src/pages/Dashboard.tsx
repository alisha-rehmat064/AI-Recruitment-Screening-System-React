import { Link } from 'react-router-dom';
import avatarImg from '../assets/avatar.jpg';
import Footer from '../components/Footer';

const barData = [
  { label: 'Jan', heightClass: 'bar-40' },
  { label: 'Feb', heightClass: 'bar-60' },
  { label: 'Mar', heightClass: 'bar-30' },
  { label: 'Apr', heightClass: 'bar-80' },
  { label: 'May', heightClass: 'bar-50' },
  { label: 'Jun', heightClass: 'bar-90' },
];

const recentApps = [
  { name: 'Alice Johnson', position: 'Senior Frontend Developer', score: '98%' },
  { name: 'Bob Smith', position: 'Data Scientist', score: '85%' },
  { name: 'Diana Miller', position: 'Backend Engineer', score: '91%' },
];

const activityFeed = [
  { icon: '📄', text: 'AI parsed 45 new resumes for Senior Frontend Developer.', time: '10 minutes ago' },
  { icon: '✅', text: 'Diana Miller was automatically shortlisted (Score: 91%).', time: '2 hours ago' },
  { icon: '📅', text: 'Interview scheduled with Alice Johnson.', time: 'Yesterday, 3:00 PM' },
  { icon: '📢', text: 'New Job Post "Marketing Director" went live.', time: 'Yesterday, 9:00 AM' },
];

function Dashboard() {
  return (
    <>
      <main className="page">
        <div className="page-header">
          <h1>Admin Dashboard</h1>
          <p>Manage your candidate database records below.</p>
        </div>

        {/* Stat Cards */}
        <div className="dashboard-grid">
          <div className="card">
            <div className="card-icon">📂</div>
            <h3>Total Candidates</h3>
            <h2>1,245</h2>
            <p>Active profiles in the database.</p>
            <div className="card-actions">
              <Link to="/candidates" className="sm-button">View All</Link>
            </div>
          </div>

          <div className="card">
            <div className="card-icon">⚡</div>
            <h3>AI Shortlisted</h3>
            <h2>342</h2>
            <p>Candidates scoring above 85%.</p>
            <div className="card-actions">
              <button className="sm-button success-button">Review Matches</button>
            </div>
          </div>

          <div className="card">
            <div className="card-icon">⏱️</div>
            <h3>Pending Review</h3>
            <h2>89</h2>
            <p>Awaiting manual confirmation.</p>
            <div className="card-actions">
              <button className="sm-button border-button">Process Now</button>
            </div>
          </div>

          <div className="card">
            <div className="card-icon">💼</div>
            <h3>Active Jobs</h3>
            <h2>14</h2>
            <p>Positions currently hiring.</p>
            <div className="card-actions">
              <Link to="/jobs" className="sm-button border-button">Manage Jobs</Link>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions-panel">
          <h3 className="mb-0 mr-5">Quick Actions:</h3>
          <button className="sm-button">Schedule Interview</button>
          <button className="sm-button border-button">Generate Report</button>
          <button className="sm-button success-button">Invite Candidate</button>
          <Link to="/jobs" className="sm-button">Post New Job</Link>
        </div>

        {/* Main Content Grid */}
        <div className="dashboard-content-grid">
          {/* Left Column */}
          <div className="dashboard-main">
            <div className="chart-container mt-0">
              <h2>Candidates Processed (Monthly)</h2>
              <div className="bars-wrapper">
                {barData.map((bar) => (
                  <div className="bar-item" key={bar.label}>
                    <div className={`bar ${bar.heightClass}`}></div>
                    <span className="bar-label">{bar.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <h3 className="mt-2 mb-1">Recent Applications</h3>
            <div className="table-container">
              <table className="candidates-table w-full">
                <thead>
                  <tr>
                    <th className="col-name">Candidate Name</th>
                    <th className="col-pos">Position Applied</th>
                    <th className="col-score">AI Score</th>
                  </tr>
                </thead>
                <tbody>
                  {recentApps.map((app) => (
                    <tr key={app.name}>
                      <td>
                        <div className="flex-center-gap">
                          <img src={avatarImg} alt="Avatar" className="avatar-img" />
                          {app.name}
                        </div>
                      </td>
                      <td>{app.position}</td>
                      <td><strong>{app.score}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column */}
          <div className="dashboard-sidebar">
            <div className="activity-feed">
              <h3 className="mb-2">Recent Activity</h3>
              {activityFeed.map((item, i) => (
                <div className="activity-item" key={i}>
                  <div className="activity-icon">{item.icon}</div>
                  <div className="activity-content">
                    <p>{item.text}</p>
                    <small>{item.time}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Dashboard;
