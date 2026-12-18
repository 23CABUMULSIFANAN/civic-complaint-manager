import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const STATUS_LABEL = { pending: 'Pending', in_progress: 'In Progress', resolved: 'Resolved' }
const PRIORITY_LABEL = { low: 'Low', medium: 'Medium', high: 'High' }
const CATEGORY_LABEL = {
  road: 'Road',
  water: 'Water',
  electricity: 'Electricity',
  sanitation: 'Sanitation',
  others: 'Others',
}

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })

const Complaint_AllPage = () => {
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [category, setCategory] = useState('all')

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${BASE_URL}/complaints/my_complaints/`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        })
        if (!res.ok) throw new Error('Could not load complaints')
        setComplaints(await res.json())
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const counts = useMemo(
    () => ({
      total: complaints.length,
      pending: complaints.filter((c) => c.status === 'pending').length,
      in_progress: complaints.filter((c) => c.status === 'in_progress').length,
      resolved: complaints.filter((c) => c.status === 'resolved').length,
    }),
    [complaints]
  )

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase()
    return complaints.filter(
      (c) =>
        (status === 'all' || c.status === status) &&
        (category === 'all' || c.category === category) &&
        (!q || c.title.toLowerCase().includes(q) || c.location.toLowerCase().includes(q))
    )
  }, [complaints, search, status, category])

  return (
    <main className="ca-page">
      <header className="ca-header">
        <div>
          <p className="ca-kicker">My complaints</p>
          <h1>
            All your <em>reports</em>
          </h1>
          <p className="ca-sub">Every issue you have reported and where it stands today.</p>
        </div>
        <Link to="/user/report" className="ca-primary">
          + Report New Issue
        </Link>
      </header>

      <section className="ca-stats">
        <div className="ca-stat"><span>Total</span><strong>{counts.total}</strong></div>
        <div className="ca-stat pending"><span>Pending</span><strong>{counts.pending}</strong></div>
        <div className="ca-stat progress"><span>In Progress</span><strong>{counts.in_progress}</strong></div>
        <div className="ca-stat resolved"><span>Resolved</span><strong>{counts.resolved}</strong></div>
      </section>

      <section className="ca-card">
        <div className="ca-toolbar">
          <input
            className="ca-search"
            type="search"
            placeholder="Search by title or location"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="all">All categories</option>
            {Object.entries(CATEGORY_LABEL).map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All statuses</option>
            {Object.entries(STATUS_LABEL).map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
        </div>

        <div className="ca-table-wrap">
          <table className="ca-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Category</th>
                <th>Location</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Date</th>
                <th className="right">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr><td colSpan="8" className="ca-empty">Loading complaints...</td></tr>
              )}
              {!loading && error && (
                <tr><td colSpan="8" className="ca-empty error">{error}</td></tr>
              )}
              {!loading && !error && visible.length === 0 && (
                <tr><td colSpan="8" className="ca-empty">No complaints found.</td></tr>
              )}
              {visible.map((c) => (
                <tr key={c.id}>
                  <td className="id">#{c.id}</td>
                  <td className="title">
                    <strong>{c.title}</strong>
                    <span>{c.description}</span>
                  </td>
                  <td><span className="chip">{CATEGORY_LABEL[c.category] || c.category}</span></td>
                  <td>{c.location}</td>
                  <td><span className={`priority ${c.priority}`}>{PRIORITY_LABEL[c.priority]}</span></td>
                  <td><span className={`badge ${c.status}`}>{STATUS_LABEL[c.status]}</span></td>
                  <td className="date">{formatDate(c.created_at)}</td>
                  <td className="right">
                    <Link to={`/user/complaints/${c.id}`} className="ca-view">View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <footer className="ca-footer">
          Showing {visible.length} of {complaints.length} complaints
        </footer>
      </section>

      <style>
        {`
        .ca-page { min-height: 100svh; box-sizing: border-box; padding: 32px clamp(16px, 4vw, 48px) 48px; background: #f7f8f3; color: #1c3026; font-family: 'DM Sans', sans-serif; }
.ca-header { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; margin-bottom: 24px; }
.ca-kicker { margin: 0 0 10px; color: #648863; text-transform: uppercase; letter-spacing: 2px; font-size: 10px; font-weight: 700; }
.ca-header h1 { margin: 0 0 6px; color: #173c2a; font-size: clamp(28px, 4vw, 38px); letter-spacing: -1.5px; line-height: 1.1; }
.ca-header h1 em { font-family: 'Fraunces', serif; font-weight: 500; color: #6a9067; }
.ca-sub { margin: 0; color: #718078; font-size: 14px; }
.ca-primary { background: #173c2a; color: #fff; text-decoration: none; padding: 12px 20px; border-radius: 8px; font-size: 14px; font-weight: 600; transition: background .2s, transform .2s; }
.ca-primary:hover { background: #0f2b1e; transform: translateY(-1px); }

.ca-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px; }
.ca-stat { background: #fff; border-radius: 14px; padding: 18px 20px; box-shadow: 0 1px 3px rgba(23, 60, 42, .06); border-left: 4px solid #173c2a; }
.ca-stat span { display: block; color: #718078; font-size: 13px; margin-bottom: 6px; }
.ca-stat strong { font-size: 30px; letter-spacing: -1px; color: #173c2a; }
.ca-stat.pending { border-color: #e0a45a; }
.ca-stat.progress { border-color: #5b8bd6; }
.ca-stat.resolved { border-color: #18b5a3; }

.ca-card { background: #fff; border-radius: 16px; box-shadow: 0 1px 3px rgba(23, 60, 42, .06); overflow: hidden; }
.ca-toolbar { display: flex; gap: 12px; flex-wrap: wrap; padding: 18px 20px; border-bottom: 1px solid #edf1ea; }
.ca-toolbar input, .ca-toolbar select { border: 1px solid #d8e0d5; background: #fbfcfa; border-radius: 8px; padding: 10px 13px; font: inherit; font-size: 13px; color: #1c3026; outline: none; transition: border-color .2s, box-shadow .2s; }
.ca-toolbar input:focus, .ca-toolbar select:focus { border-color: #648863; box-shadow: 0 0 0 3px rgba(100, 136, 99, .14); }
.ca-search { flex: 1; min-width: 220px; }

.ca-table-wrap { overflow-x: auto; }
.ca-table { width: 100%; border-collapse: collapse; min-width: 860px; }
.ca-table th { text-align: left; padding: 14px 20px; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #648863; background: #f4f7f1; font-weight: 700; white-space: nowrap; }
.ca-table td { padding: 16px 20px; border-bottom: 1px solid #edf1ea; font-size: 13px; vertical-align: middle; }
.ca-table tbody tr { transition: background .15s; }
.ca-table tbody tr:hover { background: #f9fbf7; }
.ca-table .right { text-align: right; }
.ca-table .id { color: #648863; font-weight: 700; }
.ca-table .date { color: #718078; white-space: nowrap; }
.ca-table .title strong { display: block; color: #173c2a; font-size: 14px; margin-bottom: 3px; }
.ca-table .title span { display: block; color: #718078; font-size: 12px; max-width: 280px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.chip { background: #eaf1e6; color: #3d5f3f; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; }
.badge, .priority { display: inline-flex; align-items: center; gap: 6px; padding: 5px 11px; border-radius: 999px; font-size: 12px; font-weight: 600; white-space: nowrap; }
.badge::before, .priority::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.badge.pending { background: #fcf1e2; color: #b9742a; }
.badge.in_progress { background: #e6eefb; color: #3c68b5; }
.badge.resolved { background: #dff5f1; color: #0f8b7d; }
.priority.low { background: #eef3ec; color: #5f7a62; }
.priority.medium { background: #fcf1e2; color: #b9742a; }
.priority.high { background: #fbe6e4; color: #c0463c; }

.ca-view { color: #173c2a; font-weight: 600; font-size: 13px; text-decoration: none; padding: 7px 14px; border: 1px solid #d8e0d5; border-radius: 8px; transition: all .2s; }
.ca-view:hover { background: #173c2a; color: #fff; border-color: #173c2a; }

.ca-empty { text-align: center; padding: 48px 20px !important; color: #718078; }
.ca-empty.error { color: #c0463c; }
.ca-footer { padding: 14px 20px; color: #718078; font-size: 12px; background: #fbfcfa; }

@media (max-width: 800px) { .ca-stats { grid-template-columns: repeat(2, 1fr); } }
`}
      </style>
    </main>
  )
}


export default Complaint_AllPage
