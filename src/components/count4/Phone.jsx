import { useState } from 'react';
import './Phone.css';

function Phone() {

    const [img, setImg] = useState(0);
    const [data] = useState([
        {
            color: "black",
            img: "https://gorbushka-moscow.ru/storage/images/products/vqETDVrLIQnEILx3lPc9aY5LxvWP3zAF1dbsbUOy.webp"
        },
        {
            color: "grey",
            img: "https://www.myphone.kg/cache/files/22614.png_w800_h800_resize.png?t=1761826332"
        },
        {
            color: "purple",
            img: "https://object.pscloud.io/cms/cms/Photo/img_0_77_5799_0_1_Gnu9PD.jpg"
        },
        {
            color: "green",
            img: "https://lite-mobile.ru/image/cache/catalog/import_files/66/665e0e060e4b11f0842400155db5ff28_41da19b40e5411f0842400155db5ff28-1200x1200.jpeg"
        },
        {
            color: "yellow",
            img: "https://img.mta.ua/image/cache/data/foto/z194/19406/photos/Samsung-Galaxy-S24-Ultra-S928-12512GB-Titanium-Yellow-02-600x600.jpg"
        }
    ]);


    return (

        <div className='Store'>

            <img src={data[img].img} alt="phone" />

            <div className='btns' >
                {
                    data.map((elem, i) => (
                        <button key={i} onClick={() => setImg(i)} style={{ borderColor: elem.color, background: img === i ? elem.color : null, color: img === i ? "white" : "black" }}>{elem.color}</button>
                    ))
                }
            </div>

        </div>
    );
}

export default Phone;