import { NavLink } from 'react-router-dom'

function NavBar() {
  return (
    <nav>
      <NavLink
        to="/"
        end
        className={({ isActive }) => (isActive ? 'nav-link selected' : 'nav-link')}
      >
        Home
      </NavLink>
      <NavLink
        to="/new"
        className={({ isActive }) => (isActive ? 'nav-link selected' : 'nav-link')}
      >
        New Tweet
      </NavLink>
    </nav>
  )
}

export default NavBar
