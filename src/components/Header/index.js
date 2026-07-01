import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Header = props => {
  const onLogout = () => {
    const {history} = props

    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="header-container">
      <Link to="/">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="header-logo"
        />
      </Link>

      <ul className="nav-menu">
        <li>
          <Link to="/" className="page-link">
            Home
          </Link>
        </li>

        <li>
          <Link to="/jobs" className="page-link">
            Jobs
          </Link>
        </li>
      </ul>

      <button type="button" className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </nav>
  )
}

export default withRouter(Header)
