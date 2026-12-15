import './DaypartSection.css'


function DaypartSection({title, children}) {

    return (
        <section className="daypart-section">
           <h2>{title}</h2>
            {children}
        </section>
    )
}
export default DaypartSection;