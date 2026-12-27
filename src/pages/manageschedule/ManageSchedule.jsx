import './ManageSchedule.css';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useFetch from '../../helpers/useFetch';
import { apiRequest } from '../../helpers/api.js';
import { getErrorMessage } from '../../helpers/errorMessages.js';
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
        { title: '', dayPart: '', subtasks: [''], pictogram: null, isOpen: true },
    ]);
    const [submitError, setSubmitError] = useState(null);
    const [submitting, setSubmitting] = useState(false);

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
        setTasks([...tasks, { title: '', dayPart: '', subtasks: [''], pictogram: null, isOpen: true }]);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setSubmitError(null);
        setSubmitting(true);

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
        } catch (error) {
            setSubmitError(getErrorMessage(error));
            setSubmitting(false);
        }
    }

    if (loading) return <p>Kinderen laden...</p>;
    if (error) return <FormMessage message={getErrorMessage(error)} type="error" />;

    return (
        <section className="manage-schedule">
            <h1>{id ? 'Taken toevoegen' : 'Schema aanmaken'}</h1>

            <form onSubmit={handleSubmit}>
                {!id && (
                    <>
                        <div className="form-card">
                            <SelectField
                                id="client-select"
                                label="Kind kiezen *"
                                placeholder="Kies een kind"
                                options={clientOptions}
                                value={clientId}
                                onChange={(e) => setClientId(e.target.value)}
                                required={true}
                            />
                        </div>

                        <div className="form-card">
                            <InputField
                                id="schedule-date"
                                label="Datum *"
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required={true}
                            />
                        </div>
                    </>
                )}

                {tasks.map((task, index) => (
                    <div className="form-card" key={index}>
                        <div className="task-card-header">
                            <h2>{task.title || `Taak ${index + 1}`}</h2>
                            <button
                                type="button"
                                className="pulldown"
                                aria-label={task.isOpen ? 'Taak inklappen' : 'Taak uitklappen'}
                                onClick={() => updateTask(index, 'isOpen', !task.isOpen)}
                            >
                                {task.isOpen ? '▲' : '▼'}
                            </button>
                        </div>

                        {task.isOpen && (
                            <>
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

                                <div className="subtask-add">
                                    <Button label="+ Subtaak" variant="secondary" handleClick={() => addSubtask(index)} />
                                </div>

                                <SelectField
                                    id={`daypart-${index}`}
                                    label="Dagdeel *"
                                    placeholder="Kies je dagdeel"
                                    options={DAY_PARTS}
                                    value={task.dayPart}
                                    onChange={(e) => updateTask(index, 'dayPart', e.target.value)}
                                    required={true}
                                />

                                <div className="task-actions">
                                    <div className="pictogram-upload">
                                        <input
                                            className="pictogram-input"
                                            id={`pictogram-${index}`}
                                            type="file"
                                            accept="image/png, image/jpeg"
                                            onChange={(e) => updateTask(index, 'pictogram', e.target.files[0])}
                                        />
                                        <label className="pictogram-label" htmlFor={`pictogram-${index}`}>
                                            Pictogram uploaden
                                        </label>
                                        <span className="pictogram-name">
                                            {task.pictogram ? task.pictogram.name : 'PNG of JPG, max 2 MB'}
                                        </span>
                                    </div>

                                    {index === tasks.length - 1 && (
                                        <Button label="Nieuwe taak" variant="secondary" handleClick={addTask} />
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                ))}

                <div className="form-footer">
                    <p className="required-note">Velden met * zijn verplicht.</p>
                    <FormMessage message={submitError} type="error" />
                    <Button
                        label={submitting ? 'Bezig...' : id ? 'Taken opslaan' : 'Schema maken'}
                        variant="primary"
                        type="submit"
                        disabled={submitting}
                    />
                </div>
            </form>
        </section>
    );
}

export default ManageSchedule;