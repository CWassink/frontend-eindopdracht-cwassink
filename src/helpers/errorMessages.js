export function getErrorMessage(error) {
    const status = error?.response?.status;

    if (!error?.response) return 'Er is geen verbinding met de server. Controleer of alles aanstaat en probeer het opnieuw.';
    if (status === 401) return 'Je bent niet meer ingelogd. Log opnieuw in.';
    if (status === 403) return 'Je hebt geen toegang tot deze gegevens.';
    if (status === 404) return 'Deze gegevens zijn niet gevonden.';
    if (status === 409) return 'Dit kan nu niet. Controleer of alle subtaken zijn afgevinkt.';
    return 'Er ging iets mis. Probeer het later opnieuw.';
}