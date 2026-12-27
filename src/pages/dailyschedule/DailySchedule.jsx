import './DailySchedule.css'
import useFetch from '../../helpers/useFetch';
import { DAY_PARTS } from '../../constants/dayParts';
import DaypartSection from '../../components/daypartsection/DaypartSection';
import TaskCard from '../../components/taskcard/TaskCard';
import FormMessage from "../../components/formmessage/FormMessage.jsx";
import useTaskActions from "../../helpers/useTaskActions.js";
import {getErrorMessage} from "../../helpers/errorMessages.js";

function DailySchedule() {
    const { data, loading, error, refetch } = useFetch('/schedules');
    const today = new Date().toLocaleDateString('sv-SE').split('T')[0];
    const todaySchedule = data?.find((schedule) => schedule.date === today);
    const dayName = new Date().toLocaleDateString('nl-NL', { weekday: 'long' });
    const capitalizedDay = dayName.charAt(0).toUpperCase() + dayName.slice(1);
    const { successMessage, errorMessage,handleToggleSubtask, handleFinish } = useTaskActions(refetch);



    if (loading && !data) return <p>Laden...</p>;
    if (error) return <FormMessage message={getErrorMessage(error)} type="error" />;





    return (

            <section className="daily-schedule">
                <h1>{capitalizedDay}</h1>
                <FormMessage message={successMessage} type="success" />
                <FormMessage message={errorMessage} type="error" />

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
                                                detailUrl={`/taak/${task.id}`}
                                            />
                                        ))
                                    )}
                                </DaypartSection>
                            );
                        })
                ) : (
                    <p>Geen schema gevonden voor vandaag.</p>
                )}

            </section>
    )
}
export default DailySchedule