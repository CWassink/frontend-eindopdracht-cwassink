import './Navbar.css'

function Navbar () {

    return (
        <nav className= "navbar">
           <span className="logo"> DagKompas</span>
            <ul className="navbar-links">
                <li>Inloggen</li>
                <li>Registreren</li>

            </ul>
        </nav>
    );
}
export default Navbar;
