import './SubtaskItem.css'

function SubtaskItem({id, title, completed, handleToggle}) {

    return (
        <div className="subtask-item">
            <input type="checkbox" id={id} checked={completed} onChange={handleToggle}/>
            <label htmlFor={id}>{title}</label>

        </div>
    )
}
export default SubtaskItem