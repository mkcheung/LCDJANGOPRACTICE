import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="app">
      <header>
        <h1>LeetCode Practice</h1>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/two-sum">Two Sum</NavLink>
          <NavLink to="/three-sum">Three Sum</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
