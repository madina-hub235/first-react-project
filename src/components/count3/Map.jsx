import './Map.css'
import { useState } from 'react';

function Map() {
  const [img, setImg] = useState(0)
  const [data, setData] = useState([
    {
      name: "Same",
      age: 56,
      bg: 'lightgreen',
      img: 'https://images.pexels.com/photos/2876486/pexels-photo-2876486.png?auto=compress&cs=tinysrgb&dpr=1&w=500'
    },
    {
      name: "Bob",
      age: 34,
      bg: 'gold',
      img: 'https://img.freepik.com/foto-gratuito/giovane-uomo-barbuto-con-camicia-a-righe_273609-5677.jpg?semt=ais_incoming&w=740&q=80'
    },
    {
      name: "Alice",
      age: 12,
      bg: 'pink',
      img: 'https://kidsfirstdrc.org/wp-content/uploads/2024/02/kids-first-kid.png'
    }
  ])

  console.log('Data>>>', data);
  

  return (
    <div className='App'>
      <img src={data[img].img} alt='mj,' />
      {
        data.map((elem, i) => (
          <div style={{backgroundColor: elem.bg}} className='box'>
            <h2>{elem.name}</h2>
            <p>{elem.age}</p>
            <button onClick={() => setImg(i)}>Select</button>
          </div>
        ))
      }
    </div>
  )
}

export default Map;