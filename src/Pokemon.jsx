import { color } from "./util";
import {useState} from 'react';

function Pokemon({ src, name, type, setPokedex}) {

    const [caught, setCaught] = useState("");

    function handleCatch() {
        setCaught(true);
        setPokedex(prev => [
            ...prev, {name: name, src: src}
        ])

    }

    return (
        <li className={caught ? "caught" : ""}>
            <p><img src={src} alt={name} /></p>
            <p>
                <span> {name} </span> 
                <span> | </span>
                <span style={{ color: color(type) }}> {type} </span>
                <br /> <br />
                <button onClick={handleCatch} disabled={caught}>Catch</button>
            </p>
        </li>
    )
}

export default Pokemon;