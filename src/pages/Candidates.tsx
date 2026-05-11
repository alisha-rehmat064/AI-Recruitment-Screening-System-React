import avatarImg from '../assets/avatar.jpg';
import Footer from '../components/Footer';

const candidates = [
  { id: '#1042', name: 'Alice Johnson', position: 'Senior Frontend Developer', score: '98%', status: 'status-active', statusLabel: 'Shortlisted' },
  { id: '#1043', name: 'Bob Smith', position: 'Data Scientist', score: '85%', status: 'status-pending', statusLabel: 'In Review' },
  { id: '#1044', name: 'Charlie Davis', position: 'Product Manager', score: '42%', status: 'status-rejected', statusLabel: 'Rejected' },
  { id: '#1045', name: 'Diana Miller', position: 'Backend Engineer', score: '91%', status: 'status-active', statusLabel: 'Shortlisted' },
];

function Candidates() {
  return (
    <>
      <main className="page">
        <div className="page-header">
          <h1>Candidate Pool</h1>
          <p>View and manage all candidates processed by the AI system.</p>
        </div>

        <div className="table-container">
          <table className="candidates-table">
            <thead>
              <tr>
                <th className="col-id">ID</th>
                <th className="col-name">Candidate Name</th>
                <th className="col-pos">Position Applied</th>
                <th className="col-score">AI Score</th>
                <th className="col-status">Status</th>
                <th className="col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {candidates.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>
                    <div className="flex-center-gap">
                      <img src={avatarImg} alt="Avatar" className="avatar-img" />
                      {c.name}
                    </div>
                  </td>
                  <td>{c.position}</td>
                  <td><strong>{c.score}</strong></td>
                  <td>
                    <span className={`status-badge ${c.status}`}>{c.statusLabel}</span>
                  </td>
                  <td>
                    <button className="sm-button border-button">View Profile</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Candidates;
