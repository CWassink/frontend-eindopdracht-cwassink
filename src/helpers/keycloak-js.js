import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
    url: 'http://localhost:9090',
    realm: 'DagKompas',
    clientId: 'DagKompas-frontend',
});

export default keycloak;