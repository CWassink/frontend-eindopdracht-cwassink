import './App.css';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar/Navbar.jsx';
import HomePage from './pages/homepage/HomePage.jsx';
import AddClient from './pages/addclient/AddClient.jsx';
import CaregiverDashboard from './pages/caregiverdashboard/CaregiverDashboard.jsx';
import ManageSchedule from './pages/manageschedule/ManageSchedule.jsx';
import TaskPage from './pages/taskpage/TaskPage.jsx';
import DailySchedule from './pages/dailyschedule/DailySchedule.jsx';
import NotFound from './pages/notfound/NotFound.jsx';
import ProtectedRoute from './components/protectedroute/ProtectedRoute.jsx';

function App() {
    return (
        <>
            <Navbar />
            <main className="page-container">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/kind-toevoegen" element={<ProtectedRoute role="CAREGIVER"><AddClient /></ProtectedRoute>} />
                    <Route path="/overzicht" element={<ProtectedRoute role="CAREGIVER"><CaregiverDashboard /></ProtectedRoute>} />
                    <Route path="/schema/nieuw" element={<ProtectedRoute role="CAREGIVER"><ManageSchedule /></ProtectedRoute>} />
                    <Route path="/schema/:id" element={<ProtectedRoute role="CAREGIVER"><ManageSchedule /></ProtectedRoute>} />
                    <Route path="/taak/:id" element={<ProtectedRoute role="CLIENT"><TaskPage /></ProtectedRoute>} />
                    <Route path="/dagschema" element={<ProtectedRoute role="CLIENT"><DailySchedule /></ProtectedRoute>} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
        </>
    );
}

export default App;