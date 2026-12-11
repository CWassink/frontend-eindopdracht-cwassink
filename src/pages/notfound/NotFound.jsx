import './NotFound.css'
import { Link } from "react-router-dom";

function NotFound(){

    return (
        <>
        <h1>Oops...</h1>
        <p>Pagina niet gevonden. Breng me naar de <Link to= "/"> Home page </Link> </p>
        </>
    )
}
export default NotFound