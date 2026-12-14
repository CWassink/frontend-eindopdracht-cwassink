import './FormMessage.css'

function FormMessage({message, type}) {

    if (!message) return null;

    return (
        <p className={`form-message-${type}`} role="alert">
            {message}

        </p>

    )
}
export default  FormMessage

