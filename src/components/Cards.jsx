import "./Cards.css"
const Cards =()=>{
    return(
        <div className="cards">
            <div className="left">
            <h4>Surface tokens</h4>
            <p>Cards use Tailwind dark:variants. 
            Inline script in index.html applies 
            the correct class before paint.</p>
            </div>

            <div className="right">
                <h4>Memoized panel</h4>
                <p>This card does not subscribe to theme context.
                    Parent toggles should not thrash unrelated UI.

                </p>
            </div>
        </div>
    )
}

export default Cards;