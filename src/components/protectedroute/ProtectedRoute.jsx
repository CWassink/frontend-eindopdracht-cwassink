import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext.jsx';

function ProtectedRoute({ children, role }) {
    const { isAuth, user } = useContext(AuthContext);

    if (!isAuth) {
        return <Navigate to="/" />;
    }

    if (role && !user.roles.includes(role)) {
        return <Navigate to="/" />;
    }

    return children;
}

export default ProtectedRoute;