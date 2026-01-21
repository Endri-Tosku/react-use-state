import languages from "./languages";
import AccordionItem from "./AccordionItem";
function AccordionList() {
    return (
        <div className="c-tot">

            <div className="container">
                <h1>Learn Webb development</h1>

                <div className="accordion-item">
                    {languages.map((languages) => (
                        <AccordionItem key={languages.id}
                            title={languages.title}
                            description={languages.description}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default AccordionList