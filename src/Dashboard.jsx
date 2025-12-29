import { Link } from 'react-router-dom'
import './Dashboard.css'

function Dashboard() {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>My Dashboard</h2>
        <ul>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/users">Total Users</Link></li>
          <li><Link to="/orders">Orders</Link></li>
          <li><Link to="/revenue">Revenue</Link></li>
          <li><Link to="/logout">Logout</Link></li>

        </ul>
      </aside>

      <main className="main-content">
        <h1 className="welcome-text">Welcome, User 👋</h1>

        <div className="cards">
          <Link to="/users" className="card users-card">
            Total Users<br /><strong>120</strong>
          </Link>

          <Link to="/orders" className="card orders-card">
            Orders<br /><strong>45</strong>
          </Link>

          <Link to="/revenue" className="card revenue-card">
            Revenue<br /><strong>₹15,000</strong>
          </Link>
        </div>
      </main>
    </div>
  )
}

export default Dashboard
