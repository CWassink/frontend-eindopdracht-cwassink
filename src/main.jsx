import ReactDOM from 'react-dom/client';
import './index.css'
import App from './App.jsx'
import AuthContextProvider from "./context/AuthContext.jsx";
import {BrowserRouter as Router} from 'react-router-dom';



const root= ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <Router>
        <AuthContextProvider>
            <App/>
        </AuthContextProvider>
    </Router>
)
