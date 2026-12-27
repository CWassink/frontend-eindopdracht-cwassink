import './CaregiverDashboard.css';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useFetch from '../../helpers/useFetch.js';
import { downloadSchedulePdf } from '../../helpers/downloadPdf.js';
import { STATUS_MAP } from '../../constants/taskStatus.js';
import ClientCard from '../../components/clientcard/ClientCard.jsx';
import FormMessage from '../../components/formmessage/FormMessage.jsx';
import {getErrorMessage} from "../../helpers/errorMessages.js";

function CaregiverDashboard() {
    const { data, loading, error, refetch } = useFetch('/schedules');
    const navigate = useNavigate();
    const [downloadError, setDownloadError] = useState(null);

    useEffect(() => {
        const intervalId = setInterval(refetch, 30000);
        return () => clearInterval(intervalId);
    }, [refetch]);

    const today = new Date().toLocaleDateString('sv-SE');
    const todaySchedules = data ? data.filter((schedule) => schedule.date === today) : [];
    const todayText = new Date().toLocaleDateString('nl-NL', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    async function handleDownload(scheduleId) {
        try {
            setDownloadError(null);
            await downloadSchedulePdf(scheduleId);
        } catch {
            setDownloadError('Het schema kon niet worden gedownload. Probeer het later opnieuw.');
        }
    }

    return (
        <>
            <section className="dashboard-header">
                <h1>{todaySchedules.length === 1 ? 'Mijn kind' : 'Mijn kinderen'}</h1>
                <h2>{todayText}</h2>
            </section>
            {error && <FormMessage message={getErrorMessage(error)} type="error" />}
            <FormMessage message={downloadError} type="error" />

            {loading && !data && <p>Laden...</p>}
            {!error && !loading && todaySchedules.length === 0 && <p>Er zijn vandaag nog geen schema's.</p>}

            <div className="dashboard-cards">
                {todaySchedules.map((schedule) => (
                    <ClientCard
                        key={schedule.id}
                        name={schedule.userName}
                        handleAddTask={() => navigate(`/schema/${schedule.id}`)}
                        handleDownload={() => handleDownload(schedule.id)}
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