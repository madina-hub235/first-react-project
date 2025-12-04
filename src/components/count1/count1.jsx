import React from 'react';
import './count1.css'
import { useState } from 'react'

const Counter = () => {

    const [count, setCount] = useState(0)
    console.log(count);

    const Minus = () => {
        if (count > 0) {
            setCount(count - 1)
        } else {
            console.log('swdd');
        }
    }

    const Plus = () => {
        setCount(count + 1)
    }

    const Reset = () => {
        setCount(0)
    }


    return (
        <div>
            <div className="card_holder">
                <div className="card">
                    <h1>{count}</h1>

                    <div className="btn_holder1">
                        <button className='btn_count' onClick={Minus}>Minus</button>
                        <button onClick={Plus}>Plus</button>
                    </div>

                    <div className="btn_holder2">
                        <button onClick={Reset}>Reset</button>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Counter;