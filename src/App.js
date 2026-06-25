import logo from './logo.svg';
import './App.css';
import Final from './first_component.js';
import { useState } from 'react';

//increment, decrement and reset button.
function App() {
  const [cnter,setcnter]=useState(0);
  function onclick1(){
    setcnter(cnter-1);
  }
  function onclick2(){
    setcnter(cnter+1);
  }
  function onclick3(){
    setcnter(0);
  }
  return (<>
  <div className='Body'>
    <div className='counter'>{cnter}</div>
    <button onClick={onclick2} className='button'>increment</button>
    <button onClick={onclick1} className='button'>decrement</button>
    <button onClick={onclick3} className='button'>reset</button>
  </div>
  </>);
}



export default App;
