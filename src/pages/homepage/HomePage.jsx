import './HomePage.css'
import Button from '../../components/button/Button'
import InputField from "../../components/inputfield/InputField.jsx";
import StatusBadge from "../../components/statusbadge/StatusBadge.jsx";
import FormMessage from "../../components/formmessage/FormMessage.jsx";
import SubtaskItem from "../../components/subtaskitem/SubtaskItem.jsx";
import SelectField from "../../components/selectfield/SelectField.jsx";
import TaskCard from "../../components/taskcard/TaskCard.jsx";
import DaypartSection from "../../components/daypartsection/DaypartSection.jsx";


function HomePage() {
    function handleLogin() {
        console.log('clicked');
    }

    return (
        <>

            <DaypartSection title="Ochtend">
                <TaskCard
                    title="Tandenpoetsen"
                    subtasks={[
                        { id: 4, title: "Tandenborstel pakken", completed: true },
                        { id: 5, title: "Tandpasta erop doen", completed: false }
                    ]}
                    handleToggleSubtask={(id) => console.log("Subtaak aangeklikt:", id)}
                    handleFinish={() => console.log("Taak klaar!")}
                />
                <TaskCard
                    title="Bed opmaken"
                    pictogramUrl="/bed.png"
                    subtasks={[
                        { id: 1, title: "Kussen recht leggen", completed: true },
                        { id: 2, title: "Dekbed verspreiden", completed: true },
                        { id: 3, title: "Dekbed openslaan", completed: true }
                    ]}
                    handleToggleSubtask={(id) => console.log("Subtaak aangeklikt:", id)}
                    handleFinish={() => console.log("Taak klaar!")}
                />
            </DaypartSection>
            <InputField
                id="taak"
                label="Taak *"
                type="text"
                placeholder="Bijvoorbeeld: Bed opmaken"
            />

            <InputField
                id="gebruikersnaam"
                label="Gebruikersnaam *"
                type="text"
                placeholder="Bijvoorbeeld: sem"
                error="Dit veld is verplicht"
            />
            <Button label="Inloggen" variant="primary" handleClick={handleLogin}/>
            <Button label="Registreren" variant="secondary" handleClick={handleLogin}/>
            <Button label="Taak klaar!" variant="success" handleClick={handleLogin}/>


            <StatusBadge status="open" />
            <StatusBadge status="busy" percentage={80} />
            <StatusBadge status="done" />

            <FormMessage type="success" message="Schema opgeslagen!" />
            <FormMessage type="error" message="Deze gebruikersnaam bestaat al." />
            <FormMessage type="error" message="" />

            <SubtaskItem id="sub1" title="Kussen recht leggen" completed={false} handleToggle={() => console.log("geklikt")} />
            <SubtaskItem id="sub2" title="Dekbed verspreiden" completed={true} handleToggle={() => console.log("geklikt")} />

            <SelectField
                id="dagdeel"
                label="Dagdeel *"
                options={[
                    { value: "OCHTEND", label: "Ochtend" },
                    { value: "MIDDAG", label: "Middag" },
                    { value: "AVOND", label: "Avond" }
                ]}
                placeholder="Kies je dagdeel"
            />
            <TaskCard
                title="Bed opmaken"
                pictogramUrl="/bed.png"
                subtasks={[
                    { id: 1, title: "Kussen recht leggen", completed: true },
                    { id: 2, title: "Dekbed verspreiden", completed: true },
                    { id: 3, title: "Dekbed openslaan", completed: true }
                ]}
                handleToggleSubtask={(id) => console.log("Subtaak aangeklikt:", id)}
                handleFinish={() => console.log("Taak klaar!")}
            />


        </>
    )

}
export default HomePage