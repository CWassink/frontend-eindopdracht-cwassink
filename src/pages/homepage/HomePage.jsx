import './HomePage.css';
import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext.jsx';
import Button from '../../components/button/Button';
import InfoBlock from '../../components/infoblock/InfoBlock.jsx';
import overzicht from '../../assets/overzicht.png';
import dagschema from '../../assets/dagschema.png';
import taakscherm from '../../assets/taakscherm.png';

function HomePage() {
    const { isAuth, user, login, register } = useContext(AuthContext);

    if (isAuth) {
        return <Navigate to={user.role === 'CAREGIVER' ? '/overzicht' : '/dagschema'} />;
    }

    return (
        <>
            <section className="home-intro">
                <h1>Welkom bij DagKompas</h1>
                <p>Een rustig en overzichtelijk dagschema voor kinderen die een visueel steuntje nodig hebben bij alledaagse taken.</p>
                <div className="home-buttons">
                    <Button label="Inloggen" variant="primary" handleClick={login} />
                    <Button label="Registreren" variant="secondary" handleClick={register} />
                </div>
            </section>

            <section className="home-info">
                <InfoBlock
                    image={overzicht}
                    alt="Overzicht met de voortgang van drie kinderen, per dagdeel"
                    title="Voor de verzorger"
                    text="In één overzicht ziet u de voortgang van de taken van verschillende kinderen. Zo kunt u gemakkelijk inzien of het goed gaat of dat er wat hulp nodig is zonder dat u het kind onderbreekt tijdens de bezigheden."
                />

                <InfoBlock
                    image={dagschema}
                    alt="Een kort overzicht met taken per dagdeel"
                    title="Voor het kind"
                    text="Het kind ziet een duidelijk overzicht van zijn taken en subtaken. Het vinkt de subtaken één voor één af. Daarna wordt de knop 'Taak klaar!' groen."
                    reverse={true}
                />

                <InfoBlock
                    image={taakscherm}
                    alt="Overzicht van een taak en subtaken inclusief een afbeelding"
                    title="Taak voor taak"
                    text="Als de taak geopend wordt, is er een handig pictogram om visueel te maken wat de taak inhoudt, samen met de taak en subtaken. Zo wordt het kind niet afgeleid door een lijst met verschillende taken en is het makkelijker de aandacht erbij te houden."
                />
            </section>
        </>
    );
}

export default HomePage;