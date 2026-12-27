import { createContext, useState, useEffect } from 'react';
import keycloak from '../helpers/keycloak-js.js';

export const AuthContext = createContext({});

function getRole(token) {
    const roles = token.resource_access?.['DagKompas-backend']?.roles ?? [];
    if (roles.includes('CLIENT')) return 'CLIENT';
    if (roles.includes('CAREGIVER')) return 'CAREGIVER';
    return null;
}

function AuthContextProvider({ children }) {
    const [auth, setAuth] = useState({
        isAuth: false,
        user: null,
        status: 'pending',
    });

    useEffect(() => {
        async function initkeycloak() {
            try {
                const authenticated = await keycloak.init({
                    onLoad: 'check-sso',
                    pkceMethod: 'S256',
                });

                if (authenticated) {
                    setAuth({
                        isAuth: true,
                        user: {
                            username: keycloak.tokenParsed.preferred_username,
                            role: getRole(keycloak.tokenParsed),
                        },
                        status: 'done',
                    });
                } else {
                    setAuth({ isAuth: false, user: null, status: 'done' });
                }
            } catch (error) {
                console.error('keycloak kon niet starten', error);
                setAuth({ isAuth: false, user: null, status: 'done' });
            }
        }

        initkeycloak();
    }, []);

    function login() {
        keycloak.login();
    }

    function register() {
        keycloak.register();
    }

    function logout() {
        keycloak.logout({ redirectUri: 'http://localhost:5173/' });
    }

    return (

        <AuthContext.Provider value={{ ...auth, login, register, logout }}>
            {auth.status === 'done' ? children : <p>Laden...</p>}
        </AuthContext.Provider>

    );
}

export default AuthContextProvider;