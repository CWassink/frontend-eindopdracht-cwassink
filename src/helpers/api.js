import axios from 'axios';
import keycloak from './keycloak-js.js';
import { BASE_URL } from '../constants/config.js';

export async function apiRequest(method, endpoint, data) {
    await keycloak.updateToken(30);
    const response = await axios({
        method: method,
        url: `${BASE_URL}${endpoint}`,
        data: data,
        headers: { Authorization: `Bearer ${keycloak.token}` },
    });
    return response.data;
}