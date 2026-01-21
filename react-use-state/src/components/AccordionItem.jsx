import { useState } from "react"

function AccordionItem(props) {

    // settiamo la var di stato del componente per gestire l'apertura
    const [isOpen, setIsOpen] = useState(false);

    // destrutturiamo props
    const { title, description } = props;

    // funzione di gestione valore Open
    function handleOpen() {
        // setto il valore booleano al suo esatto opposto
        setIsOpen((current) => !current);
    }

    return (
        <>
            <button onClick={handleOpen}
                className="accordion-button">{title}
            </button>
            <div className="description-card">
                {isOpen && <p>{description}</p>}
            </div>
        </>
    )
}

export default AccordionItem