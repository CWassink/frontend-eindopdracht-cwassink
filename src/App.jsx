import './App.css'
import Navbar from './components/navbar/Navbar.jsx';
import HomePage from "./pages/homepage/HomePage.jsx";
import LoginPage from "./pages/loginpage/LoginPage.jsx";

function App() {

  return (
    <>
        <Navbar/>
        <HomePage/>
        <LoginPage/>

    </>
  )
}

export default App
