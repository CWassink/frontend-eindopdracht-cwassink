import './DailySchedule.css'
import useFetch from '../../helpers/useFetch';
import { DAY_PARTS } from '../../constants/dayParts';
import DaypartSection from '../../components/daypartsection/DaypartSection';
import TaskCard from '../../components/taskcard/TaskCard';

function DailySchedule() {
    const { data, loading, error } = useFetch('/schedules');
    const today = new Date().toISOString().split('T')[0];
    const todaySchedule = data?.find((schedule) => schedule.date === today);
    const dayName = new Date().toLocaleDateString('nl-NL', { weekday: 'long' });
    const capitalizedDay = dayName.charAt(0).toUpperCase() + dayName.slice(1);

    if (loading) return <p>Laden...</p>;
    if (error) return <p>Er ging iets mis bij het ophalen van het schema.</p>;

    return (
        <>
            <main>
                <h1>{capitalizedDay}</h1>

                {todaySchedule ? (
                    DAY_PARTS.map((part) => (
                        <DaypartSection key={part.value} title={part.label}>
                            {todaySchedule.tasks
                                .filter((task) => task.dayPart === part.value)
                                .map((task) => (
                                    <TaskCard
                                        key={task.id}
                                        title={task.title}
                                        subtasks={task.subtasks}
                                    />
                                ))}
                        </DaypartSection>
                    ))
                ) : (
                    <p>Geen schema gevonden voor vandaag.</p>
                )}

            )
            </main>

        </>
    )
}
export default DailySchedule