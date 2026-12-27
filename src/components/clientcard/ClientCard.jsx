import './ClientCard.css'
import Button from '../button/Button';
import StatusBadge from '../statusbadge/StatusBadge';
import { DAY_PARTS } from '../../constants/dayParts.js';
import { useState } from 'react';


function ClientCard({name, tasks, handleAddTask, handleDownload}) {

    const [isOpen, setIsOpen] = useState(false);
    const doneCount= tasks.filter(task => task.status === "done").length;
    const totalCount = tasks.length;


    return (
        <section className="client-card">
           <div className="client-card-header">
            <h2>{name}</h2>
               <span>{doneCount} van de {totalCount} taken voltooid</span>
            <button type="button" className="pulldown" onClick={() =>setIsOpen(!isOpen)} aria-label={`Bekijk de taken van ${name}`} >
                {isOpen ? "▲" : "▼"}
            </button>
           </div>

            {isOpen && (<div className="client-card-details" >

            <div className="client-card-dayparts">
            {DAY_PARTS.map((part) => (
            <div key ={part.value}>
                <h3>{part.label}</h3>


            <ul className="client-card-list">
                {tasks
                    .filter((task) => task.dayPart === part.value)
                    .map((task) => (
                    <li key={task.id}>
                        {task.title}
                       <StatusBadge status={task.status}
                        percentage={task.percentage}/>

                    </li>
                ))}
            </ul>
            </div>

            ))}
            </div>
            <div className="client-card-legend">
                <span>
                    <StatusBadge status="open" />
                    Taak open
                </span>
                <span>
                    <StatusBadge status="busy" percentage={50} />
                    Taak bezig
                </span>
                <span>
                    <StatusBadge status="done"/>
                    Taak afgerond
                </span>
            </div>

            <div className={"client-card-buttons"}>
            <Button label="Taak toevoegen" variant="secondary" handleClick={handleAddTask} />
            <Button label="Schema downloaden" variant="secondary" handleClick={handleDownload}/></div>

            </div>
            )}
        </section>
    )
}
export default ClientCard