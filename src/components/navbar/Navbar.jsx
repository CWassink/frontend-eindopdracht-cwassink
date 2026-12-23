import './Navbar.css';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

function Navbar() {
    const { isAuth, login, register, logout } = useContext(AuthContext);

    return (
        <nav className="navbar">
            <span className="logo"><Link to="/">DagKompas</Link></span>
            <ul className="navbar-links">
                {isAuth ? (
                    <li>
                        <button type="button" onClick={logout}>Uitloggen</button>
                    </li>
                ) : (
                    <>
                        <li>
                            <button type="button" onClick={login}>Inloggen</button>
                        </li>
                        <li>
                            <button type="button" onClick={register}>Registreren</button>
                        </li>
                    </>
                )}
            </ul>
        </nav>
    );
}

export default Navbar;