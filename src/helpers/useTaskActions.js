import { useEffect, useState } from 'react';
import { apiRequest } from './api.js';
import { celebrate } from './celebrate.js';
import { getErrorMessage } from './errorMessages.js';

function useTaskActions(refetch) {
    const [successMessage, setSuccessMessage] = useState(null);
    const [errorMessage, setErrorMessage] = useState(null);

    useEffect(() => {
        if (!successMessage) return;
        const timer = setTimeout(() => setSuccessMessage(null), 4000);
        return () => clearTimeout(timer);
    }, [successMessage]);

    async function handleToggleSubtask(subtask) {
        try {
            setErrorMessage(null);
            const action = subtask.completed ? 'uncheck' : 'check';
            await apiRequest('patch', `/subtasks/${subtask.id}/${action}`);
            refetch();
        } catch (error) {
            setErrorMessage(getErrorMessage(error));
        }
    }

    async function handleFinish(taskId) {
        try {
            setErrorMessage(null);
            await apiRequest('patch', `/tasks/${taskId}/finish`);
            setSuccessMessage('Goed gedaan! 🎉');
            celebrate();
            refetch();
        } catch (error) {
            setErrorMessage(getErrorMessage(error));
        }
    }

    return { successMessage, errorMessage, handleToggleSubtask, handleFinish };
}

export default useTaskActions;