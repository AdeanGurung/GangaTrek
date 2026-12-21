 import { NavLink} from 'react-router-dom'
import './Navbar.css'
function Navbar() {
    return (
        <nav className="navbar">
            <NavLink to="/" className="navbar-logo">GangaTrek</NavLink>
            <ul className="navbar-links">
                <li><NavLink to="/">Home</NavLink></li>
                <li><NavLink to="/routes">Routes</NavLink></li>
                <li><NavLink to="/gear">Gear Shop</NavLink></li>
            </ul>
            
            <div className="navbar-buttons">
                <NavLink to="/login">Log in</NavLink>
                <NavLink to="/signup" className="signup-button">Sign up</NavLink>
                
            </div>
        </nav>
    )
}
export default Navbar