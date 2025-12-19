import { NavLink } from "react-router-dom";
import "../App.css";
import "../Styles/Header.css";

function Header({ currentUser, setCurrentUser }) {
  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
  };

  return (
    <header className="header">
      <NavLink to="/" className="logo">
        Study / Project Partner Finder
      </NavLink>

      <nav className="links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact Us</NavLink>
        
        {currentUser ? (
          <>
            <NavLink to="/search">Search Partners</NavLink>
            <NavLink to="/request">Requests</NavLink>
            <NavLink to="/profile">My Profile</NavLink>
            <span>Hi, {currentUser.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/signup">SignUp</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
