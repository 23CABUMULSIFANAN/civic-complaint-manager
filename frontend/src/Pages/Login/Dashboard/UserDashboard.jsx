import React, { useState } from 'react';
import Sidebar from '../../Menubar/Sidebar';

import Navbar from '../../Menubar/Navbar';
import Complaint_AddPage from '../../Complaint/Complaint_AddPage';
import Complaint_AllPage from '../../Complaint/Complaint_AllPage';
const STATS_DATA = [
  {
    id: 'total',
    label: 'Total Complaints',
    count: 14,
    subtext: 'Submitted across your district',
    icon: 'bi-clipboard-check',
    iconBg: '#e3efe8',
    iconColor: '#1f4232',
  },
  {
    id: 'pending',
    label: 'Pending',
    count: 3,
    subtext: 'Awaiting crew assignment',
    icon: 'bi-clock',
    iconBg: '#f8efe0',
    iconColor: '#b58124',
  },
  {
    id: 'progress',
    label: 'In Progress',
    count: 4,
    subtext: 'Actively being resolved',
    icon: 'bi-people',
    iconBg: '#e2edf8',
    iconColor: '#2b6cb0',
  },
  {
    id: 'resolved',
    label: 'Resolved',
    count: 7,
    subtext: 'Completed in your neighborhood',
    icon: 'bi-check-circle',
    iconBg: '#e3efe8',
    iconColor: '#1f4232',
  },
];

const RECENT_COMPLAINTS = [
  {
    id: '#CS-2048',
    title: 'Tilted streetlight pole at Maple & 4th',
    category: 'Streetlight',
    location: '412 Maple Ave',
    priority: 'High',
    status: 'In Progress',
    date: 'Dec 12, 2026',
  },
  {
    id: '#CS-2045',
    title: 'Overflowing recycling bin near Oak Park',
    category: 'Garbage',
    location: 'Oak Park North',
    priority: 'Medium',
    status: 'Pending',
    date: 'Dec 10, 2026',
  },
  {
    id: '#CS-2041',
    title: 'Deep pothole on Elmwood Avenue',
    category: 'Roads',
    location: '89 Elmwood Ave',
    priority: 'High',
    status: 'In Progress',
    date: 'Dec 08, 2026',
  },
  {
    id: '#CS-2036',
    title: 'Leaking water main valve near crosswalk',
    category: 'Water',
    location: '210 Cedar St',
    priority: 'Medium',
    status: 'Resolved',
    date: 'Dec 04, 2026',
  },
  {
    id: '#CS-2029',
    title: 'Fallen tree branches blocking bike lane',
    category: 'Roads',
    location: 'Riverwalk Path',
    priority: 'Low',
    status: 'Resolved',
    date: 'Nov 28, 2026',
  },
];

const getPriorityClass = (priority) => {
  switch (priority) {
    case 'High':
      return 'bg-danger-subtle text-danger';
    case 'Medium':
      return 'bg-warning-subtle text-warning-emphasis';
    case 'Low':
      return 'bg-success-subtle text-success';
    default:
      return 'bg-light text-dark';
  }
};

const getStatusConfig = (status) => {
  switch (status) {
    case 'In Progress':
      return { badge: 'bg-primary-subtle text-primary', dot: 'bg-primary' };
    case 'Pending':
      return { badge: 'bg-warning-subtle text-warning-emphasis', dot: 'bg-warning' };
    case 'Resolved':
      return { badge: 'bg-success-subtle text-success', dot: 'bg-success' };
    default:
      return { badge: 'bg-light text-dark', dot: 'bg-secondary' };
  }
};

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const currentUser = {
    name: 'Sana Ali',
    role: 'Citizen Portal',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
  };

  return (
    <div className="d-flex min-vh-100" style={{ backgroundColor: '#f8f9f8' }}>
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={currentUser}
        onLogout={() => console.log('Logging out...')}
      />

      <div className="flex-grow-1 d-flex flex-column min-w-0">
        <Navbar
  title={activeTab === 'report' ? 'Report an Issue' : 'Citizen Dashboard'}
  subtitle={
    activeTab === 'report'
      ? 'Submit a new street cleanliness or civic maintenance report'
      : 'Track and improve your neighborhood'
  }
  onReportClick={() => setActiveTab('report')}
/>

        <main className="px-4 pb-5">
          <>
          {activeTab === 'dashboard' ? (
            <>
              {/* Stats Cards */}
              <div className="row g-3 mb-4">
                {STATS_DATA.map((stat) => (
                  <div key={stat.id} className="col-12 col-sm-6 col-xl-3">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                      <div className="card-body d-flex flex-column justify-content-between p-4">
                        <div className="d-flex align-items-start justify-content-between">
                          <div>
                            <div className="text-muted small fw-medium">{stat.label}</div>
                            <div className="fs-2 fw-bold text-dark mt-1">{stat.count}</div>
                          </div>
                          <div
                            className="d-flex align-items-center justify-content-center rounded-3"
                            style={{
                              width: '40px',
                              height: '40px',
                              backgroundColor: stat.iconBg,
                              color: stat.iconColor,
                            }}
                          >
                            <i className={`bi ${stat.icon} fs-5`} />
                          </div>
                        </div>
                        <div className="text-muted small mt-3">{stat.subtext}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Banner */}
              <div
                className="rounded-4 p-4 p-md-5 mb-4 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3"
                style={{ backgroundColor: '#dfeee4' }}
              >
                <div style={{ maxWidth: '680px' }}>
                  <div
                    className="text-uppercase fw-bold mb-1"
                    style={{ fontSize: '11px', letterSpacing: '0.06em', color: '#1f4232' }}
                  >
                    A Cleaner City Starts With You
                  </div>
                  <h2 className="h5 fw-bold text-dark mb-2">
                    Small actions. <span className="fst-italic fw-normal font-serif">Lasting change.</span>
                  </h2>
                  <p className="text-secondary small mb-0">
                    Notice a broken streetlight, uncollected waste, or road hazard on your street?
                    Submit a report in under a minute and follow every step to resolution.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('report')}
                  className="btn text-white d-inline-flex align-items-center gap-2 rounded-3 px-4 py-2 fw-medium small flex-shrink-0"
                  style={{ backgroundColor: '#1f4232' }}
                >
                  <span>Report an Issue</span>
                  <i className="bi bi-arrow-right" />
                </button>
              </div>

              {/* Recent Complaints Table */}
              <div className="d-flex align-items-center justify-content-between mb-2">
                <div>
                  <h3 className="h6 fw-bold text-dark mb-0">Recent Complaints</h3>
                  <small className="text-muted">Your latest 5 civic reports and their live status</small>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('complaints')}
                  className="btn btn-link text-decoration-none text-dark small fw-semibold p-0"
                >
                  View all <i className="bi bi-chevron-right" />
                </button>
              </div>

              <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0 small">
                    <thead className="table-light text-muted text-uppercase" style={{ fontSize: '11px' }}>
                      <tr>
                        <th className="py-3 px-4">Complaint ID</th>
                        <th className="py-3 px-4">Title</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Location</th>
                        <th className="py-3 px-4">Priority</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4 text-end">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {RECENT_COMPLAINTS.map((item) => {
                        const statusCfg = getStatusConfig(item.status);
                        return (
                          <tr key={item.id}>
                            <td className="py-3 px-4 font-monospace text-secondary">{item.id}</td>
                            <td className="py-3 px-4 fw-medium text-dark">{item.title}</td>
                            <td className="py-3 px-4">
                              <span className="badge rounded-pill bg-light text-dark border fw-medium">
                                {item.category}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-secondary">{item.location}</td>
                            <td className="py-3 px-4">
                              <span className={`badge rounded-pill fw-medium ${getPriorityClass(item.priority)}`}>
                                {item.priority}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <span
                                className={`badge rounded-pill d-inline-flex align-items-center gap-1 fw-medium ${statusCfg.badge}`}
                              >
                                <span
                                  className={`rounded-circle d-inline-block ${statusCfg.dot}`}
                                  style={{ width: '6px', height: '6px' }}
                                />
                                {item.status}
                              </span>
                            </td>
                            <td className="py-3 px-4 font-monospace text-muted">{item.date}</td>
                            <td className="py-3 px-4 text-end">
                              <button
                                type="button"
                                className="btn btn-link text-decoration-none text-dark fw-semibold small p-0"
                              >
                                View Details
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : ("")}
          </>

          {activeTab === 'report' && (
  <Complaint_AddPage onSubmitSuccess={() => setActiveTab('report')} />
)}
  {activeTab === 'complaints' && (
  <Complaint_AllPage onSubmitSuccess={() => setActiveTab('dashboard')} />
)}
        </main>
      </div>
    </div>
  );
};

export default UserDashboard;