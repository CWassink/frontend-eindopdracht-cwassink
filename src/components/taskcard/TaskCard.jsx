import './TaskCard.css'
import SubtaskItem from "../subtaskitem/SubtaskItem.jsx";
import Button from "../button/Button.jsx";

function TaskCard({title, subtasks, pictogramUrl, handleToggleSubtask, handleFinish}) {
    const allDone = subtasks.every((subtask) => subtask.completed);
    return (
        <div className="task-card">
            {pictogramUrl && <img src={pictogramUrl} alt={title} />}

            <div className="task-card-content">
                <h3>{title}</h3>
                <ul className="task-card-list">
                    {subtasks.map((subtask) => (
                        <li key={subtask.id}>
                            <SubtaskItem
                                id={`subtask-${subtask.id}`}
                                title={subtask.title}
                                completed={subtask.completed}
                                handleToggle={() => handleToggleSubtask(subtask.id)}
                            />
                        </li>
                    ))}
                </ul>
                <Button
                    label="Taak klaar!"
                    variant="success"
                    disabled={!allDone}
                    handleClick={handleFinish}
                />
            </div>
        </div>)
}

export default TaskCard;