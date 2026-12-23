import './App.css'
import {Routes, Route} from 'react-router-dom'
import Navbar from './components/navbar/Navbar.jsx';
import HomePage from "./pages/homepage/HomePage.jsx";
import LoginPage from "./pages/loginpage/LoginPage.jsx";
import AddClient from "./pages/addclient/AddClient.jsx";
import CaregiverDashboard from "./pages/caregiverdashboard/CaregiverDashboard.jsx";
import ManageSchedule from "./pages/manageschedule/ManageSchedule.jsx";
import TaskPage from "./pages/taskpage/TaskPage.jsx";
import DailySchedule from "./pages/dailyschedule/DailySchedule.jsx";
import NotFound from "./pages/notfound/NotFound.jsx";



function App() {

  return (
    <>
        <Navbar/>
        <main className="page-container">
        <Routes>
            <Route path="/" element={<HomePage/>} />
            <Route path="/login" element={<LoginPage/>} />
            <Route path="/kind-toevoegen" element={<AddClient/>} />
            <Route path="/overzicht" element={<CaregiverDashboard/>} />
            <Route path="/schema/nieuw" element={<ManageSchedule/>} />
            <Route path="/schema/:id" element={<ManageSchedule/>} />
            <Route path="/taak/:id" element={<TaskPage/>} />
            <Route path="/dagschema" element={<DailySchedule/>} />
            <Route path="*" element={<NotFound/>} />
        </Routes>
        </main>
    </>
  )
}

export default App
