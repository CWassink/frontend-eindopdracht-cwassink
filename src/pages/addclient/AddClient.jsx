import './AddClient.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../../helpers/api.js';
import InputField from '../../components/inputfield/InputField';
import Button from '../../components/button/Button.jsx';
import FormMessage from '../../components/formmessage/FormMessage.jsx';

function AddClient() {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setErrorMessage(null);
        setSubmitting(true);

        try {
            await apiRequest('post', '/users/clients/new', { username, name, password });
            navigate('/schema/nieuw');
        } catch (err) {
            const status = err.response?.status;
            if (status === 409) {
                setErrorMessage('Deze gebruikersnaam bestaat al. Kies een andere.');
            } else if (status === 400) {
                setErrorMessage('Controleer de velden. Misschien is het wachtwoord te kort.');
            } else {
                setErrorMessage('Het kind kon niet worden toegevoegd. Probeer het later opnieuw.');
            }
            setSubmitting(false);
        }
    }

    return (
        <section className="add-client">
            <h1>Kind toevoegen</h1>

            <form className="form-card" onSubmit={handleSubmit}>
                <InputField
                    id="client-username"
                    label="Gebruikersnaam *"
                    placeholder="Bijvoorbeeld: marie"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required={true}
                />
                <InputField
                    id="client-name"
                    label="Naam *"
                    placeholder="Bijvoorbeeld: Marie Tuk"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required={true}
                />
                <InputField
                    id="client-password"
                    label="Wachtwoord *"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required={true}
                />

                <p className="required-note">Velden met * zijn verplicht.</p>
                <FormMessage message={errorMessage} type="error" />
                <Button
                    label={submitting ? 'Bezig...' : 'Kind toevoegen'}
                    variant="primary"
                    type="submit"
                    disabled={submitting}
                />
            </form>
        </section>
    );
}

export default AddClient;