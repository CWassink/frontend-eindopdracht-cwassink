import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useFetch from '../../helpers/useFetch';
import { apiRequest } from '../../helpers/api.js';
import { DAY_PARTS } from '../../constants/dayParts.js';
import SelectField from '../../components/selectfield/SelectField';
import InputField from '../../components/inputfield/InputField';
import Button from '../../components/button/Button.jsx';
import FormMessage from '../../components/formmessage/FormMessage.jsx';

function ManageSchedule() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: clients, loading, error } = useFetch('/users/clients');
    const { data: schedules } = useFetch('/schedules');

    const [clientId, setClientId] = useState('');
    const [date, setDate] = useState('');
    const [tasks, setTasks] = useState([
        { title: '', dayPart: '', subtasks: [''], pictogram: null },
    ]);
    const [submitError, setSubmitError] = useState(null);

    const clientOptions = clients
        ? clients.map((client) => ({ value: client.id, label: client.name }))
        : [];

    function updateTask(index, field, value) {
        setTasks(tasks.map((task, i) => (i === index ? { ...task, [field]: value } : task)));
    }

    function updateSubtask(taskIndex, subIndex, value) {
        setTasks(tasks.map((task, i) => {
            if (i !== taskIndex) return task;
            const subtasks = task.subtasks.map((sub, j) => (j === subIndex ? value : sub));
            return { ...task, subtasks };
        }));
    }

    function addSubtask(taskIndex) {
        setTasks(tasks.map((task, i) => (i === taskIndex ? { ...task, subtasks: [...task.subtasks, ''] } : task)));
    }

    function addTask() {
        setTasks([...tasks, { title: '', dayPart: '', subtasks: [''], pictogram: null }]);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setSubmitError(null);

        try {
            let scheduleId = id ? Number(id) : null;

            if (!scheduleId) {
                const existing = schedules?.find(
                    (s) => s.userId === Number(clientId) && s.date === date
                );

                if (existing) {
                    scheduleId = existing.id;
                } else {
                    const client = clients.find((c) => String(c.id) === clientId);
                    const dateText = new Date(date).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' });
                    const schedule = await apiRequest('post', '/schedules', {
                        name: `${client.name} - ${dateText}`,
                        date: date,
                        userId: Number(clientId),
                    });
                    scheduleId = schedule.id;
                }
            }

            for (const task of tasks) {
                const newTask = await apiRequest('post', '/tasks', {
                    title: task.title,
                    dayPart: task.dayPart,
                    scheduleId: scheduleId,
                });

                for (const subtask of task.subtasks) {
                    if (subtask.trim() === '') continue;
                    await apiRequest('post', '/subtasks', {
                        title: subtask,
                        taskId: newTask.id,
                    });
                }

                if (task.pictogram) {
                    const formData = new FormData();
                    formData.append('file', task.pictogram);
                    await apiRequest('post', `/tasks/${newTask.id}/pictogram`, formData);
                }
            }

            navigate('/overzicht');
        } catch {
            setSubmitError('Het schema kon niet worden opgeslagen. Controleer de velden en probeer het opnieuw.');
        }
    }

    if (loading) return <p>Kinderen laden...</p>;
    if (error) return <p>Er ging iets mis bij het ophalen van de kinderen.</p>;

    return (
        <section className="manage-schedule">
            <h1>{id ? 'Taken toevoegen' : 'Schema aanmaken'}</h1>

            <form onSubmit={handleSubmit}>
                {!id && (
                    <>
                        <SelectField
                            id="client-select"
                            label="Kind kiezen *"
                            placeholder="Kies een kind"
                            options={clientOptions}
                            value={clientId}
                            onChange={(e) => setClientId(e.target.value)}
                            required={true}
                        />

                        <InputField
                            id="schedule-date"
                            label="Datum *"
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required={true}
                        />
                    </>
                )}

                {tasks.map((task, index) => (
                    <div className="task-block" key={index}>
                        <InputField
                            id={`task-title-${index}`}
                            label="Taak *"
                            placeholder="Bijvoorbeeld: Bed opmaken"
                            value={task.title}
                            onChange={(e) => updateTask(index, 'title', e.target.value)}
                            required={true}
                        />

                        {task.subtasks.map((subtask, subIndex) => (
                            <InputField
                                key={subIndex}
                                id={`subtask-${index}-${subIndex}`}
                                label={`Subtaak ${subIndex + 1}`}
                                placeholder="Bijvoorbeeld: Kussen recht leggen"
                                value={subtask}
                                onChange={(e) => updateSubtask(index, subIndex, e.target.value)}
                            />
                        ))}
                        <Button label="+ Subtaak" variant="secondary" handleClick={() => addSubtask(index)} />

                        <SelectField
                            id={`daypart-${index}`}
                            label="Dagdeel *"
                            placeholder="Kies je dagdeel"
                            options={DAY_PARTS}
                            value={task.dayPart}
                            onChange={(e) => updateTask(index, 'dayPart', e.target.value)}
                            required={true}
                        />

                        <label htmlFor={`pictogram-${index}`}>Pictogram (PNG of JPG, max 2 MB)</label>
                        <input
                            id={`pictogram-${index}`}
                            type="file"
                            accept="image/png, image/jpeg"
                            onChange={(e) => updateTask(index, 'pictogram', e.target.files[0])}
                        />
                    </div>
                ))}

                <Button label="Nieuwe taak" variant="secondary" handleClick={addTask} />
                <FormMessage message={submitError} type="error" />
                <Button label={id ? 'Taken opslaan' : 'Schema maken'} variant="primary" type="submit" />
            </form>
        </section>
    );
}

export default ManageSchedule;