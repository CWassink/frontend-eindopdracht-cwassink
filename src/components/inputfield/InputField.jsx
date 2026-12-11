import './InputField.css'

function InputField({label,placeholder, type, value, onChange,required,error, id }) {

    return (

        <div className="input-field">
        <label htmlFor={id}>{label}</label>
        <input className={error ? "input-has-error" : ""} id={id} placeholder={placeholder} type={type} value={value} onChange={onChange} required={required}/>

            {error && <p className="input-error">{error}</p>}
        </div>

    )
}
export default InputField;