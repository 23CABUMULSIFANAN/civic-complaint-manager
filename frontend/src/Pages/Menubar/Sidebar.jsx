import React from 'react';
import { Citizen_Complaint, Citizen_Dashboard } from '../../helper/frontend_urlHepler';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bi-grid-fill', path:{Citizen_Dashboard}  },
  { id: 'report', label: 'Report an Issue', icon: 'bi-plus-circle', path: '/report' },
  { id: 'complaints', label: 'My Complaints', icon: 'bi-file-text', path: {Citizen_Complaint} },
  { id: 'profile', label: 'My Profile', icon: 'bi-person', path: '/profile' },
];

const Sidebar = ({ activeTab, setActiveTab, user, onLogout }) => {
  return (
    <aside
      className="bg-white border-end d-flex flex-column justify-content-between min-vh-100 user-select-none"
      style={{ width: '260px', flexShrink: 0 }}
    >
      {/* Top: Brand & Dynamic Nav */}
      <div>
        <div className="d-flex align-items-center gap-2 px-4 py-4 border-bottom border-light">
          <div
            className="d-flex align-items-center justify-content-center rounded-circle border border-2"
            style={{ width: '32px', height: '32px', borderColor: '#1f4232', color: '#1f4232' }}
          >
            <i className="bi bi-geo-alt-fill small" />
          </div>
          <span className="fs-5 text-dark">
            <strong className="fw-bold">Clean</strong>Street
          </span>
        </div>

        <nav className="nav flex-column gap-1 p-3 mt-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`btn d-flex align-items-center gap-3 px-3 py-2 rounded-pill text-start fw-medium border-0 ${
                  isActive ? 'text-white shadow-sm' : 'text-secondary'
                }`}
                style={isActive ? { backgroundColor: '#1f4232' } : undefined}
              >
                <i className={`bi ${item.icon} fs-6`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom: User Profile & Logout */}
      <div className="p-3 border-top border-light">
        <div className="d-flex align-items-center gap-3 p-2 rounded-4 mb-2" style={{ backgroundColor: '#f3f4f2' }}>
          <img
            src={
              user?.avatar ||
              'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
            }
            alt={user?.name}
            className="rounded-circle object-fit-cover border"
            style={{ width: '40px', height: '40px' }}
          />
          <div className="overflow-hidden">
            <div className="fw-semibold text-dark small text-truncate">
              {user?.name || 'Sana Ali'}
            </div>
            <span
              className="badge rounded-pill fw-medium mt-1"
              style={{ backgroundColor: '#dcece2', color: '#1f4232', fontSize: '11px' }}
            >
              {user?.role || 'Citizen Portal'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="btn btn-link text-decoration-none text-secondary d-flex align-items-center gap-2 px-3 py-2 w-100 text-start small fw-medium"
        >
          <i className="bi bi-box-arrow-right" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;