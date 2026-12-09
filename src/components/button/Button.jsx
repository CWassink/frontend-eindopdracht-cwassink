import './Button.css'

function Button({label, variant, disabled, onClick}) {


    return(
        <button className={`button-${variant}`} disabled={disabled} onClick={onClick}>
            {label}
        </button>

    )
}

export default Button