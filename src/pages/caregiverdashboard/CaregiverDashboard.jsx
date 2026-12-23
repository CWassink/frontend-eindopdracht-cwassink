import './CaregiverDashboard.css';
import useFetch from '../../helpers/useFetch.js';
import { STATUS_MAP } from '../../constants/taskStatus.js';
import ClientCard from '../../components/clientcard/ClientCard.jsx';

function CaregiverDashboard() {
    const { data, loading, error } = useFetch('/schedules');
    const today = new Date().toLocaleDateString('sv-SE');
    const todaySchedules = data ? data.filter((schedule) => schedule.date === today) : [];
    const todayText = new Date().toLocaleDateString('nl-NL', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
    return (
        <>
            <section className="dashboard-header">
                <h1>{todaySchedules.length === 1 ? 'Mijn kind' : 'Mijn kinderen'}</h1>
                <h2>{todayText}</h2>
            </section>
            {loading && <p>Laden...</p>}
            {error && <p>Er ging iets mis.</p>}
            {!loading && todaySchedules.length === 0 && <p>Er zijn vandaag nog geen schema's.</p>}
            <div className="dashboard-cards">
            {todaySchedules.map((schedule) => (
                <ClientCard
                    key={schedule.id}
                    name={schedule.userName}
                    tasks={schedule.tasks.map((task) => ({
                        id: task.id,
                        title: task.title,
                        dayPart: task.dayPart,
                        status: STATUS_MAP[task.status],
                        percentage: task.percentComplete,
                    }))}
                />
            ))}
            </div>
        </>
    );
}

export default CaregiverDashboard;