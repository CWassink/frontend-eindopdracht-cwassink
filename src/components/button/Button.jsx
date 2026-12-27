import './Button.css'

function Button({ label, variant, disabled, handleClick, type = 'button' }) {

    return (
        <button type={type} className={`button-${variant}`} disabled={disabled} onClick={handleClick}>
            {label}
        </button>
    );
}

export default Button