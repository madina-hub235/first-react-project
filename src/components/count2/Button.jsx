import React, { useState } from 'react';
import './Button.css'

const Button = () => {
    const [count, setCount] = useState(null)
    console.log(count);

    const [count2, setCount2] = useState(null)
    console.log(count2)

    return (
        <div>
            <div className="btn_wrapper">
                <button className={`square first ${count === 0 ? 'active' : ''}`} onClick={() => setCount(0)}>1</button>
                <button className={`square second ${count === 1 ? 'active' : ''}`} onClick={() => setCount(1)}>2</button>
                <button className={`square third ${count === 2 ? 'active' : ''}`} onClick={() => setCount(2)}>3</button>
                <button className={`square forth ${count === 3 ? 'active' : ''}`} onClick={() => setCount(3)}>4</button>
            </div>

            <ul>
                <li className={`li ${count2 === 0 ? 'active2' : ''}`} onClick={() => setCount2(0)}>HTML</li>
                <li className={`li ${count2 === 1 ? 'active2' : ''}`} onClick={() => setCount2(1)}>CSS</li>
                <li className={`li ${count2 === 2 ? 'active2' : ''}`} onClick={() => setCount2(2)}>JAVA</li>
                <li className={`li ${count2 === 3 ? 'active2' : ''}`} onClick={() => setCount2(3)}>C++</li>
                <li className={`li ${count2 === 4 ? 'active2' : ''}`} onClick={() => setCount2(4)}>C#</li>
            </ul>

        </div>
    )
}

export default Button;