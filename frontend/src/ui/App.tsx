import { NavLink, Outlet } from 'react-router-dom'

export default function App() {
  return (
    <div>
      <header>
        <h1>CRM</h1>
        <nav>
          <NavLink to="/" end className={({ isActive}) => isActive ? 'active' : ''}>Home</NavLink>
          <NavLink to="/customers" className={({ isActive}) => isActive ? 'active' : ''}>Customers</NavLink>
          <NavLink to="/leads" className={({ isActive}) => isActive ? 'active' : ''}>Leads</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
