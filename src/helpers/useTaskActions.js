import { useEffect, useState } from 'react';
import { apiRequest } from './api.js';
import { celebrate } from './celebrate.js';

function useTaskActions(refetch) {
    const [successMessage, setSuccessMessage] = useState(null);

    useEffect(() => {
        if (!successMessage) return;
        const timer = setTimeout(() => setSuccessMessage(null), 4000);
        return () => clearTimeout(timer);
    }, [successMessage]);

    async function handleToggleSubtask(subtask) {
        const action = subtask.completed ? 'uncheck' : 'check';
        await apiRequest('patch', `/subtasks/${subtask.id}/${action}`);
        refetch();
    }

    async function handleFinish(taskId) {
        await apiRequest('patch', `/tasks/${taskId}/finish`);
        setSuccessMessage('Goed gedaan! 🎉');
        celebrate();
        refetch();
    }

    return { successMessage, handleToggleSubtask, handleFinish };
}

export default useTaskActions;