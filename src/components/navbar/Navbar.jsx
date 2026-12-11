import './Navbar.css'
import {Link} from "react-router-dom";

function Navbar () {

    return (
        <nav className= "navbar">
           <span className="logo"><Link to= "/"> DagKompas </Link> </span>
            <ul className="navbar-links">
                <li><Link to= "/login"> Inloggen </Link></li>
                <li><Link to= "/registreren"> Registreren </Link></li>

            </ul>
        </nav>
    );
}
export default Navbar;
