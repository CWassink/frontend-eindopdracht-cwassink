import './SelectField.css'

function SelectField({label, options,value,onChange, id, required, placeholder}) {

    return (
        <div className="select-field">
            <label htmlFor={id}>{label}</label>
            <select id={id} value={value} onChange={onChange} required={required}>
                <option value="">{placeholder}</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    )
}
export default SelectField