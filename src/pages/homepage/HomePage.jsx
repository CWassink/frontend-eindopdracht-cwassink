import './HomePage.css'
// import Button from '../../components/button/Button'
import InputField from "../../components/inputfield/InputField.jsx";


function HomePage() {
    // function handleLogin() {
    //     console.log('clicked');
    // }

    return (
        <>
            <InputField
                id="taak"
                label="Taak *"
                type="text"
                placeholder="Bijvoorbeeld: Bed opmaken"
            />

            <InputField
                id="gebruikersnaam"
                label="Gebruikersnaam *"
                type="text"
                placeholder="Bijvoorbeeld: sem"
                error="Dit veld is verplicht"
            />
            {/*<Button label="Inloggen" variant="primary" handleClick={handleLogin}/>*/}
            {/*<Button label="Registreren" variant="secondary" handleClick={handleLogin}/>*/}
            {/*<Button label="Taak klaar!" variant="success" handleClick={handleLogin}/>*/}

        </>
    )

}
export default HomePage