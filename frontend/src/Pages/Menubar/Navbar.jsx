import React from 'react';

const Navbar = ({
  title = 'Citizen Dashboard',
  subtitle = 'Track and improve your neighborhood',
  hasUnreadNotifications = true,
  onReportClick,
}) => {
  return (
    <header className="d-flex flex-wrap align-items-center justify-content-between gap-3 px-4 py-4">
      <div>
        <h1 className="h4 fw-bold text-dark mb-1">{title}</h1>
        <p className="text-muted small mb-0">{subtitle}</p>
      </div>

      <div className="d-flex align-items-center gap-2">
        <button
          type="button"
          aria-label="Notifications"
          className="btn btn-light bg-white border position-relative rounded-3 px-3 py-2"
        >
          <i className="bi bi-bell text-secondary" />
          {hasUnreadNotifications && (
            <span
              className="position-absolute top-0 start-100 translate-middle p-1 rounded-circle border border-white"
              style={{ backgroundColor: '#1f4232', marginTop: '8px', marginLeft: '-10px' }}
            />
          )}
        </button>

        <button
          type="button"
          onClick={onReportClick}
          className="btn text-white d-flex align-items-center gap-2 rounded-3 px-3 py-2 fw-medium small"
          style={{ backgroundColor: '#1f4232' }}
        >
          <i className="bi bi-plus-lg" />
          <span>Report New Issue</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;