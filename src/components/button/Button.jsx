import './Button.css'

function Button({label, variant, disabled, handleClick}) {


    return(
        <button className={`button-${variant}`} disabled={disabled} onClick={handleClick}>
            {label}
        </button>

    )
}

export default Button