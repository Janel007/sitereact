import React, {useEffect} from 'react'
import TopPage from "./TopPage.jsx";

export default function Upbutton() {

    const upup = () => {
        window.scrollTo(0, 0);
    };

    /*
    function upup () {
        useEffect(() => {
                window.scrollTo(0,0)
            }, []
        )
    }
     */

    return (
        <button className="btn" onClick={upup}>
            <img src="image/up.png" style={{height: "40px", width: "40px", display: "flex", justifyContent: "center", alignItems: "center", position:"fixed", right: "15px", bottom: "15px", filter: "brightness(50%)"}} alt="..."/>
        </button>
    )
}
