import AnimatedNavLink from "./AnimatedNavLink";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome, faSearch, faPen, faUser, faMoon, faSun, faComments } from "@fortawesome/free-solid-svg-icons";

function Navbar({ darkMode, onToggleTheme }) {
  return (
    <nav className="sidebar">
      <AnimatedNavLink to="/feed"><FontAwesomeIcon icon={faHome} /><span className="nav-label">Feed</span></AnimatedNavLink>
      <AnimatedNavLink to="/search"><FontAwesomeIcon icon={faSearch} /><span className="nav-label">Search</span></AnimatedNavLink>
      <AnimatedNavLink to="/create"><FontAwesomeIcon icon={faPen} /><span className="nav-label">Create</span></AnimatedNavLink>
      <AnimatedNavLink to="/mythreads"><FontAwesomeIcon icon={faComments} /><span className="nav-label">My Threads</span></AnimatedNavLink>
      <AnimatedNavLink to="/profile"><FontAwesomeIcon icon={faUser} /><span className="nav-label">Profile</span></AnimatedNavLink>
      <button className="theme-btn" onClick={onToggleTheme} style={{marginTop: "auto"}}>
        <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
      </button>
    </nav>
  );
}

export default Navbar;
