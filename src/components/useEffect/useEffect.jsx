import React, { useEffect, useState } from 'react';
import './useEffect.css';

import image1 from '../../assets/image1.jpg';
import image2 from '../../assets/image2.jpg';
import image3 from '../../assets/image3.jpg';
import image4 from '../../assets/image4.jpg';

const UseEffect = () => {

    // const [count, setCount] = useState(0)

    // useEffect(() => {
    //     console.log('Log!!');
    // }, [])



    const images = [image1, image2, image3, image4];
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex(prev => (prev + 1) % images.length);
        }, 1500);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className='nature'>

            {/* <h1 style={{ color: 'black' }}>{count}</h1>       
            <button onClick={() => setCount(count + 1)}>+</button>
            <button onClick={() => setCount(count - 1)}>-</button> */}

            <img className='big_picture' src={images[index]} alt="" />
            <div className='small_pictures_holder'>
                {
                    images.map((img, i) => (
                        <img className='small_pictures' key={i} src={img} alt="" style={{ border: i === index ? "4px solid red" : "2px solid transparent" }} />
                    ))
                }
            </div>
        </div>
    );
};

export default UseEffect;