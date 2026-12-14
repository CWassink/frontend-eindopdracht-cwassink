import './HomePage.css'
import Button from '../../components/button/Button'
import InputField from "../../components/inputfield/InputField.jsx";
import StatusBadge from "../../components/statusbadge/StatusBadge.jsx";
import FormMessage from "../../components/formmessage/FormMessage.jsx";

function HomePage() {
    function handleLogin() {
        console.log('clicked');
    }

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
            <Button label="Inloggen" variant="primary" handleClick={handleLogin}/>
            <Button label="Registreren" variant="secondary" handleClick={handleLogin}/>
            <Button label="Taak klaar!" variant="success" handleClick={handleLogin}/>


            <StatusBadge status="open" />
            <StatusBadge status="busy" percentage={80} />
            <StatusBadge status="done" />

            <FormMessage type="success" message="Schema opgeslagen!" />
            <FormMessage type="error" message="Deze gebruikersnaam bestaat al." />
            <FormMessage type="error" message="" />
        </>
    )

}
export default HomePage