import axios from 'axios';
import keycloak from './keycloak-js.js';
import { BASE_URL } from '../constants/config.js';

export async function downloadSchedulePdf(scheduleId) {
    await keycloak.updateToken(30);
    const response = await axios.get(`${BASE_URL}/schedules/${scheduleId}/pdf`, {
        headers: { Authorization: `Bearer ${keycloak.token}` },
        responseType: 'blob',
    });

    const url = URL.createObjectURL(response.data);
    const link = document.createElement('a');
    link.href = url;
    link.download = `schema-${scheduleId}.pdf`;
    link.click();
    URL.revokeObjectURL(url);
}