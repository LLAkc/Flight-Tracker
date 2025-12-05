import { Link } from 'react-router-dom';
import '../css/Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
      </div>
      <div className="navbar-right">
        <Link to="/" className="navbar-link">FlightTrack</Link>
      </div>
    </nav>
  );
}

export default Navbar;
