import axios from 'axios';
import keycloak from './keycloak-js.js';
import { BASE_URL } from '../constants/config.js';
import { useState, useEffect, useCallback } from 'react';

function useFetch(endpoint) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchData() {
            setLoading(true);
            setError(null);
            try {
                await keycloak.updateToken(30);
                const response = await axios.get(`${BASE_URL}${endpoint}`, {
                    headers: { Authorization: `Bearer ${keycloak.token}` },
                    signal: controller.signal,
                });
                setData(response.data);
                setLoading(false);
            } catch (e) {
                if (axios.isCancel(e)) return;
                setError(e);
                setLoading(false);
            }
        }

        fetchData();

        return () => controller.abort();
    }, [endpoint, reloadKey]);

    const refetch = useCallback(() => {
        setReloadKey((key) => key + 1);
    }, []);

    return { data, loading, error, refetch };
}

export default useFetch;