import { useState } from 'react'
import './App.css'
import Display from './components/Display'
import Buttons from './components/Buttons'
function App() {
  const icons = ['C','1','2','+','3','4','-','5','6','*','7','8','/','=','9','0','.','AC']
  const [num,setNum] = useState('');
  const handleOnclick = (e)=>{
    if(e.target.value === 'AC'){
      setNum('');
    }else if(e.target.value === '='){
      const result = eval(num);
      setNum(String(result));
      
    }else if(e.target.value === 'C'){
      setNum(num.slice(0, -1));
    }
    else{
      const newNumDisplay = num + e.target.value;
      setNum(newNumDisplay);

    }
  }
  
  return (
    <>
      <h1 className='text-5xl text-blue-600 font-bold text-center'>Calculator</h1>
      <div className='container w-70 h-auto mx-auto my-5 border text-center rounded-lg bg-black'>
        <Display num = {num}/>
        <Buttons icons = {icons} handleOnclick = {handleOnclick}/>
      </div>  
    </>
  )
}

export default App
