import './App.css'
import { useState } from 'react';
import Button from './components/count2/Button';
import Counter from './components/count1/count1';
import Map from './components/count3/Map';
import Phone from './components/count4/Phone';
import Input from './components/count5/inputs';
import UseEffect from './components/useEffect/useEffect';
import UseEffect2 from './components/useEffect2/useEffect2';

function App() {
  // const [inp, setInp] = useState('')
  // console.log(inp);
  


  return (
    <div className='App'>
      {/* <Counter /> */}
      {/* <Button /> */}
      {/* <Map />  */}
      {/* <Phone /> */}
      {/* <Input /> */}
      {/* <UseEffect /> */}
      <UseEffect2 />


      {/* <input type="text" value={inp} onChange={(e) => setInp(e.target.value)}/>
      <h1>{inp}</h1> */}
    </div>
  )
};

export default App;