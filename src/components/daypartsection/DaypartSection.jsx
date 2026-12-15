import './DaypartSection.css'


function DaypartSection({title, children}) {

    return (
        <section className="daypart-section">
           <h2>{title}</h2>
            <div className="daypart-section-tasks">{children}</div>
        </section>
    )
}
export default DaypartSection;
