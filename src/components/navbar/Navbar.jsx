import './Navbar.css';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

function Navbar() {
    const { isAuth, user, login, register, logout } = useContext(AuthContext);
    const isCaregiver = user?.roles.includes('CAREGIVER');

    return (
        <nav className="navbar">
            <span className="logo"><Link to="/">DagKompas</Link></span>
            <ul className="navbar-links">
                {isAuth ? (
                    <>
                        {isCaregiver ? (
                            <>
                                <li><Link to="/overzicht">Overzicht</Link></li>
                                <li><Link to="/schema/nieuw">Schema's</Link></li>
                                <li><Link to="/kind-toevoegen">Kind toevoegen</Link></li>
                            </>
                        ) : (
                            <li><Link to="/dagschema">Dagschema</Link></li>
                        )}
                        <li>
                            <button type="button" onClick={logout}>Uitloggen</button>
                        </li>
                    </>
                ) : (
                    <>
                        <li><button type="button" onClick={login}>Inloggen</button></li>
                        <li><button type="button" onClick={register}>Registreren</button></li>
                    </>
                )}
            </ul>
        </nav>
    );
}

export default Navbar;