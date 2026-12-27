import axios from 'axios';
import keycloak from './keycloak-js.js';
import { BASE_URL } from '../constants/config.js';

export async function fetchPictogramUrl(taskId) {
    try {
        await keycloak.updateToken(30);
        const response = await axios.get(`${BASE_URL}/tasks/${taskId}/pictogram`, {
            headers: { Authorization: `Bearer ${keycloak.token}` },
            responseType: 'blob',
        });
        return URL.createObjectURL(response.data);
    } catch {
        return null;
    }
}