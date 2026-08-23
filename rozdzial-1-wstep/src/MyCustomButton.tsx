import { useState } from 'react';

function MyCustomButton() {
    const [text, setText] = useState("W trakcie");

    return (
        <>
            <button
                type="button"
                style={{color: "white",
                    backgroundColor: "DodgerBlue",
                    padding: "10px",
                    fontFamily: "Sans-Serif"}}
                onClick={() => {if(text == "W trakcie") setText("Ukończony"); else setText("W trakcie");}}

            >{text}</button>
        </>
    )
}

export default MyCustomButton;