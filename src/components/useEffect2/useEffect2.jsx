import React, { useEffect, useState } from 'react';
import './UseEffect2.css';

const UseEffect2 = () => {

    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex(prev => (prev >= 3 ? 0 : prev + 1));
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    let text = 0;

    if (index === 1) {
        text = 20;
    } else if (index === 2) {
        text = 50;
    } else if (index === 3) {
        text = 100;
    }

    const color = () => {
        if (index === 1) {
            return 'red';
        } else if (index === 2) {
            return 'orange';
        } else if (index === 3) {
            return 'green';
        }
        return '';
    };

    return (
        <div className='container_box'>
            <div className="box">

                <div style={{ background: color(), transition: "0.2s" }} className={index > 0 ? 'btr' : null}></div>
                <div style={{ background: color(), transition: "0.2s" }} className={index > 1 ? 'btr' : null}></div>
                <div style={{ background: color(), transition: "0.2s" }} className={index > 2 ? 'btr' : null}></div>

            </div>

            <p>{text}%</p>

        </div>
    );
};

export default UseEffect2;