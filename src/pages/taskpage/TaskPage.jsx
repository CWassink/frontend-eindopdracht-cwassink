import './TaskPage.css';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useFetch from '../../helpers/useFetch';
import { fetchPictogramUrl } from '../../helpers/pictogram.js';
import { DAY_PARTS } from '../../constants/dayParts.js';
import TaskCard from '../../components/taskcard/TaskCard.jsx';
import Button from '../../components/button/Button.jsx';
import FormMessage from '../../components/formmessage/FormMessage.jsx';
import useTaskActions from "../../helpers/useTaskActions.js";
import {getErrorMessage} from "../../helpers/errorMessages.js";

function TaskPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data, loading, error, refetch } = useFetch('/schedules');
    const [pictogramUrl, setPictogramUrl] = useState(null);
    const { successMessage, errorMessage, handleToggleSubtask, handleFinish } = useTaskActions(refetch);


    useEffect(() => {
        let url = null;
        let cancelled = false;

        async function loadPictogram() {
            url = await fetchPictogramUrl(id);
            if (!cancelled) setPictogramUrl(url);
        }

        loadPictogram();

        return () => {
            cancelled = true;
            setPictogramUrl(null);
            if (url) URL.revokeObjectURL(url);
        };
    }, [id]);



    const today = new Date().toLocaleDateString('sv-SE');
    const todaySchedule = data?.find((schedule) => schedule.date === today);
    const dayOrder = DAY_PARTS.map((part) => part.value);
    const tasks = todaySchedule
        ? [...todaySchedule.tasks].sort(
            (a, b) => dayOrder.indexOf(a.dayPart) - dayOrder.indexOf(b.dayPart) || a.sortOrder - b.sortOrder
        )
        : [];
    const index = tasks.findIndex((task) => task.id === Number(id));
    const task = tasks[index];
    const previousTask = tasks[index - 1];
    const nextTask = tasks[index + 1];

    const dayName = new Date().toLocaleDateString('nl-NL', { weekday: 'long' });
    const capitalizedDay = dayName.charAt(0).toUpperCase() + dayName.slice(1);

    if (loading && !data) return <p>Laden...</p>;
    if (error) return <FormMessage message={getErrorMessage(error)} type="error" />;
    if (!task) return <p>Deze taak hoort niet bij je schema van vandaag.</p>;

    return (
        <section className="task-page">
            <h1>{capitalizedDay}</h1>
            <FormMessage message={successMessage} type="success" />
            <FormMessage message={errorMessage} type="error" />

            <TaskCard
                title={task.title}
                subtasks={task.subtasks}
                pictogramUrl={pictogramUrl}
                handleToggleSubtask={(subtaskId) =>
                    handleToggleSubtask(task.subtasks.find((subtask) => subtask.id === subtaskId))
                }
                handleFinish={() => handleFinish(task.id)}
            />

            <div className="task-page-nav">
                <Button
                    label="← Vorige taak"
                    variant="secondary"
                    disabled={!previousTask}
                    handleClick={() => navigate(`/taak/${previousTask.id}`)}
                />
                <Button
                    label="Volgende taak →"
                    variant="secondary"
                    disabled={!nextTask}
                    handleClick={() => navigate(`/taak/${nextTask.id}`)}
                />
            </div>
        </section>
    );
}

export default TaskPage;