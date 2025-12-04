import { useEffect, useState } from 'react';
import './inputs.css'

const Inputs = () => {

    // const [val, setVal] = useState('')
    // console.log(val);

    const [key, setKey] = useState('')
    console.log(key);

    // const handleKeyDown = (e) => {
    //     if (e.key === "Enter") {
    //         localStorage.setItem("password", key);
    //         console.log("Сохранено:", key);
    //     }
    // };

    const handleSave = () => {
        localStorage.setItem("password", key);
        console.log("Сохранено:", key);
    };

    const handleRemove = () => {
        localStorage.removeItem("password");
        console.log("Удалено");
    };


    return (
        <div>
            {/* <input type="text" value={val} onChange={(e) => setVal(e.target.value)} />
            <h1>{val}</h1> */}


            <input id="input" type="text" value={key} onChange={(e) => setKey(e.target.value)}/>
            <button id='storage_buttons' onClick={handleSave}>Save</button>
            <button id='storage_buttons' onClick={handleRemove}>Remove</button>
            <h2 className='password_text'>{key}</h2>


        </div>
    );
}

export default Inputs;