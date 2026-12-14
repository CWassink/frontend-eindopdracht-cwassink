import './StatusBadge.css'

function StatusBadge({status, percentage}) {

    return (
        <span className={`status-badge-${status}`}>
            {status === "open" && "○"}
            {status === "busy" && `${percentage}%`}
            {status === "done" && "✓"}
        </span>
    )
}

export default StatusBadge