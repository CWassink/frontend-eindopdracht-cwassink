import './DailySchedule.css'
import useFetch from '../../helpers/useFetch';
import { DAY_PARTS } from '../../constants/dayParts';
import DaypartSection from '../../components/daypartsection/DaypartSection';
import TaskCard from '../../components/taskcard/TaskCard';
import { apiRequest } from '../../helpers/api.js';
import {useEffect, useState} from "react";
import FormMessage from "../../components/formmessage/FormMessage.jsx";
import {celebrate} from "../../helpers/celebrate.js";

function DailySchedule() {
    const { data, loading, error, refetch } = useFetch('/schedules');
    const today = new Date().toLocaleDateString('sv-SE').split('T')[0];
    const todaySchedule = data?.find((schedule) => schedule.date === today);
    const dayName = new Date().toLocaleDateString('nl-NL', { weekday: 'long' });
    const capitalizedDay = dayName.charAt(0).toUpperCase() + dayName.slice(1);
    const [successMessage, setSuccessMessage] = useState(null);

    useEffect(() => {
        if (!successMessage) return;
        const timer = setTimeout(() => setSuccessMessage(null), 4000);
        return () => clearTimeout(timer);
    }, [successMessage]);

    if (loading && !data) return <p>Laden...</p>;
    if (error) return <p>Er ging iets mis bij het ophalen van het schema.</p>;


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



    return (

            <section className="daily-schedule">
                <h1>{capitalizedDay}</h1>
                <FormMessage message={successMessage} type="success" />

                {todaySchedule ? (
                    DAY_PARTS.map((part) => {
                            const partTasks = todaySchedule.tasks.filter((task) => task.dayPart === part.value);

                            return (
                                <DaypartSection key={part.value} title={part.label}>
                                    {partTasks.length === 0 ? (
                                        <p>Geen taken</p>
                                    ) : (
                                        partTasks.map((task) => (
                                            <TaskCard
                                                key={task.id}
                                                title={task.title}
                                                subtasks={task.subtasks}
                                                handleToggleSubtask={(subtaskId) =>
                                                    handleToggleSubtask(task.subtasks.find((subtask) => subtask.id === subtaskId))
                                                }
                                                handleFinish={() => handleFinish(task.id)}
                                            />
                                        ))
                                    )}
                                </DaypartSection>
                            );
                        })
                ) : (
                    <p>Geen schema gevonden voor vandaag.</p>
                )}

            )
            </section>
    )
}
export default DailySchedule